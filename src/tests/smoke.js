/* Проверка тетради после сборки: открыть, пройти все вкладки, проверить расписание знаков,
   резервную копию и откат. Запуск (из корня репозитория, после python3 src/build.py):
     node src/tests/smoke.js
   Нужен playwright (путь к Chromium можно задать в CHROMIUM_PATH). Выход с кодом 1, если что-то сломалось. */
const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium, devices } = require("playwright");

const ROOT = path.resolve(__dirname, "..", "..");
const fails = [];
const check = (ok, what) => { console.log((ok ? "  ok  " : "  FAIL ") + what); if (!ok) fails.push(what); };

// Маленький сервер: по http, а не file://, чтобы работали service worker и шрифты из fonts/
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json", ".txt": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});

(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await browser.newContext({ ...devices["iPhone 13"] });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  const errors = [], missing = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("response", (r) => { if (r.status() >= 400) missing.push(r.url()); });

  console.log("Открытие и вкладки");
  await page.goto(url);
  await page.waitForTimeout(1200);
  await page.evaluate(() => document.getElementById("splash") && document.getElementById("splash").click());
  await page.waitForTimeout(600);
  for (const t of ["words", "review", "pet", "table", "home"]) {
    await page.click(`.tab[data-tab=${t}]`);
    await page.waitForTimeout(400);
    check((await page.getAttribute(`.tab[data-tab=${t}]`, "aria-selected")) === "true", `вкладка ${t} открывается`);
  }
  const fontsOk = await page.evaluate(async () => { await document.fonts.ready; return document.fonts.check('16px "M PLUS Rounded 1c"') && document.fonts.check('600 16px "Klee One"', "あ"); });
  check(fontsOk, "шрифты загружаются из fonts/");

  await page.click(".tab[data-tab=words]");
  await page.waitForTimeout(300);
  const subs = await page.$$eval(".v-sec-sub", (els) => els.map((e) => e.textContent));
  check(subs.length > 0 && subs.every((s) => { const p = s.split(" · "); return new Set(p).size === p.length; }), "в подзаголовках разделов нет повторов («Семья · Семья»)");

  console.log("Расписание знаков");
  const srs = await page.evaluate(() => {
    const k = "あ", out = {};
    delete S.cards[k]; learn(k);
    const days = () => Math.round((S.cards[k].w.due - startOfDay()) / DAY);
    for (let i = 0; i < 4; i++) grade(k, "w", true);
    out.b5 = S.cards[k].w.b; out.d5 = days();
    grade(k, "w", true); out.long1 = days();
    grade(k, "w", true); out.long2 = days();
    for (let i = 0; i < 5; i++) grade(k, "w", true);
    out.max = days();
    grade(k, "w", false); out.failB = S.cards[k].w.b; out.failD = days();
    grade(k, "w", false); grade(k, "w", false); out.floor = S.cards[k].w.b;
    delete S.cards[k];
    return out;
  });
  check(srs.b5 === 5 && srs.d5 === 16, "после четырёх верных ответов — 5-я ступень, 16 дней");
  check(srs.long1 === 30 && srs.long2 === 60 && srs.max === 120, "дальше 30, 60 и не больше 120 дней");
  check(srs.failB === 3 && srs.failD === 1, "ошибка — на две ступени ниже и завтра");
  check(srs.floor === 1, "ступень не падает ниже первой");

  console.log("Резервная копия и откат");
  const bk = await page.evaluate(() => {
    const out = {};
    const saved = JSON.stringify(S);
    S.days = ["2026-01-01", "2026-01-02", "2026-01-03"]; S.backupAt = 0; S.backupSnooze = 0;
    out.dueNoBackup = IS_PWA ? backupDue() : true;
    S.backupAt = Date.now(); out.dueFresh = backupDue();
    S.backupAt = Date.now() - 11 * DAY; out.dueOld = IS_PWA ? backupDue() : true;
    S.backupSnooze = Date.now(); out.dueSnoozed = backupDue();
    try { parseCode("HIRA1:это не base64"); out.badMsg = ""; } catch (e) { out.badMsg = e.message; }
    S = JSON.parse(saved); ensurePet();
    S.cards["か"] = { w: { b: 2, due: 0 }, r: { b: 2, due: 0 } };
    const code = exportCode();
    out.summary = codeSummary(parseCode(code));
    applyImported(Object.assign(parseCode(code), { cards: {} }));
    out.afterImport = Object.keys(S.cards).length;
    out.undo = !!readUndo();
    restoreUndo();
    out.restored = !!S.cards["か"];
    out.undoGone = !readUndo();
    delete S.cards["か"]; save();
    return out;
  });
  check(bk.dueNoBackup && bk.dueOld, "напоминание о копии, если её давно не было");
  check(!bk.dueFresh && !bk.dueSnoozed, "нет напоминания сразу после копии и после «Позже»");
  check(/^Код повреждён/.test(bk.badMsg), "битый код — понятное сообщение по-русски");
  check(/знак/.test(bk.summary) && /слов/.test(bk.summary), "в описании кода есть знаки и слова");
  check(bk.afterImport === 0 && bk.undo && bk.restored && bk.undoGone, "загрузка кода сохраняет снимок, откат возвращает прогресс");

  console.log("Первый урок");
  await page.click(".tab[data-tab=home]");
  await page.locator("#main").getByRole("button", { name: "Начать первый урок" }).click();
  await page.waitForTimeout(500);
  check(await page.evaluate(() => document.body.classList.contains("in-session")), "урок открывается");

  check(errors.length === 0, "нет ошибок JavaScript" + (errors.length ? ": " + errors.join(" | ") : ""));
  check(missing.length === 0, "все файлы на месте" + (missing.length ? ": " + missing.join(", ") : ""));
  await browser.close();
  server.close();
  console.log(fails.length ? `\nНе прошло: ${fails.length}` : "\nВсё в порядке");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
