/* Картинки к словам (лавочка «Заказы» и кроссворд) в стиле тетради: толстый сливовый контур, плоские пастельные цвета,
   у многих — мордочка с румянцем. WordIcons.get(слово) → внутренность SVG с viewBox 0 0 100 100 (или undefined). */
const WordIcons = (() => {
  const O = "#5A3848";
  const st = (w = 5) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const face = (x, y, k = 1, m = 1) => `<circle cx="${x - 7 * k}" cy="${y}" r="${2.7 * k}" fill="${O}"/><circle cx="${x + 7 * k}" cy="${y}" r="${2.7 * k}" fill="${O}"/>` +
    (m ? `<path d="M${x - 3 * k} ${y + 4 * k} q${3 * k} ${3 * k} ${6 * k} 0" fill="none" ${st(2.4 * k)}/>` : "") +
    `<ellipse cx="${x - 12 * k}" cy="${y + 5 * k}" rx="${3.6 * k}" ry="${2.2 * k}" fill="#FFA3BA" opacity=".85"/><ellipse cx="${x + 12 * k}" cy="${y + 5 * k}" rx="${3.6 * k}" ry="${2.2 * k}" fill="#FFA3BA" opacity=".85"/>`;
  const sleepy = (x, y, k = 1) => `<path d="M${x - 10 * k} ${y} q${3 * k} ${3 * k} ${6 * k} 0 M${x + 4 * k} ${y} q${3 * k} ${3 * k} ${6 * k} 0" fill="none" ${st(2.4 * k)}/>` +
    `<ellipse cx="${x - 12 * k}" cy="${y + 5 * k}" rx="${3.4 * k}" ry="${2 * k}" fill="#FFA3BA" opacity=".85"/><ellipse cx="${x + 12 * k}" cy="${y + 5 * k}" rx="${3.4 * k}" ry="${2 * k}" fill="#FFA3BA" opacity=".85"/>`;
  const shine = (x, y, r = -30, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${5 * s}" ry="${3 * s}" fill="#fff" opacity=".8" transform="rotate(${r} ${x} ${y})"/>`;
  // толстая «палочка» с контуром: сначала тёмная, сверху цветная
  const bar = (d, c, w = 6) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w + 7}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const flower = (x, y, r, c, w = 3) => { let s = ""; for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; s += `<circle cx="${(x + r * Math.cos(a)).toFixed(1)}" cy="${(y + r * Math.sin(a)).toFixed(1)}" r="${(r * 0.8).toFixed(1)}" fill="${c}" ${st(w)}/>`; } return s + `<circle cx="${x}" cy="${y}" r="${(r * 0.55).toFixed(1)}" fill="#FFE27A" ${st(w)}/>`; };
  const star5 = (cx, cy, R, r, fill) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; d += (i ? "L" : "M") + (cx + q * Math.cos(a)).toFixed(1) + " " + (cy + q * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${fill}" ${st()}/>`; };
  // ротик «ω» под носом зверька
  const wm = (x, y, k = 1) => `<path d="M${x} ${y - 2 * k} V${y} M${x - 5 * k} ${y} q${2.5 * k} ${3.4 * k} ${5 * k} 0 q${2.5 * k} ${3.4 * k} ${5 * k} 0" fill="none" ${st(2.4 * k)}/>`;
  // голова зверька: уши (под головой), круглая голова, детали поверх; m=0 — без улыбки (рот рисуется под носом)
  const head = (fill, ears, extra = "", fx = 50, fy = 60, k = 1, m = 1) => ears + `<circle cx="50" cy="58" r="31" fill="${fill}" ${st()}/>` + extra + face(fx, fy, k, m);
  const snout = (y = 68, c = "#fff") => `<ellipse cx="50" cy="${y}" rx="12" ry="9" fill="${c}" ${st(3.4)}/><ellipse cx="50" cy="${y - 4}" rx="4" ry="2.8" fill="${O}"/>` + wm(50, y + 1, 0.8);

  // человек по пояс: o.long — длинные волосы, o.shirt — цвет одежды, o.eyes = "closed" — закрытые глаза
  const person = (cx, cy, r, o = {}) => {
    const hair = o.hair || "#7A4E36", k = r / 30;
    let s = "";
    if (o.long) s += `<path d="M${cx - r * 1.08} ${cy + r * 0.1} Q${cx - r * 1.32} ${cy + r * 1.55} ${cx - r * 0.8} ${cy + r * 1.7} H${cx + r * 0.8} Q${cx + r * 1.32} ${cy + r * 1.55} ${cx + r * 1.08} ${cy + r * 0.1} Z" fill="${hair}" ${st()}/>`;
    s += `<path d="M${cx - r * 1.4} ${cy + r * 2.15} Q${cx - r * 1.4} ${cy + r * 1.08} ${cx} ${cy + r * 1.02} Q${cx + r * 1.4} ${cy + r * 1.08} ${cx + r * 1.4} ${cy + r * 2.15} Z" fill="${o.shirt || "#FFB0CD"}" ${st()}/>`;
    if (o.collar) s += `<path d="M${cx - r * 0.38} ${cy + r * 1.02} L${cx} ${cy + r * 1.45} L${cx + r * 0.38} ${cy + r * 1.02} Z" fill="${o.collar}" ${st(3)}/>`;
    if (o.tie) s += `<path d="M${cx - r * 0.3} ${cy + r * 1.2} L${cx + r * 0.3} ${cy + r * 1.42} V${cy + r * 1.2} L${cx - r * 0.3} ${cy + r * 1.42} Z" fill="${o.tie}" ${st(2.6)}/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFE6D4" ${st()}/>`;
    s += o.long
      ? `<path d="M${cx - r} ${cy - r * 0.02} Q${cx - r} ${cy - r * 1.1} ${cx} ${cy - r * 1.1} Q${cx + r} ${cy - r * 1.1} ${cx + r} ${cy - r * 0.02} Q${cx + r * 0.66} ${cy - r * 0.45} ${cx + r * 0.33} ${cy - r * 0.52} Q${cx} ${cy - r * 0.28} ${cx - r * 0.33} ${cy - r * 0.52} Q${cx - r * 0.66} ${cy - r * 0.45} ${cx - r} ${cy - r * 0.02} Z" fill="${hair}" ${st(4)}/>`
      : `<path d="M${cx - r * 1.03} ${cy - r * 0.05} Q${cx - r * 1.06} ${cy - r * 1.16} ${cx} ${cy - r * 1.13} Q${cx + r * 1.06} ${cy - r * 1.16} ${cx + r * 1.03} ${cy - r * 0.05} Q${cx + r * 0.72} ${cy - r * 0.6} ${cx + r * 0.22} ${cy - r * 0.5} Q${cx - r * 0.3} ${cy - r * 0.76} ${cx - r * 1.03} ${cy - r * 0.05} Z" fill="${hair}" ${st(4)}/>`;
    s += o.eyes === "closed" ? sleepy(cx, cy + r * 0.2, k) : face(cx, cy + r * 0.2, k);
    return s;
  };
  // рука с указательным пальцем вправо; кончик пальца в (x, y)
  const hand = (x, y, sleeve = "#FFB0CD") => `<rect x="${x - 40}" y="${y - 10}" width="16" height="24" rx="5" fill="${sleeve}" ${st(4)}/>` +
    `<rect x="${x - 16}" y="${y - 5}" width="18" height="10" rx="5" fill="#FFE6D4" ${st(3.4)}/>` +
    `<rect x="${x - 28}" y="${y - 8}" width="18" height="21" rx="7" fill="#FFE6D4" ${st(3.4)}/><path d="M${x - 24} ${y + 4} H${x - 15}" ${st(2.4)}/>`;
  const spark = (x, y, r, c = "#FFE27A") => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z" fill="${c}"/>`;

  const I = {
    // ---- еда и напитки ----
    "おちゃ": `<path d="M40 22 q-5 -6 0 -12 M56 24 q-5 -7 0 -14" fill="none" stroke="#C9B6C0" stroke-width="4" stroke-linecap="round"/><path d="M20 32 H80 L73 82 Q72 88 64 88 H36 Q28 88 27 82 Z" fill="#BFE8AE" ${st()}/><path d="M22 44 H78" stroke="#8BCB78" stroke-width="5"/>` + face(50, 64, 0.85),
    "みず": `<path d="M50 10 C66 32 80 48 80 64 A30 28 0 0 1 20 64 C20 48 34 32 50 10 Z" fill="#AEDCFF" ${st()}/>` + shine(36, 50, -40, 1.2) + face(50, 66, 0.9),
    "しお": `<path d="M32 34 Q32 14 50 14 Q68 14 68 34 Z" fill="#E4D6DD" ${st()}/><circle cx="43" cy="25" r="2.2" fill="${O}"/><circle cx="57" cy="25" r="2.2" fill="${O}"/><circle cx="50" cy="20" r="2.2" fill="${O}"/><rect x="26" y="34" width="48" height="54" rx="13" fill="#fff" ${st()}/><path d="M28 72 H72" stroke="#AED8FF" stroke-width="6"/>` + face(50, 54, 0.85),
    "たこ": bar("M34 56 Q24 76 12 74", "#FF9E9E", 10) + bar("M44 60 Q42 80 30 88", "#FF9E9E", 10) + bar("M56 60 Q58 80 70 88", "#FF9E9E", 10) + bar("M66 56 Q76 76 88 74", "#FF9E9E", 10) + `<ellipse cx="50" cy="40" rx="30" ry="27" fill="#FF9E9E" ${st()}/>` + shine(34, 24, -30, 1.1) + `<circle cx="66" cy="22" r="2.6" fill="#fff" opacity=".8"/>` + face(50, 44, 0.95) + `<g fill="#FFD3D3"><circle cx="13" cy="74" r="2"/><circle cx="31" cy="87" r="2"/><circle cx="69" cy="87" r="2"/><circle cx="87" cy="74" r="2"/></g>`,
    "きのこ": `<path d="M36 52 Q33 86 40 88 H60 Q67 86 64 52 Z" fill="#FFF3E0" ${st()}/><path d="M12 54 C12 16 88 16 88 54 Q50 62 12 54 Z" fill="#FF8A8A" ${st()}/><circle cx="32" cy="38" r="6" fill="#fff"/><circle cx="58" cy="30" r="5" fill="#fff"/><circle cx="72" cy="44" r="4" fill="#fff"/>` + face(50, 70, 0.6),
    "もも": `<path d="M52 30 Q60 10 78 14 Q70 30 52 30 Z" fill="#7CC67E" ${st(4)}/><path d="M50 30 C74 22 92 48 80 70 C72 86 56 90 50 84 C44 90 28 86 20 70 C8 48 26 22 50 30 Z" fill="#FFB8B0" ${st()}/><path d="M50 34 Q42 58 50 80" fill="none" stroke="#F08A8A" stroke-width="4" stroke-linecap="round"/>` + shine(32, 50, -40),
    "りんご": `<path d="M50 30 Q50 18 56 10" fill="none" ${st(4)}/><path d="M54 22 Q66 8 80 14 Q72 28 54 22 Z" fill="#7CC67E" ${st(4)}/><path d="M50 30 C62 22 86 26 86 54 C86 78 66 92 50 86 C34 92 14 78 14 54 C14 26 38 22 50 30 Z" fill="#FF6B6B" ${st()}/>` + shine(30, 44, -40) + face(50, 60),
    "みかん": `<circle cx="50" cy="56" r="32" fill="#FFA640" ${st()}/><path d="M50 24 Q56 10 72 12 Q66 26 50 24 Z" fill="#7CC67E" ${st(4)}/>` + shine(32, 42, -40) + face(50, 60),
    "すいか": `<path d="M6 38 A44 44 0 0 0 94 38 Z" fill="#7CC67E" ${st()}/><path d="M14 38 A36 36 0 0 0 86 38 Z" fill="#FF6F7F"/><path d="M6 38 H94" ${st()}/><g fill="${O}"><ellipse cx="30" cy="50" rx="2" ry="3"/><ellipse cx="70" cy="50" rx="2" ry="3"/><ellipse cx="40" cy="62" rx="2" ry="3"/><ellipse cx="60" cy="62" rx="2" ry="3"/></g>` + face(50, 48, 0.75),
    "ぱん": `<path d="M22 48 C8 48 8 20 30 20 Q50 12 70 20 C92 20 92 48 78 48 V82 Q78 88 72 88 H28 Q22 88 22 82 Z" fill="#F2B866" ${st()}/><path d="M30 46 C20 44 20 30 34 28 Q50 22 66 28 C80 30 80 44 70 46 V80 H30 Z" fill="#FFF0CF"/>` + face(50, 58, 0.85),
    "たまご": `<path d="M50 12 C72 12 84 44 84 60 A34 30 0 0 1 16 60 C16 44 28 12 50 12 Z" fill="#FFFDF4" ${st()}/>` + shine(36, 32, -40) + face(50, 60),
    "ごはん": `<path d="M20 54 Q16 38 30 36 Q32 20 50 22 Q68 20 70 36 Q84 38 80 54 Z" fill="#fff" ${st()}/><g fill="#EADFE4"><ellipse cx="32" cy="46" rx="3" ry="1.8" transform="rotate(-20 32 46)"/><ellipse cx="68" cy="44" rx="3" ry="1.8" transform="rotate(20 68 44)"/><ellipse cx="42" cy="30" rx="3" ry="1.8"/><ellipse cx="60" cy="30" rx="3" ry="1.8" transform="rotate(15 60 30)"/></g>` + face(50, 42, 0.8) + `<rect x="38" y="80" width="24" height="9" rx="3" fill="#FF9EC0" ${st(4)}/><path d="M12 52 H88 Q86 84 50 84 Q14 84 12 52 Z" fill="#FFB0CD" ${st()}/><g fill="#fff"><circle cx="30" cy="66" r="3"/><circle cx="50" cy="70" r="3"/><circle cx="70" cy="66" r="3"/></g>`,
    "さかな": `<path d="M72 50 L92 32 L90 68 Z" fill="#9FD3FF" ${st()}/><path d="M10 50 Q32 20 62 32 Q74 40 76 50 Q74 60 62 68 Q32 80 10 50 Z" fill="#9FD3FF" ${st()}/><path d="M48 36 Q42 50 48 64 M58 38 Q52 50 58 62" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><circle cx="26" cy="46" r="4" fill="${O}"/><circle cx="27.4" cy="44.6" r="1.4" fill="#fff"/><ellipse cx="24" cy="56" rx="3.6" ry="2.2" fill="#FFA3BA"/>`,
    "やさい": `<path d="M30 30 L16 12 M34 28 L32 6 M38 30 L52 12" stroke="#55A45A" stroke-width="6" stroke-linecap="round"/><path d="M22 30 Q36 18 46 30 L82 80 Q86 90 76 88 L28 48 Q14 40 22 30 Z" fill="#FFA24C" ${st()}/><path d="M40 44 L46 40 M52 58 L58 54 M64 70 L70 66" ${st(3)}/>` + face(36, 40, 0.6),
    "おかし": `<path d="M30 50 L10 34 L12 66 Z M70 50 L90 34 L88 66 Z" fill="#FFB0CD" ${st()}/><circle cx="50" cy="50" r="22" fill="#FFE27A" ${st()}/><path d="M40 50 a10 10 0 1 1 10 10 a6 6 0 1 1 -6 -6" fill="none" stroke="#FF8FB0" stroke-width="4" stroke-linecap="round"/>`,
    "ぎゅうにゅう": `<path d="M28 34 L50 14 L72 34 V88 H28 Z" fill="#fff"/><rect x="28" y="58" width="44" height="14" fill="#AED8FF"/><path d="M28 34 L50 14 L72 34 V88 H28 Z M28 34 H72 M50 14 L58 34" fill="none" ${st()}/><path d="M34 42 q6 -4 10 2 q-4 6 -10 -2 Z" fill="${O}"/>` + face(54, 46, 0.65),
    // ---- одежда и вещи ----
    "かさ": `<path d="M50 52 V80 Q50 92 38 88 Q32 86 34 78" fill="none" ${st()}/><path d="M50 16 V8" ${st()}/><path d="M8 52 Q10 16 50 14 Q90 16 92 52 Q81 44 71 52 Q60 44 50 52 Q40 44 29 52 Q19 44 8 52 Z" fill="#FF9EC0" ${st()}/><path d="M50 14 Q38 30 29 52 M50 14 Q62 30 71 52" fill="none" ${st(3.4)}/>`,
    "くつ": `<path d="M12 72 Q8 48 20 40 L38 36 Q44 50 60 52 L80 56 Q92 60 92 72 Z" fill="#AED8FF" ${st()}/><path d="M72 54 Q90 58 92 70 H72 Q70 62 72 54 Z" fill="#fff" ${st(3.4)}/><path d="M18 60 Q34 66 52 58" fill="none" stroke="#FF9EC0" stroke-width="5" stroke-linecap="round"/><path d="M42 44 L50 38 M48 50 L56 44 M54 54 L62 48" ${st(3)}/><rect x="8" y="68" width="88" height="13" rx="6.5" fill="#fff" ${st()}/><path d="M22 74.5 H82" stroke="#FFB0CD" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>`,
    "くつした": `<path d="M34 10 H64 V54 L82 66 Q92 74 84 84 Q78 92 66 86 L36 70 Q30 66 34 58 Z" fill="#FFB0CD" ${st()}/><path d="M34 22 H64 M34 32 H64" stroke="#fff" stroke-width="5"/><path d="M34 10 H64" ${st()}/>`,
    "ぼうし": `<ellipse cx="50" cy="64" rx="42" ry="13" fill="#FFE8A8" ${st()}/><path d="M28 64 Q28 28 50 28 Q72 28 72 64 Z" fill="#FFE8A8" ${st()}/><path d="M28 52 Q50 58 72 52 V62 Q50 68 28 62 Z" fill="#FF9EC0"/>` + flower(70, 56, 5, "#fff", 2.4),
    "てぶくろ": `<path d="M28 88 V44 Q28 16 52 16 Q74 16 74 44 V58 Q84 50 90 58 Q94 70 74 80 V88 Z" fill="#D8BDFF" ${st()}/><rect x="26" y="78" width="50" height="12" rx="4" fill="#fff" ${st()}/>` + face(51, 46, 0.8),
    "めがね": `<path d="M14 48 L6 38 M86 48 L94 38" fill="none" ${st()}/><circle cx="30" cy="54" r="17" fill="#E8F4FF" ${st()}/><circle cx="70" cy="54" r="17" fill="#E8F4FF" ${st()}/><path d="M47 52 Q50 46 53 52" fill="none" ${st()}/>` + shine(24, 48, -40) + shine(64, 48, -40),
    "かばん": `<path d="M34 34 Q34 14 50 14 Q66 14 66 34" fill="none" ${st()}/><rect x="14" y="32" width="72" height="54" rx="12" fill="#FF9EC0" ${st()}/><path d="M14 50 H86" ${st(4)}/><rect x="44" y="44" width="12" height="12" rx="3" fill="#FFE27A" ${st(3.4)}/>`,
    "かぎ": bar("M44 52 L82 90 M66 72 L76 62 M76 84 L84 76", "#FFE27A") + `<circle cx="32" cy="38" r="20" fill="#FFE27A" ${st()}/><circle cx="32" cy="38" r="7" fill="#fff" ${st(4)}/>`,
    "いす": `<path d="M30 64 V90 M70 64 V90" ${st(7)}/><rect x="26" y="10" width="48" height="44" rx="10" fill="#F4C79C" ${st()}/><rect x="34" y="18" width="32" height="28" rx="6" fill="#FFB0CD"/><rect x="20" y="52" width="60" height="14" rx="6" fill="#E8B07C" ${st()}/>`,
    "つくえ": `<path d="M16 50 V88 M84 80 V88" ${st(7)}/><rect x="56" y="50" width="30" height="32" rx="3" fill="#F4C79C" ${st()}/><path d="M66 64 H76" ${st(4)}/><rect x="8" y="38" width="84" height="13" rx="4" fill="#E8B07C" ${st()}/><rect x="20" y="22" width="26" height="16" rx="2" fill="#AED8FF" ${st(4)}/><path d="M64 38 V18 L76 12" fill="none" ${st(4)}/><path d="M70 10 L86 14 L80 24 Z" fill="#FFE27A" ${st(3.4)}/>`,
    "まくら": `<path d="M12 40 Q12 26 26 28 Q50 34 74 28 Q88 26 88 40 V62 Q88 76 74 72 Q50 66 26 72 Q12 76 12 62 Z" fill="#EAF4FF" ${st()}/>` + sleepy(50, 52, 0.9) + `<text x="74" y="22" font-family="system-ui,sans-serif" font-weight="800" font-size="14" fill="#9A7BFF">z</text>`,
    "かがみ": bar("M50 70 V92", "#FFB0CD", 7) + `<ellipse cx="50" cy="40" rx="30" ry="32" fill="#FFB0CD" ${st()}/><ellipse cx="50" cy="40" rx="21" ry="23" fill="#DDF1FF" ${st(3)}/><path d="M38 34 L48 24 M40 44 L56 28" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    "はな": `<path d="M50 88 V56 M50 88 L30 60 M50 88 L70 60" ${st(5)}/><path d="M36 74 L64 74 L58 90 H42 Z" fill="#AED8FF" ${st()}/>` + flower(30, 46, 9, "#FFB0CD") + flower(70, 46, 9, "#D8BDFF") + flower(50, 28, 10, "#FF9EC0"),
    "ほん": `<path d="M50 26 Q32 16 10 20 V80 Q32 76 50 86 Q68 76 90 80 V20 Q68 16 50 26 Z" fill="#fff" ${st()}/><path d="M50 26 V86" ${st()}/><path d="M20 36 Q32 34 42 38 M20 48 Q32 46 42 50 M58 38 Q68 34 80 36 M58 50 Q68 46 80 48" fill="none" stroke="#FFB0CD" stroke-width="4" stroke-linecap="round"/>`,
    "ざっし": `<rect x="22" y="10" width="56" height="80" rx="4" fill="#AED8FF" ${st()}/><rect x="28" y="18" width="44" height="12" rx="3" fill="#fff"/><circle cx="50" cy="56" r="14" fill="#FFB0CD" ${st(3.4)}/><path d="M32 80 H68" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + face(50, 56, 0.55),
    "てがみ": `<rect x="10" y="24" width="80" height="56" rx="7" fill="#fff" ${st()}/><path d="M12 28 L50 58 L88 28" fill="none" ${st()}/><path d="M50 72 c-5 -7 -14 -3 -11 3 2 4 11 9 11 9s9 -5 11 -9c3 -6 -6 -10 -11 -3z" fill="#FF7FA8" ${st(3)}/>`,
    "きって": `<rect x="20" y="14" width="60" height="72" fill="#fff" ${st()}/><rect x="20" y="14" width="60" height="72" fill="none" stroke="#FFEFF5" stroke-width="5" stroke-dasharray="3 5"/><rect x="28" y="22" width="44" height="50" fill="#DDF1FF" ${st(3)}/><circle cx="60" cy="34" r="6" fill="#FF9EC0"/><path d="M28 72 L44 44 L52 54 L58 46 L72 64 V72 Z" fill="#9FD49A" ${st(3)}/><path d="M40 51 L44 44 L48 50" fill="none" stroke="#fff" stroke-width="3"/>`,
    "しゃしん": `<rect x="16" y="12" width="68" height="78" rx="4" fill="#fff" ${st()}/><rect x="24" y="20" width="52" height="48" fill="#FFE0EC" ${st(3)}/><path d="M24 68 Q40 50 56 60 Q66 54 76 62 V68 Z" fill="#9FD49A"/><circle cx="64" cy="32" r="6" fill="#FFE27A"/><path d="M50 80 c-3 -4 -8 -2 -6 2 1 2 6 5 6 5s5 -3 6 -5c2 -4 -3 -6 -6 -2z" fill="#FF7FA8"/>`,
    "えんぴつ": `<path d="M22 72 L64 28 L78 42 L36 86 Z" fill="#FFD84D" ${st()}/><path d="M22 72 L36 86 L12 94 Z" fill="#F4C79C" ${st()}/><path d="M12 94 L16 84 L22 90 Z" fill="${O}"/><path d="M64 28 L70 22 Q76 16 82 22 L84 24 Q90 30 84 36 L78 42 Z" fill="#FF9EC0" ${st()}/>` + face(50, 56, 0.55),
    "けしごむ": `<g transform="rotate(-18 50 52)"><rect x="12" y="34" width="76" height="36" rx="9" fill="#fff" ${st()}/><path d="M42 34 V70 M42 34 H75 Q88 34 88 43 V61 Q88 70 75 70 H42 Z" fill="#AED8FF" ${st()}/></g>` + face(28, 56, 0.7),
    "はさみ": `<path d="M30 44 L88 70 Q94 76 86 78 L28 58 Z" fill="#E6EEF5" ${st()}/><path d="M30 56 L88 30 Q94 24 86 22 L28 42 Z" fill="#E6EEF5" ${st()}/><path d="M50 44 L80 30 M50 56 L80 70" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="28" r="14" fill="#FF9EC0" ${st()}/><circle cx="22" cy="28" r="6" fill="#FFF0F5" ${st(3.4)}/><circle cx="22" cy="72" r="14" fill="#FF9EC0" ${st()}/><circle cx="22" cy="72" r="6" fill="#FFF0F5" ${st(3.4)}/><circle cx="44" cy="50" r="5" fill="#FFE27A" ${st(3)}/>`,
    "はし": `<path d="M14 84 Q14 76 24 76 H56 Q66 76 66 84 Q66 90 58 90 H22 Q14 90 14 84 Z" fill="#AED8FF" ${st(4)}/>` + bar("M22 80 L76 12", "#E8B07C", 8) + bar("M36 82 L90 20", "#FF9EC0", 8) + `<path d="M67 23 L75 13 M81 31 L89 21" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    "おもちゃ": `<rect x="14" y="54" width="34" height="34" rx="6" fill="#FFB0CD" ${st()}/><rect x="52" y="54" width="34" height="34" rx="6" fill="#AED8FF" ${st()}/><rect x="33" y="18" width="34" height="34" rx="6" fill="#FFE27A" ${st()}/>` + star5(31, 71, 10, 4.4, "#fff") + `<path d="M69 82 c-6 -8 -16 -3 -13 4 2 4 13 10 13 10s11 -6 13 -10c3 -7 -7 -12 -13 -4z" transform="translate(0 -16)" fill="#fff" ${st(3)}/>` + face(50, 34, 0.6),
    "とけい": `<circle cx="24" cy="22" r="10" fill="#FFE27A" ${st(4)}/><circle cx="76" cy="22" r="10" fill="#FFE27A" ${st(4)}/><path d="M30 84 L24 92 M70 84 L76 92" ${st()}/><circle cx="50" cy="54" r="33" fill="#FFB0CD" ${st()}/><circle cx="50" cy="54" r="24" fill="#fff" ${st(3)}/><path d="M50 54 V38 M50 54 L62 60" fill="none" ${st(4)}/><circle cx="50" cy="54" r="3" fill="${O}"/>`,
    "ふうせん": `<path d="M50 74 Q40 84 52 94" fill="none" ${st(3)}/><path d="M50 10 C74 10 82 32 78 46 C74 62 60 72 50 72 C40 72 26 62 22 46 C18 32 26 10 50 10 Z" fill="#FF7FA8" ${st()}/><path d="M45 72 L50 78 L55 72 Z" fill="#FF7FA8" ${st(3)}/>` + shine(36, 26, -40, 1.3) + face(50, 44),
    // ---- животные ----
    "いぬ": head("#F4D9B0", `<path d="M26 34 Q8 36 12 64 Q20 74 30 60 Z" fill="#C98E5A" ${st()}/><path d="M74 34 Q92 36 88 64 Q80 74 70 60 Z" fill="#C98E5A" ${st()}/>`, snout(70), 50, 54, 1, 0),
    "ねこ": head("#F6C28B", `<path d="M22 46 L22 14 L46 32 Z M78 46 L78 14 L54 32 Z" fill="#F6C28B" ${st()}/><path d="M27 36 L27 24 L37 32 Z M73 36 L73 24 L63 32 Z" fill="#FFB0CD"/>`, `<path d="M28 26 L36 34 M50 28 V34" stroke="#E0965A" stroke-width="4" stroke-linecap="round"/><path d="M14 62 L28 64 M14 70 L28 68 M86 62 L72 64 M86 70 L72 68" ${st(2.4)}/><path d="M47 64 L53 64 L50 68 Z" fill="#FF8FB0"/>` + wm(50, 70, 0.8), 50, 58, 1, 0),
    "とり": `<path d="M30 86 L34 76 M46 86 L44 76" ${st(4)}/><path d="M50 18 Q46 8 54 6" fill="none" ${st(4)}/><circle cx="48" cy="52" r="32" fill="#AED8FF" ${st()}/><path d="M78 50 L94 56 L78 62 Z" fill="#FFB347" ${st(3.4)}/><path d="M30 58 Q22 70 36 74 Q46 70 44 58 Z" fill="#8FC4F0" ${st(3.4)}/>` + face(56, 48, 0.85),
    "むし": `<path d="M40 22 L32 8 M60 22 L68 8" fill="none" ${st(3.4)}/><circle cx="50" cy="28" r="14" fill="#5A3848" ${st()}/><ellipse cx="50" cy="60" rx="32" ry="30" fill="#FF5C6C" ${st()}/><path d="M50 32 V88" ${st(4)}/><g fill="${O}"><circle cx="34" cy="52" r="6"/><circle cx="66" cy="52" r="6"/><circle cx="36" cy="74" r="5"/><circle cx="64" cy="74" r="5"/></g><circle cx="45" cy="26" r="2.4" fill="#fff"/><circle cx="55" cy="26" r="2.4" fill="#fff"/>` + shine(34, 40, -30),
    "かめ": `<ellipse cx="26" cy="74" rx="9" ry="11" fill="#B9E6A8" ${st()}/><ellipse cx="62" cy="74" rx="9" ry="11" fill="#B9E6A8" ${st()}/><path d="M12 64 L4 70 L14 72 Z" fill="#B9E6A8" ${st(3.4)}/><circle cx="80" cy="52" r="15" fill="#B9E6A8" ${st()}/>` + face(82, 52, 0.55) + `<path d="M12 68 Q10 28 44 26 Q76 28 74 68 Z" fill="#7FC97D" ${st()}/><path d="M34 40 L44 34 L54 40 L54 52 L44 58 L34 52 Z M34 40 L24 36 M54 40 L64 36 M34 52 L24 60 M54 52 L64 60 M44 34 V27" fill="none" stroke="#55A45A" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="8" y="64" width="70" height="9" rx="4.5" fill="#B9E6A8" ${st()}/>`,
    "うさぎ": head("#fff", `<path d="M30 40 Q20 4 34 4 Q46 6 42 36 Z M70 40 Q80 4 66 4 Q54 6 58 36 Z" fill="#fff" ${st()}/><path d="M33 34 Q27 12 34 12 Q40 14 38 32 Z M67 34 Q73 12 66 12 Q60 14 62 32 Z" fill="#FFB0CD"/>`, `<path d="M46 66 L54 66 L50 70 Z" fill="#FF8FB0"/>` + wm(50, 72, 0.8), 50, 60, 1, 0),
    "きつね": head("#FFA24C", `<path d="M20 50 L18 8 L48 30 Z M80 50 L82 8 L52 30 Z" fill="#FFA24C" ${st()}/><path d="M24 34 L23 18 L36 28 Z M76 34 L77 18 L64 28 Z" fill="#fff"/>`, `<path d="M22 62 Q36 64 50 82 Q64 64 78 62 Q80 86 50 89 Q20 86 22 62 Z" fill="#fff"/><ellipse cx="50" cy="74" rx="4" ry="3" fill="${O}"/>` + wm(50, 79, 0.8), 50, 58, 1, 0),
    "たぬき": head("#C98E5A", `<circle cx="28" cy="32" r="10" fill="#C98E5A" ${st()}/><circle cx="72" cy="32" r="10" fill="#C98E5A" ${st()}/>`, `<path d="M28 60 Q34 52 46 60 Q40 68 32 66 Z M72 60 Q66 52 54 60 Q60 68 68 66 Z" fill="#8A5A3C"/><ellipse cx="50" cy="72" rx="12" ry="9" fill="#FFF0DC" ${st(3.4)}/><ellipse cx="50" cy="68" rx="4" ry="2.8" fill="${O}"/>` + wm(50, 74, 0.8), 50, 58, 1, 0),
    "さる": head("#B97A4C", `<circle cx="18" cy="56" r="11" fill="#F4D3B4" ${st()}/><circle cx="82" cy="56" r="11" fill="#F4D3B4" ${st()}/>`, `<path d="M50 42 C40 34 24 40 28 58 C30 76 40 84 50 84 C60 84 70 76 72 58 C76 40 60 34 50 42 Z" fill="#F4D3B4" ${st(3.4)}/>`, 50, 60),
    "くま": head("#C98E5A", `<circle cx="26" cy="30" r="12" fill="#C98E5A" ${st()}/><circle cx="74" cy="30" r="12" fill="#C98E5A" ${st()}/><circle cx="26" cy="30" r="5" fill="#F4D3B4"/><circle cx="74" cy="30" r="5" fill="#F4D3B4"/>`, snout(70, "#F4D3B4"), 50, 56, 1, 0),
    "ぶた": head("#FFC0CF", `<path d="M22 42 L24 18 L42 32 Z M78 42 L76 18 L58 32 Z" fill="#FFC0CF" ${st()}/>`, `<ellipse cx="50" cy="70" rx="13" ry="9" fill="#FF9EB5" ${st(3.4)}/><ellipse cx="45" cy="70" rx="2.6" ry="3.6" fill="${O}"/><ellipse cx="55" cy="70" rx="2.6" ry="3.6" fill="${O}"/><path d="M45 83 q5 4 10 0" fill="none" ${st(2.4)}/>`, 50, 54, 1, 0),
    "うし": head("#fff", `<path d="M28 34 Q18 24 24 12 Q30 22 38 28 Z M72 34 Q82 24 76 12 Q70 22 62 28 Z" fill="#FFF3C4" ${st(4)}/><ellipse cx="16" cy="48" rx="10" ry="6" fill="#fff" ${st()}/><ellipse cx="84" cy="48" rx="10" ry="6" fill="#fff" ${st()}/>`, `<path d="M26 40 Q34 32 44 38 Q40 50 30 48 Z" fill="${O}" opacity=".85"/><ellipse cx="50" cy="74" rx="18" ry="11" fill="#FFB8C8" ${st(3.4)}/><ellipse cx="44" cy="74" rx="2.4" ry="3.4" fill="${O}"/><ellipse cx="56" cy="74" rx="2.4" ry="3.4" fill="${O}"/>`, 50, 54, 0.9, 0),
    "うま": `<path d="M30 30 L26 8 L44 22 Z M70 30 L74 8 L56 22 Z" fill="#C98E5A" ${st()}/><path d="M31 23 L30 15 L37 21 Z M69 23 L70 15 L63 21 Z" fill="#FFB0CD"/><path d="M50 16 C72 16 78 38 74 56 C72 72 68 90 50 90 C32 90 28 72 26 56 C22 38 28 16 50 16 Z" fill="#C98E5A" ${st()}/><path d="M36 22 Q42 8 50 14 Q58 8 64 22 Q60 34 54 28 Q50 36 46 28 Q40 34 36 22 Z" fill="#7A4E36" ${st(3.4)}/><ellipse cx="50" cy="74" rx="18" ry="13" fill="#F4D3B4" ${st(3.4)}/><ellipse cx="43" cy="74" rx="2.6" ry="3.6" fill="${O}"/><ellipse cx="57" cy="74" rx="2.6" ry="3.6" fill="${O}"/>` + face(50, 50, 0.85, 0),
    "ひつじ": (() => { let s = ""; for (let i = 0; i < 10; i++) { const a = i * 36 * Math.PI / 180; s += `<circle cx="${(50 + 30 * Math.cos(a)).toFixed(1)}" cy="${(54 + 28 * Math.sin(a)).toFixed(1)}" r="13" fill="#fff" ${st()}/>`; } return s + `<circle cx="50" cy="54" r="30" fill="#fff"/><ellipse cx="50" cy="60" rx="20" ry="18" fill="#F4D3B4" ${st(3.4)}/>` + face(50, 58, 0.75); })(),
    "へび": bar("M14 84 Q14 66 36 68 Q60 70 64 56 Q68 42 50 40", "#9FD49A", 15) + `<g fill="#7FC27A"><circle cx="24" cy="74" r="2.6"/><circle cx="40" cy="68" r="2.6"/><circle cx="56" cy="64" r="2.6"/><circle cx="64" cy="50" r="2.6"/></g><ellipse cx="46" cy="32" rx="22" ry="18" fill="#9FD49A" ${st()}/><path d="M67 36 H76 M76 36 l4 -4 M76 36 l4 4" fill="none" stroke="#FF5C7C" stroke-width="3" stroke-linecap="round"/>` + face(46, 32, 0.8),
    "かえる": `<circle cx="32" cy="28" r="13" fill="#9FD49A" ${st()}/><circle cx="68" cy="28" r="13" fill="#9FD49A" ${st()}/><ellipse cx="50" cy="58" rx="38" ry="28" fill="#9FD49A" ${st()}/><circle cx="32" cy="28" r="5" fill="${O}"/><circle cx="68" cy="28" r="5" fill="${O}"/><circle cx="33.6" cy="26.4" r="1.8" fill="#fff"/><circle cx="69.6" cy="26.4" r="1.8" fill="#fff"/><path d="M34 60 Q50 72 66 60" fill="none" ${st(3.4)}/><ellipse cx="24" cy="62" rx="5" ry="3" fill="#FFA3BA"/><ellipse cx="76" cy="62" rx="5" ry="3" fill="#FFA3BA"/>`,
    // ---- природа и вещи вокруг ----
    "うみ": `<rect x="8" y="12" width="84" height="76" rx="14" fill="#E4F3FF"/><circle cx="70" cy="30" r="11" fill="#FFE27A" ${st(4)}/><path d="M8 52 Q18 42 29 52 T50 52 T71 52 T92 52 V74 Q92 88 78 88 H22 Q8 88 8 74 Z" fill="#7FC4FF" ${st(4)}/><path d="M8 68 Q18 60 29 68 T50 68 T71 68 T92 68 V74 Q92 88 78 88 H22 Q8 88 8 74 Z" fill="#AED8FF"/><path d="M20 78 Q28 72 36 78 M58 78 Q66 72 74 78" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M30 34 q4 -4 8 0 q4 -4 8 0" fill="none" ${st(2.6)}/><rect x="8" y="12" width="84" height="76" rx="14" fill="none" ${st()}/>`,
    "やま": `<path d="M30 86 L60 28 L94 86 Z" fill="#9FD49A" ${st()}/><path d="M6 86 L34 42 L64 86 Z" fill="#7FC97D" ${st()}/><path d="M60 28 L52 44 L58 42 L62 48 L66 42 L70 44 Z" fill="#fff" ${st(3)}/><path d="M66 22 q4 -6 10 -2 q6 -2 8 4 q4 0 4 4 H64 q-2 -4 2 -6 Z" fill="#fff" ${st(3.4)}/>` + face(34, 70, 0.65),
    "かわ": `<rect x="8" y="12" width="84" height="76" rx="14" fill="#B9E6A8" ${st()}/><path d="M30 12 Q18 30 40 46 Q60 60 44 88 H64 Q78 60 58 46 Q40 32 50 12 Z" fill="#7FC4FF"/><path d="M38 26 Q34 32 40 36 M52 62 Q58 68 54 74" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>` + flower(78, 28, 4.4, "#FFB0CD", 2),
    "あめ": `<path d="M30 68 L26 78 M50 68 L46 82 M70 68 L66 78" stroke="#7FC4FF" stroke-width="6" stroke-linecap="round"/><path d="M24 60 Q8 60 10 46 Q12 34 26 36 Q30 18 48 20 Q64 20 68 34 Q86 30 90 46 Q92 62 76 60 Z" fill="#E4E8F0" ${st()}/>` + face(50, 44, 0.8),
    "ゆき": (() => { let s = ""; for (let i = 0; i < 6; i++) { const a = i * 60; s += `<g transform="rotate(${a} 50 50)">` + bar("M50 50 V14 M50 26 L40 18 M50 26 L60 18", "#AED8FF", 4) + `</g>`; } return s + `<circle cx="50" cy="50" r="12" fill="#fff" ${st()}/>`; })(),
    "ほし": star5(50, 54, 40, 18, "#FFE27A") + face(50, 58, 0.8),
    "つき": `<path d="M60 10 A40 40 0 1 0 90 66 A32 32 0 1 1 60 10 Z" fill="#FFE9A0" ${st()}/>` + sleepy(40, 56, 0.8) + `<circle cx="80" cy="22" r="3" fill="#FFE27A"/><circle cx="88" cy="40" r="2" fill="#FFE27A"/>`,
    "くも": `<path d="M24 74 Q6 74 8 58 Q10 44 26 46 Q28 24 50 24 Q70 24 74 42 Q92 40 92 58 Q92 74 76 74 Z" fill="#fff" ${st()}/>` + face(50, 56),
    "たいよう": (() => { let s = ""; for (let i = 0; i < 8; i++) s += `<g transform="rotate(${i * 45} 50 50)"><path d="M50 4 L56 16 H44 Z" fill="#FFB347" ${st(3.4)}/></g>`; return s + `<circle cx="50" cy="50" r="28" fill="#FFD84D" ${st()}/>` + face(50, 52); })(),
    "さくら": (() => { let s = ""; for (let i = 0; i < 5; i++) s += `<path d="M50 50 C36 36 36 16 46 12 L50 18 L54 12 C64 16 64 36 50 50 Z" fill="#FFC6DA" ${st(3.4)} transform="rotate(${i * 72} 50 50)"/>`; return s + `<circle cx="50" cy="50" r="7" fill="#FF7FA8" ${st(3)}/>`; })(),
    "くるま": `<path d="M8 66 V52 Q8 46 16 44 L28 42 L38 26 Q42 20 50 20 H66 Q72 20 76 26 L84 42 Q92 44 92 52 V66 Z" fill="#FF9EC0" ${st()}/><path d="M38 42 L44 28 H56 V42 Z M62 42 V28 H70 L76 42 Z" fill="#DDF1FF" ${st(3.4)}/><circle cx="28" cy="68" r="10" fill="#fff" ${st()}/><circle cx="72" cy="68" r="10" fill="#fff" ${st()}/><circle cx="28" cy="68" r="3" fill="${O}"/><circle cx="72" cy="68" r="3" fill="${O}"/><path d="M86 50 H92" stroke="#FFE27A" stroke-width="5"/>`,
    "ふね": `<path d="M50 10 V62" ${st()}/><path d="M54 14 Q80 34 76 58 H54 Z" fill="#fff" ${st()}/><path d="M46 22 Q28 40 30 58 H46 Z" fill="#FFB0CD" ${st()}/><path d="M12 62 H88 L78 80 Q76 84 70 84 H30 Q24 84 22 80 Z" fill="#AED8FF" ${st()}/>` + face(50, 70, 0.6) + `<path d="M10 93 Q20 87 30 93 T50 93 T70 93 T90 93" fill="none" stroke="#7FC4FF" stroke-width="4" stroke-linecap="round"/>`,
    "いえ": `<rect x="20" y="44" width="60" height="44" rx="4" fill="#FFF0E0" ${st()}/><path d="M10 48 L50 14 L90 48 Z" fill="#FF7FA8" ${st()}/><path d="M42 88 V66 Q50 58 58 66 V88" fill="#C98E5A" ${st(3.4)}/><rect x="62" y="54" width="12" height="12" rx="2" fill="#DDF1FF" ${st(3)}/><path d="M50 30 c-3 -4 -8 -2 -6 2 1 2 6 5 6 5s5 -3 6 -5c2 -4 -3 -6 -6 -2z" fill="#fff"/>`,
    // ---- слова из учебника ----
    "あさ": `<rect x="8" y="12" width="84" height="76" rx="14" fill="#FFE3D1"/><g stroke="#FFB347" stroke-width="5" stroke-linecap="round"><path d="M50 30 V22 M28 40 L22 34 M72 40 L78 34 M20 58 H12 M80 58 H88"/></g><circle cx="50" cy="66" r="22" fill="#FFD84D" ${st()}/>` + face(50, 58, 0.65) + `<path d="M8 66 H92 V74 Q92 88 78 88 H22 Q8 88 8 74 Z" fill="#B9E6A8" ${st(4)}/><path d="M60 24 q2 -6 8 -4 q4 -4 9 0 q5 0 5 5 H58 Z" fill="#fff" ${st(3)}/><rect x="8" y="12" width="84" height="76" rx="14" fill="none" ${st()}/>`,
    "ひる": `<rect x="8" y="12" width="84" height="76" rx="14" fill="#CDEBFF"/>` + (() => { let r = ""; for (let i = 0; i < 8; i++) r += `<path d="M50 14 V20" transform="rotate(${i * 45} 50 40)" stroke="#FFB347" stroke-width="5" stroke-linecap="round"/>`; return r; })() + `<circle cx="50" cy="40" r="15" fill="#FFD84D" ${st(4)}/>` + face(50, 41, 0.6) + `<path d="M18 74 q0 -10 10 -9 q3 -8 12 -5 q8 -2 9 7 q7 0 7 7 Z" fill="#fff" ${st(3.4)}/><path d="M8 78 Q30 70 50 78 T92 76 V76 Q92 88 78 88 H22 Q8 88 8 76 Z" fill="#B9E6A8" ${st(4)}/><rect x="8" y="12" width="84" height="76" rx="14" fill="none" ${st()}/>`,
    "よる": `<rect x="8" y="12" width="84" height="76" rx="14" fill="#6E6AB8"/><path d="M56 22 A26 26 0 1 0 78 62 A21 21 0 1 1 56 22 Z" fill="#FFE9A0" ${st(4)}/>` + sleepy(46, 54, 0.6) + `<path d="M76 22 Q76 30 84 30 Q76 30 76 38 Q76 30 68 30 Q76 30 76 22 Z" fill="#FFE27A"/><path d="M24 24 Q24 30 30 30 Q24 30 24 36 Q24 30 18 30 Q24 30 24 24 Z" fill="#FFE27A"/><circle cx="80" cy="76" r="2.4" fill="#FFE27A"/><circle cx="24" cy="74" r="2" fill="#FFE27A"/><rect x="8" y="12" width="84" height="76" rx="14" fill="none" ${st()}/>`,
    "にほんご": `<rect x="20" y="10" width="60" height="80" rx="6" fill="#FF9EC0" ${st()}/><path d="M30 10 V90" ${st(4)}/><rect x="38" y="22" width="34" height="50" rx="5" fill="#fff" ${st(3.4)}/><circle cx="55" cy="36" r="7" fill="#FF5C6C"/><text x="55" y="64" font-size="17" text-anchor="middle" font-family="Klee One, serif" font-weight="600" fill="${O}">あ</text>`,
    "てんぷら": `<ellipse cx="50" cy="70" rx="42" ry="17" fill="#fff" ${st()}/><ellipse cx="50" cy="68" rx="30" ry="9" fill="#F3F7FF"/><path d="M58 30 L76 18 L74 38 Z M70 46 L90 38 L86 58 Z" fill="#FF8A6B" ${st(3.4)}/>` + bar("M20 64 Q26 38 60 32", "#F6C46A", 12) + bar("M32 74 Q42 52 72 50", "#F6C46A", 12) + `<g fill="#FFE3A3"><circle cx="26" cy="52" r="2.6"/><circle cx="40" cy="38" r="2.6"/><circle cx="40" cy="64" r="2.6"/><circle cx="56" cy="54" r="2.6"/></g>` + face(46, 60, 0.5),
    "ふじさん": `<circle cx="78" cy="26" r="10" fill="#FF9EC0" ${st(4)}/><path d="M6 86 L38 30 Q50 20 62 30 L94 86 Z" fill="#9FC8FF" ${st()}/><path d="M38 30 Q50 20 62 30 L68 40 L60 38 L54 44 L46 38 L38 44 L32 40 Z" fill="#fff" ${st(3.4)}/>`,
    "とうきょう": `<path d="M50 6 V16" ${st(4)}/><path d="M47 34 L48.5 16 H51.5 L53 34 Z" fill="#FF7F9C" ${st(4)}/><path d="M28 92 Q42 66 44 42 H56 Q58 66 72 92 Z" fill="#FF7F9C" ${st()}/><path d="M38 78 H62 M42 62 H58 M44 50 H56" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M42 92 Q50 80 58 92" fill="#FFF0F5" ${st(4)}/><rect x="36" y="34" width="28" height="9" rx="3" fill="#fff" ${st(4)}/><rect x="45" y="22" width="10" height="5" rx="2" fill="#fff" ${st(3)}/><path d="M20 18 Q20 26 28 26 Q20 26 20 34 Q20 26 12 26 Q20 26 20 18 Z" fill="#FFB347"/><path d="M82 34 Q82 40 88 40 Q82 40 82 46 Q82 40 76 40 Q82 40 82 34 Z" fill="#FFB347"/>`,
    "かぞく": `<path d="M8 94 Q8 66 30 66 Q50 66 50 94 Z" fill="#AED8FF" ${st()}/><path d="M50 94 Q50 66 70 66 Q92 66 92 94 Z" fill="#FFB0CD" ${st()}/><path d="M56 30 Q52 64 58 66 H84 Q90 60 84 30 Z" fill="#7A4E36" ${st()}/><circle cx="30" cy="40" r="16" fill="#FFE6D4" ${st()}/><path d="M14 38 Q16 22 30 22 Q44 22 46 38 Q36 30 26 32 Q18 32 14 38 Z" fill="#5E3B2A" ${st(4)}/><circle cx="70" cy="40" r="16" fill="#FFE6D4" ${st()}/><path d="M54 40 Q54 22 70 22 Q86 22 86 40 Q78 30 66 30 Q58 32 54 40 Z" fill="#7A4E36" ${st(4)}/>` + face(30, 44, 0.55) + face(70, 44, 0.55) + `<path d="M34 96 Q34 80 50 80 Q66 80 66 96 Z" fill="#FFE27A" ${st()}/><circle cx="50" cy="66" r="13" fill="#FFE6D4" ${st()}/><path d="M37 64 Q38 52 50 52 Q62 52 63 64 Q56 58 50 60 Q44 58 37 64 Z" fill="#5E3B2A" ${st(3.4)}/>` + face(50, 68, 0.45),
    // ---- слова из учебника: вторая часть ----
    "あき": `<path d="M50 66 Q52 80 44 92" fill="none" ${st()}/><path d="M50 8 L58 28 L72 20 L68 38 L88 36 L77 50 L87 59 L64 61 L66 76 L50 66 L34 76 L36 61 L13 59 L23 50 L12 36 L32 38 L28 20 L42 28 Z" fill="#FF8A4C" ${st()}/><path d="M50 22 V60 M50 46 L66 36 M50 46 L34 36" fill="none" stroke="#E8663A" stroke-width="3" stroke-linecap="round"/>` + face(50, 50, 0.6) + `<path d="M80 74 q8 -2 10 6 q-8 4 -10 -6 Z" fill="#FFC34D" ${st(3)}/><path d="M14 80 q6 -6 12 0 q-6 6 -12 0 Z" fill="#FFB0CD" ${st(3)}/>`,
    "まど": `<rect x="14" y="12" width="72" height="68" rx="6" fill="#DDF1FF" ${st()}/><path d="M54 30 q2 -6 8 -4 q4 -4 9 0 q5 0 5 5 H52 Z" fill="#fff"/><path d="M50 12 V80 M14 46 H86" ${st(4)}/><path d="M14 12 H32 Q24 44 32 80 H14 Z M86 12 H68 Q76 44 68 80 H86 Z" fill="#FFB0CD" ${st(4)}/><path d="M38 24 L44 18 M38 34 L46 26" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><rect x="8" y="78" width="84" height="11" rx="4" fill="#F4C79C" ${st()}/>`,
    "わたし": person(46, 40, 22, { long: true, shirt: "#FFB0CD" }) + `<g transform="rotate(225 48 52)">` + hand(48, 52, "#FFB0CD") + `</g><path d="M80 20 c-3 -4 -8 -2 -6 2 1 2 6 5 6 5s5 -3 6 -5c2 -4 -3 -6 -6 -2z" fill="#FF7FA8" ${st(2.4)}/>` + spark(16, 22, 6),
    "わたくし": `<g transform="rotate(-10 50 60)">` + person(50, 42, 22, { long: true, shirt: "#8FA8E8", collar: "#fff", eyes: "closed" }) + `</g>` + spark(18, 22, 7) + spark(84, 30, 6) + spark(80, 12, 4, "#FFB0CD"),
    "あなた": person(66, 38, 18, { shirt: "#AED8FF" }) + hand(44, 64) + spark(22, 24, 6, "#FFB0CD") + `<path d="M48 54 L56 48 M48 74 L56 80" ${st(3)}/>`,
    "かれ": person(50, 40, 23, { shirt: "#AED8FF", collar: "#fff" }),
    "かのじょ": person(50, 40, 23, { long: true, shirt: "#FFB0CD" }) + `<path d="M64 20 l9 -7 v14 Z M64 20 l-9 -7 v14 Z" fill="#FF9EC0" ${st(3)}/><circle cx="64" cy="20" r="3" fill="#FF7FA8" ${st(2.4)}/>`,
    "あのひと": `<path d="M8 90 Q50 72 92 86" fill="none" stroke="#9FD49A" stroke-width="6" stroke-linecap="round"/>` + person(72, 34, 11, { shirt: "#FFE27A" }) + `<path d="M36 58 L58 42" fill="none" stroke="#FF9EC0" stroke-width="3.4" stroke-dasharray="3 6" stroke-linecap="round"/>` + `<g transform="rotate(-30 30 70)">` + hand(42, 70) + `</g>`,
    "あのかた": `<path d="M8 90 Q50 72 92 86" fill="none" stroke="#9FD49A" stroke-width="6" stroke-linecap="round"/>` + person(72, 34, 11, { shirt: "#5E6FA8", collar: "#fff", tie: "#FF7FA8", hair: "#3E3A4A" }) + spark(54, 16, 6) + spark(90, 14, 5) + `<path d="M36 58 L58 42" fill="none" stroke="#FF9EC0" stroke-width="3.4" stroke-dasharray="3 6" stroke-linecap="round"/>` + `<g transform="rotate(-30 30 70)">` + hand(42, 70) + `</g>`,
    "だれ": `<path d="M18 94 Q18 66 50 64 Q82 66 82 94 Z" fill="#D9CCD3" ${st()}/><circle cx="50" cy="40" r="22" fill="#D9CCD3" ${st()}/><text x="50" y="52" font-size="32" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#fff">?</text><path d="M66 10 h24 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-12 l-6 6 v-6 h-6 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6 Z" fill="#FF9EC0" ${st(3.4)}/><text x="78" y="31" font-size="18" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#fff">?</text>`,
    "さん": `<rect x="44" y="12" width="12" height="16" rx="3" fill="#FFE27A" ${st(4)}/><rect x="12" y="24" width="76" height="54" rx="10" fill="#fff" ${st()}/><path d="M12 36 Q12 24 22 24 H78 Q88 24 88 36 V40 H12 Z" fill="#FF9EC0" ${st(4)}/><circle cx="32" cy="59" r="11" fill="#FFE6D4" ${st(3.4)}/><path d="M22 56 Q22 46 32 46 Q42 46 42 56 Q36 51 32 53 Q27 51 22 56 Z" fill="#7A4E36"/><path d="M50 54 H78 M50 66 H70" stroke="#E4D6DD" stroke-width="5" stroke-linecap="round"/>` + spark(84, 84, 7, "#FFB0CD"),
    "ええ": `<path d="M14 34 q-6 8 0 16 M8 30 q-8 12 0 24" fill="none" stroke="#C9B6C0" stroke-width="3.4" stroke-linecap="round"/><circle cx="40" cy="62" r="26" fill="#FFE6D4" ${st()}/><path d="M28 60 q4 -5 8 0 M44 60 q4 -5 8 0 M34 70 q6 6 12 0" fill="none" ${st(2.6)}/><ellipse cx="25" cy="68" rx="4" ry="2.4" fill="#FFA3BA"/><ellipse cx="55" cy="68" rx="4" ry="2.4" fill="#FFA3BA"/><path d="M62 10 h26 a6 6 0 0 1 6 6 v16 a6 6 0 0 1 -6 6 h-14 l-8 7 v-7 h-4 a6 6 0 0 1 -6 -6 v-16 a6 6 0 0 1 6 -6 Z" fill="#DCF6EC" ${st(3.4)}/><path d="M66 24 L73 31 L86 17" fill="none" stroke="#23A57F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    "そう": `<circle cx="40" cy="62" r="26" fill="#FFE6D4" ${st()}/>` + face(40, 64, 0.8) + `<rect x="70" y="56" width="9" height="20" rx="4.5" fill="#FFE6D4" ${st(3)}/><rect x="64" y="68" width="18" height="18" rx="7" fill="#FFE6D4" ${st(3)}/><path d="M60 10 h28 a6 6 0 0 1 6 6 v16 a6 6 0 0 1 -6 6 h-16 l-8 7 v-7 h-4 a6 6 0 0 1 -6 -6 v-16 a6 6 0 0 1 6 -6 Z" fill="#FFF1C4" ${st(3.4)}/><path d="M75 16 V27" stroke="#CF8600" stroke-width="5" stroke-linecap="round"/><circle cx="75" cy="33" r="2.8" fill="#CF8600"/>` + spark(16, 26, 6),
    // ---- люди и профессии ----
    "いしゃ": person(50, 36, 22, { shirt: "#fff", collar: "#AED8FF" }) + `<path d="M39 60 Q36 76 50 77 Q64 76 61 60" fill="none" ${st(3.4)}/><circle cx="50" cy="80" r="4.5" fill="#AED8FF" ${st(3)}/><path d="M76 10 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 Z" fill="#FF7F9C" ${st(3)}/>`,
    "きょうし": `<rect x="6" y="8" width="56" height="40" rx="4" fill="#5E9E7A" ${st()}/><text x="31" y="38" font-size="26" text-anchor="middle" font-family="Klee One, serif" font-weight="600" fill="#fff">あ</text><path d="M14 56 H30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + bar("M56 80 L38 42", "#E8B07A", 3) + person(76, 52, 16, { shirt: "#8FA8E8", collar: "#fff", hair: "#3E3A4A" }),
    "しゅふ": person(42, 38, 21, { long: true, shirt: "#FFB0CD" }) + `<path d="M31 64 H53 L56 86 H28 Z" fill="#fff" ${st(3.4)}/><path d="M42 72 c-2 -3 -6 -1 -4 2 1 1 4 4 4 4s3 -3 4 -4c2 -3 -2 -5 -4 -2z" fill="#FF7FA8"/>` + bar("M90 22 L87 58", "#E8B07A", 4) + `<ellipse cx="86" cy="66" rx="9" ry="7" fill="#D9CCD3" ${st(4)}/>`,
    "べんごし": person(32, 42, 18, { long: true, shirt: "#3E4A6E", collar: "#fff", hair: "#3E3A4A" }) + `<path d="M74 28 V84 M62 86 H86 M60 32 H88" fill="none" ${st(4)}/><circle cx="74" cy="26" r="4" fill="#FFE27A" ${st(3)}/><path d="M60 32 L53 54 M60 32 L67 54 M88 32 L81 54 M88 32 L95 54" fill="none" ${st(2.4)}/><path d="M51 54 H69 Q60 66 51 54 Z M79 54 H97 Q88 66 79 54 Z" fill="#FFE27A" ${st(3)}/>`,
    "がくせい": person(50, 34, 21, { shirt: "#AED8FF", collar: "#fff" }) + `<path d="M18 70 Q34 63 50 70 Q66 63 82 70 V90 Q66 83 50 90 Q34 83 18 90 Z" fill="#fff" ${st(4)}/><path d="M50 70 V90 M26 74 Q34 71 42 74 M58 74 Q66 71 74 74" fill="none" ${st(2.4)}/>` + spark(14, 22, 6) + spark(86, 18, 5, "#FFB0CD"),
    "だいがくせい": person(50, 44, 21, { shirt: "#8FA8E8" }) + `<path d="M34 22 V31 Q50 38 66 31 V22 Z" fill="#3E3A4A" ${st(4)}/><path d="M50 8 L86 18 L50 28 L14 18 Z" fill="#3E3A4A" ${st(4)}/><path d="M50 18 L80 22 V36" fill="none" stroke="#FFE27A" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="38" r="3.4" fill="#FFE27A" ${st(2.4)}/>` + spark(14, 38, 6),
    "こうこうせい": person(50, 36, 21, { long: true, shirt: "#3E4A7A" }) + `<path d="M37 58 L50 74 L63 58 Q50 62 37 58 Z" fill="#fff" ${st(3)}/><path d="M50 74 l-10 -6 v13 Z M50 74 l10 -6 v13 Z" fill="#FF5C6C" ${st(3)}/><circle cx="50" cy="74" r="3.4" fill="#FF5C6C" ${st(2.4)}/>` + spark(14, 20, 6) + spark(86, 24, 5, "#FFB0CD"),
    "ぎんこういん": person(36, 40, 18, { shirt: "#5E6FA8", collar: "#fff", tie: "#FFE27A", hair: "#3E3A4A" }) + `<ellipse cx="78" cy="86" rx="15" ry="5" fill="#FFE27A" ${st(3.4)}/><ellipse cx="78" cy="78" rx="15" ry="5" fill="#FFE27A" ${st(3.4)}/><ellipse cx="78" cy="70" rx="15" ry="5" fill="#FFE27A" ${st(3.4)}/><circle cx="76" cy="36" r="15" fill="#FFE27A" ${st()}/><text x="76" y="44" font-size="22" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#CF8600">¥</text>` + shine(70, 28, -30, 0.8),
    "せんぱい": `<circle cx="32" cy="50" r="30" fill="#FFE1EC"/>` + person(32, 38, 17, { shirt: "#8FA8E8", collar: "#fff" }) + `<g opacity=".45">` + person(74, 56, 12, { long: true, shirt: "#FFB0CD" }) + `</g>` + spark(58, 14, 7) + spark(8, 14, 5, "#FFB0CD"),
    "こうはい": `<g opacity=".45">` + person(32, 38, 17, { shirt: "#8FA8E8", collar: "#fff" }) + `</g><circle cx="74" cy="62" r="24" fill="#FFE1EC"/>` + person(74, 56, 12, { long: true, shirt: "#FFB0CD" }) + spark(90, 30, 6) + spark(58, 32, 4, "#FFB0CD"),
    "みみ": `<path d="M18 40 Q10 50 18 60 M10 32 Q-2 50 10 68" fill="none" stroke="#FF9EC0" stroke-width="4" stroke-linecap="round"/><path d="M46 14 C72 10 86 30 84 50 C82 64 72 66 68 78 C64 92 46 92 44 80 C43 74 48 70 50 64 C38 60 32 48 32 36 C32 24 38 16 46 14 Z" fill="#FFDCC8" ${st()}/><path d="M46 28 C60 24 72 34 70 48 C68 56 60 58 58 50" fill="none" stroke="#E8A890" stroke-width="4.4" stroke-linecap="round"/><ellipse cx="52" cy="46" rx="5" ry="6" fill="#F2B9A0"/><ellipse cx="72" cy="64" rx="4" ry="2.4" fill="#FFA3BA" opacity=".85"/>`,
    "あし": `<path d="M30 46 C30 30 64 30 66 46 C68 60 64 88 46 88 C30 88 30 62 30 46 Z" fill="#FFDCC8" ${st()}/><circle cx="34" cy="26" r="8" fill="#FFDCC8" ${st(4)}/><circle cx="48" cy="20" r="7" fill="#FFDCC8" ${st(4)}/><circle cx="60" cy="22" r="6" fill="#FFDCC8" ${st(4)}/><circle cx="70" cy="28" r="5" fill="#FFDCC8" ${st(4)}/><circle cx="76" cy="38" r="4.4" fill="#FFDCC8" ${st(4)}/>`,
    "くち": `<path d="M10 50 Q30 26 50 38 Q70 26 90 50 Q70 80 50 80 Q30 80 10 50 Z" fill="#FF7F9C" ${st()}/><path d="M14 50 Q50 62 86 50" fill="none" ${st(4)}/>` + shine(36, 40, -10),
    "かお": `<path d="M20 60 Q14 86 28 88 L30 50 Z M80 60 Q86 86 72 88 L70 50 Z" fill="#7A4E36" ${st()}/><circle cx="50" cy="56" r="32" fill="#FFE6D4" ${st()}/><path d="M17 56 Q14 18 50 18 Q86 18 83 56 Q80 42 72 40 Q66 46 60 40 Q50 48 40 40 Q34 46 28 40 Q20 42 17 56 Z" fill="#7A4E36" ${st()}/><path d="M66 22 l10 -8 v16 Z M66 22 l-10 -8 v16 Z" fill="#FF9EC0" ${st(3.4)}/><circle cx="66" cy="22" r="3.4" fill="#FF7FA8" ${st(2.6)}/>` + shine(36, 28, -30, 0.7) + face(50, 62)
  };
  // ---- вежливые фразы (вкладка «Слова» → «Фразы»): сценки в рамке ----
  {
    const SK = "#FFE6D4";
    const frame = (bg, inner) => `<rect x="6" y="8" width="88" height="84" rx="16" fill="${bg}"/>` + inner + `<rect x="6" y="8" width="88" height="84" rx="16" fill="none" ${st()}/>`;
    const ground = (c = "#B9E6A8", y = 80) => `<path d="M6 ${y} H94 V78 Q94 92 80 92 H20 Q6 92 6 78 Z" fill="${c}"/><path d="M6 ${y} H94" stroke="${O}" stroke-width="3" opacity=".25"/>`;
    // машущая рука: плечо (sx, sy) → ладонь (x, y), рядом дуги движения
    const wave = (sx, sy, x, y, sleeve = "#FFB0CD", motion = true) => bar(`M${sx} ${sy} Q${(sx + x) / 2 + 6} ${(sy + y) / 2 + 6} ${x} ${y + 6}`, sleeve, 7) +
      `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="7.5" fill="${SK}" ${st(3.4)}/>` +
      (motion ? `<path d="M${x + 10} ${y - 8} q5 8 0 16 M${x - 10} ${y - 8} q-5 8 0 16" fill="none" stroke="#C9B6C0" stroke-width="3.4" stroke-linecap="round"/>` : "");
    const heart = (x, y, s = 1, c = "#FF7FA8") => `<path d="M${x} ${y + 6 * s} C${x - 12 * s} ${y - 2 * s} ${x - 8 * s} ${y - 12 * s} ${x} ${y - 6 * s} C${x + 8 * s} ${y - 12 * s} ${x + 12 * s} ${y - 2 * s} ${x} ${y + 6 * s} Z" fill="${c}" ${st(2.6)}/>`;
    const sun = (x, y, r) => { let s = ""; for (let i = 0; i < 8; i++) s += `<path d="M${x} ${y - r - 3} V${y - r - 8}" transform="rotate(${i * 45} ${x} ${y})" stroke="#FFB347" stroke-width="4" stroke-linecap="round"/>`; return s + `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFD84D" ${st(3.4)}/>`; };
    const moon = (x, y, r) => `<path d="M${x} ${y - r} A${r} ${r} 0 1 0 ${x + r * 0.95} ${y + r * 0.45} A${r * 0.78} ${r * 0.78} 0 1 1 ${x} ${y - r} Z" fill="#FFE9A0" ${st(3.4)}/>`;
    const bow = (deg, inner, cx = 50, cy = 90) => `<g transform="rotate(${deg} ${cx} ${cy})">${inner}</g>`;
    const sweat = (x, y) => `<path d="M${x} ${y} q-5 7 0 10 q5 -3 0 -10 Z" fill="#AED8FF" ${st(2.4)}/>`;
    const house = (x, y, k = 1, door = "#C98E5A") => `<rect x="${x - 18 * k}" y="${y}" width="${36 * k}" height="${26 * k}" rx="3" fill="#FFF0E0" ${st(4)}/><path d="M${x - 25 * k} ${y + 3 * k} L${x} ${y - 19 * k} L${x + 25 * k} ${y + 3 * k} Z" fill="#FF7FA8" ${st(4)}/><rect x="${x - 6 * k}" y="${y + 10 * k}" width="${12 * k}" height="${16 * k}" rx="2" fill="${door}" ${st(3)}/>`;
    const bowl = (y = 66, empty = false) => (empty ? "" : `<path d="M26 ${y} Q26 ${y - 18} 50 ${y - 18} Q74 ${y - 18} 74 ${y} Z" fill="#fff" ${st(4)}/>`) +
      `<path d="M18 ${y} H82 Q80 ${y + 24} 50 ${y + 24} Q20 ${y + 24} 18 ${y} Z" fill="#FFB0CD" ${st()}/><g fill="#fff"><circle cx="34" cy="${y + 10}" r="2.6"/><circle cx="50" cy="${y + 13}" r="2.6"/><circle cx="66" cy="${y + 10}" r="2.6"/></g>`;
    const tie = { shirt: "#AED8FF", collar: "#fff" };
    Object.assign(I, {
      "おはよう": frame("#FFE3D1", ground() + sun(76, 30, 9) + person(42, 44, 17, { long: true, shirt: "#FFB0CD" }) + wave(56, 72, 70, 52, "#FFB0CD") + spark(18, 22, 5)),
      "おはよう ございます": frame("#FFE3D1", sun(78, 28, 8) + bow(-16, person(52, 40, 17, tie)) + ground("#B9E6A8", 74) + spark(20, 22, 5) + spark(84, 56, 5, "#FFB0CD")),
      "こんにちは": frame("#CDEBFF", ground() + sun(78, 28, 10) + `<path d="M14 34 q0 -7 7 -6 q2 -6 9 -4 q6 -1 6 5 q5 0 5 5 Z" fill="#fff" ${st(3)}/>` + person(42, 46, 17, { shirt: "#FFE27A" }) + wave(56, 74, 70, 54, "#FFE27A")),
      "こんばんは": frame("#8C84D6", ground("#6E6AB8") + moon(76, 28, 10) + spark(20, 22, 4) + spark(30, 34, 3) + person(42, 46, 17, { long: true, shirt: "#FFB0CD" }) + wave(56, 74, 70, 54, "#FFB0CD")),
      "さようなら": frame("#FFF0E0", `<path d="M6 80 H94 V78 Q94 92 80 92 H20 Q6 92 6 78 Z" fill="#F6D9B8"/>` +
        `<rect x="20" y="58" width="13" height="20" rx="4" fill="#FF6B6B" ${st(3.4)}/>` + person(42, 44, 17, { shirt: "#8FA8E8" }) + wave(56, 72, 72, 46, "#8FA8E8")),
      "おやすみなさい": frame("#6E6AB8", moon(74, 26, 9) + spark(22, 22, 4) + `<path d="M14 56 Q14 44 28 46 H52 Q62 46 62 56 Q62 64 52 64 H24 Q14 64 14 56 Z" fill="#EAF4FF" ${st(4)}/>` +
        `<circle cx="38" cy="50" r="13" fill="${SK}" ${st(4)}/><path d="M25 48 Q26 36 38 36 Q50 36 51 48 Q44 42 38 43 Q31 42 25 48 Z" fill="#7A4E36" ${st(3)}/>` + sleepy(38, 53, 0.5) +
        `<path d="M12 64 Q50 56 88 64 V86 Q88 90 84 90 H16 Q12 90 12 86 Z" fill="#FFB0CD" ${st()}/><path d="M24 74 h10 M48 72 h10 M70 76 h10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>` +
        `<text x="62" y="46" font-family="system-ui,sans-serif" font-weight="800" font-size="12" fill="#FFE27A">z</text><text x="70" y="40" font-family="system-ui,sans-serif" font-weight="800" font-size="9" fill="#FFE27A">z</text>`),
      "ありがとう": frame("#FFE8F0", person(50, 38, 17, { long: true, shirt: "#FFB0CD" }) + heart(50, 72, 1.25) + spark(18, 24, 6) + spark(82, 30, 5, "#FF9EC0") + heart(80, 56, 0.5, "#FFB0CD")),
      "ありがとう ございます": frame("#FFF5E4", bow(-16, person(50, 40, 17, tie)) + ground("#F6D9B8", 74) + heart(80, 50, 0.8) + heart(84, 30, 0.5, "#FFB0CD") + spark(18, 24, 6) + flower(20, 82, 5, "#FFB0CD")),
      "すみません": frame("#EAF4FF", bow(-18, person(52, 40, 17, { long: true, shirt: "#C8B8FF" })) + ground("#CFE3F7", 74) + sweat(76, 28) + sweat(84, 40) + `<path d="M18 24 l6 6 M24 24 l-6 6" stroke="#9A7BFF" stroke-width="3" stroke-linecap="round"/>`),
      "いいえ": `<circle cx="40" cy="62" r="26" fill="${SK}" ${st()}/><path d="M28 58 q4 4 8 0 M44 58 q4 4 8 0 M35 71 q5 4 10 0" fill="none" ${st(2.6)}/><ellipse cx="25" cy="67" rx="4" ry="2.4" fill="#FFA3BA"/><ellipse cx="55" cy="67" rx="4" ry="2.4" fill="#FFA3BA"/>` +
        `<path d="M8 50 q-5 8 0 16 M74 50 q5 8 0 16" fill="none" stroke="#C9B6C0" stroke-width="3.4" stroke-linecap="round"/>` +
        `<path d="M62 10 h26 a6 6 0 0 1 6 6 v16 a6 6 0 0 1 -6 6 h-14 l-8 7 v-7 h-4 a6 6 0 0 1 -6 -6 v-16 a6 6 0 0 1 6 -6 Z" fill="#FFE1E8" ${st(3.4)}/><path d="M68 17 L82 31 M82 17 L68 31" stroke="#E2557E" stroke-width="5" stroke-linecap="round"/>`,
      "いってきます": frame("#DFF3D6", ground() + house(26, 42, 0.9) + person(64, 42, 14, { long: true, shirt: "#FFB0CD" }) + `<rect x="74" y="58" width="12" height="16" rx="4" fill="#FF6B6B" ${st(3)}/>` +
        `<path d="M48 76 h-10 M52 68 h-8" stroke="#C9B6C0" stroke-width="3" stroke-linecap="round"/><path d="M76 28 l8 6 -8 6" fill="none" stroke="#5A3848" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
      "いってらっしゃい": frame("#FFF0E0", `<rect x="16" y="20" width="44" height="62" rx="4" fill="#C98E5A" ${st(4)}/><rect x="22" y="26" width="32" height="56" fill="#FFF8EE"/>` +
        person(38, 46, 13, { shirt: "#FFE27A" }) + wave(48, 70, 70, 44, "#FFE27A") + heart(80, 70, 0.7)),
      "ただいま": frame("#FFE8F0", ground() + house(36, 46, 1.25, "#FFF8EE") + heart(36, 18, 0.7) + person(74, 50, 12, { long: true, shirt: "#FFB0CD" }) + `<path d="M62 30 l-8 6 8 6" fill="none" stroke="#5A3848" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
      "おかえりなさい": frame("#FFF0E0", `<path d="M6 76 H94" stroke="#E8C9A8" stroke-width="3"/>` + wave(36, 66, 18, 42, "#AED8FF", false) + wave(64, 66, 82, 42, "#AED8FF", false) + person(50, 42, 16, { shirt: "#AED8FF" }) + heart(22, 22, 0.6) + heart(78, 22, 0.6, "#FFB0CD")),
      "いただきます": frame("#FFF5E4", bowl(68) + `<path d="M30 46 q-4 -6 0 -12 M70 46 q-4 -6 0 -12" fill="none" stroke="#C9B6C0" stroke-width="3.4" stroke-linecap="round"/>` +
        `<rect x="37" y="42" width="12" height="12" rx="3" fill="#AED8FF" ${st(3.4)}/><rect x="51" y="42" width="12" height="12" rx="3" fill="#AED8FF" ${st(3.4)}/>` +
        `<path d="M50 44 H42 Q38 30 41 20 Q43 13 46 13 Q50 13 50 20 Z" fill="${SK}" ${st(3.4)}/><path d="M50 44 H58 Q62 30 59 20 Q57 13 54 13 Q50 13 50 20 Z" fill="${SK}" ${st(3.4)}/>` + spark(20, 24, 6) + spark(80, 24, 5, "#FFB0CD")),
      "ごちそうさまでした": frame("#FFF5E4", bowl(56, true) + `<path d="M24 56 Q50 64 76 56" fill="#F3E3EA"/>` + face(50, 68, 0.75) + bar("M22 48 L80 40", "#E8B07C", 5) + bar("M24 54 L82 46", "#FF9EC0", 5) + spark(18, 22, 6) + spark(82, 22, 7) + spark(52, 26, 4, "#FFB0CD")),
      "はじめまして": frame("#EAF4FF", person(28, 46, 13, { long: true, shirt: "#FFB0CD" }) + person(72, 46, 13, { shirt: "#8FA8E8" }) + spark(50, 30, 7) + heart(50, 52, 0.55) + spark(42, 18, 4, "#FFB0CD") + spark(60, 18, 4, "#9A7BFF")),
      "です": person(46, 38, 20, { long: true, shirt: "#FFB0CD" }) + `<rect x="54" y="70" width="22" height="14" rx="3" fill="#fff" ${st(3)}/><path d="M58 75 h14 M58 80 h9" stroke="#FF7FA8" stroke-width="2.4" stroke-linecap="round"/>` +
        `<path d="M64 6 h26 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-12 l-6 6 v-6 h-8 a6 6 0 0 1 -6 -6 v-12 a6 6 0 0 1 6 -6 Z" fill="#FFF1C4" ${st(3.4)}/><circle cx="68" cy="18" r="2.4" fill="${O}"/><circle cx="76" cy="18" r="2.4" fill="${O}"/><circle cx="84" cy="18" r="2.4" fill="${O}"/>`,
      "よろしく おねがい します": frame("#FFE8F0", bow(-26, person(56, 42, 17, { long: true, shirt: "#FFB0CD" })) + ground("#FFCFE0", 74) + flower(80, 82, 5, "#fff") + flower(20, 82, 5, "#C8B8FF") + spark(82, 24, 6) + heart(70, 18, 0.55) + spark(18, 22, 4, "#FFB0CD"))
    });
  }
  // ---- урок «Новые друзья»: флаги, национальности, университет, герои учебника (ключ "p:id") ----
  {
    const SK = "#FFE6D4";
    // флаг 70×50 в своих координатах; flag(k, x, y, s) ставит его в картинку
    const FW = 70, FH = 50, FD = Math.hypot(FW, FH);
    const pts = (P) => "M" + P.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";
    // диагональная полоса из угла в угол, обрезанная по краю флага
    const diag = (w, c, flip) => {
      const a = (w * FD) / FW, b = (w * FD) / FH;
      const P = flip ? [[FW, 0], [FW, a], [b, FH], [0, FH], [0, FH - a], [FW - b, 0]] : [[0, 0], [b, 0], [FW, FH - a], [FW, FH], [FW - b, FH], [0, a]];
      return `<path d="${pts(P)}" fill="${c}"/>`;
    };
    const trig = (x, y, deg) => `<g transform="rotate(${deg} ${x} ${y})" fill="${O}"><rect x="${x - 5}" y="${y - 4.6}" width="10" height="2.2" rx="1"/><rect x="${x - 5}" y="${y - 1.1}" width="10" height="2.2" rx="1"/><rect x="${x - 5}" y="${y + 2.4}" width="10" height="2.2" rx="1"/></g>`;
    const FLAG = {
      jp: `<rect width="70" height="50" rx="4" fill="#fff"/><circle cx="35" cy="25" r="13" fill="#FF5C6C"/>`,
      kr: `<rect width="70" height="50" rx="4" fill="#fff"/><circle cx="35" cy="25" r="11" fill="#4A6FC8"/><path d="M24 25 A11 11 0 0 1 46 25 A5.5 5.5 0 0 1 35 25 A5.5 5.5 0 0 0 24 25 Z" fill="#FF5C6C"/>` +
        trig(13, 11, -34) + trig(57, 11, 34) + trig(13, 39, 34) + trig(57, 39, -34),
      us: `<rect width="70" height="50" rx="4" fill="#fff"/>` + [0, 2, 4, 6].map((i) => `<rect y="${(i * 50 / 7).toFixed(2)}" width="70" height="${(50 / 7).toFixed(2)}" fill="#FF5C6C"/>`).join("") +
        `<rect width="30" height="${(50 * 4 / 7).toFixed(2)}" fill="#4A6FC8"/>` + [6, 15, 24].flatMap((x) => [7, 15, 23].map((y) => `<circle cx="${x}" cy="${y - 1}" r="2" fill="#fff"/>`)).join(""),
      uk: `<rect width="70" height="50" rx="4" fill="#4A6FC8"/>` + diag(6, "#fff") + diag(6, "#fff", true) + diag(2, "#FF5C6C") + diag(2, "#FF5C6C", true) +
        `<rect x="28" width="14" height="50" fill="#fff"/><rect y="18" width="70" height="14" fill="#fff"/><rect x="31.5" width="7" height="50" fill="#FF5C6C"/><rect y="21.5" width="70" height="7" fill="#FF5C6C"/>`,
      ru: `<rect width="70" height="50" rx="4" fill="#fff"/><rect y="16.7" width="70" height="16.7" fill="#4A7FD8"/><path d="M0 33.3 H70 V46 Q70 50 66 50 H4 Q0 50 0 46 Z" fill="#FF5C6C"/>`
    };
    const flag = (k, x, y, s = 1, w = 5) => `<g transform="translate(${x} ${y}) scale(${s})">${FLAG[k]}<rect width="70" height="50" rx="4" fill="none" ${st(w)}/></g>`;
    // страна: флаг на древке над травкой
    const country = (k) => `<ellipse cx="50" cy="88" rx="40" ry="7" fill="#B9E6A8" ${st(4)}/>` + bar("M16 12 V86", "#E8B07A", 4) + `<circle cx="16" cy="11" r="5" fill="#FFE27A" ${st(3.4)}/>` + flag(k, 21, 15) + spark(86, 76, 5) + spark(34, 76, 4, "#FFB0CD");
    // национальность: человек с флажком в руке
    const nat = (k, o, extra = "") => person(42, 40, 21, o) + extra + bar("M76 88 V34", "#E8B07A", 3) + flag(k, 77, 32, 0.3, 9) + `<ellipse cx="76" cy="72" rx="6" ry="6.5" fill="${SK}" ${st(3.4)}/>`;
    const ponytail = (cx, cy, r, c) => `<path d="M${cx + r * 0.6} ${cy - r * 0.6} Q${cx + r * 1.9} ${cy - r * 0.5} ${cx + r * 1.5} ${cy + r * 1.1} Q${cx + r * 1.2} ${cy + r * 0.3} ${cx + r * 0.7} ${cy}" fill="${c}" ${st(4)}/>`;
    const ribbon = (x, y, c = "#FFB347", k = 1) => `<path d="M${x} ${y} l${9 * k} ${-7 * k} v${14 * k} Z M${x} ${y} l${-9 * k} ${-7 * k} v${14 * k} Z" fill="${c}" ${st(3)}/><circle cx="${x}" cy="${y}" r="${3 * k}" fill="${c}" ${st(2.4)}/>`;
    const glasses = (cx, cy, r) => { const k = r / 30, y = cy + r * 0.2; return `<circle cx="${cx - 7 * k}" cy="${y}" r="${6 * k}" fill="#fff" fill-opacity=".35" ${st(2.6)}/><circle cx="${cx + 7 * k}" cy="${y}" r="${6 * k}" fill="#fff" fill-opacity=".35" ${st(2.6)}/>` + face(cx, y, k).replace(/<ellipse[^>]*>/g, ""); };
    const bubble = (x, y, w, txt, c = "#FFF1C4", tc = "#CF8600") => `<path d="M${x} ${y} h${w} a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h${-(w - 18)} l-7 7 v-7 h-5 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6 Z" fill="${c}" ${st(3.4)}/>` +
      `<text x="${x + w / 2}" y="${y + 20}" font-size="16" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="${tc}">${txt}</text>`;
    // герои таблицы из учебника
    const MARY = { hair: "#F2C46B", shirt: "#FFF6EE", collar: "#FFD7B0" }, TAKESHI = { hair: "#2E2630", shirt: "#fff" }, SORA = { hair: "#2E2630", long: true, shirt: "#FFD2B0", collar: "#fff" },
      ROBERT = { hair: "#E3CF9A", shirt: "#F1E6D6", collar: "#FFD2B0" }, YAMA = { hair: "#2E2630", shirt: "#ECE8F2", collar: "#fff", tie: "#FFB347" };
    const mary = (cx, cy, r) => ponytail(cx, cy, r, MARY.hair) + person(cx, cy, r, MARY) + ribbon(cx + r * 0.8, cy - r * 0.75, "#FFB347", r / 24) + `<path d="M${cx - r * 0.9} ${cy + r * 1.1} L${cx - r * 0.5} ${cy + r * 2.1}" stroke="#E8955A" stroke-width="${r / 4}" stroke-linecap="round"/>`;
    const takeshi = (cx, cy, r) => person(cx, cy, r, TAKESHI) + `<path d="M${cx - r * 0.5} ${cy - r * 1.05} l${r * 0.15} ${-r * 0.3} l${r * 0.2} ${r * 0.24} l${r * 0.2} ${-r * 0.3} l${r * 0.2} ${r * 0.28} l${r * 0.2} ${-r * 0.26} l${r * 0.15} ${r * 0.3}" fill="${TAKESHI.hair}" ${st(3)}/>`;
    const sora = (cx, cy, r) => person(cx, cy, r, SORA);
    const robert = (cx, cy, r) => person(cx, cy, r, ROBERT);
    const yama = (cx, cy, r) => person(cx, cy, r, YAMA) + glasses(cx, cy, r);
    const portrait = (bg, inner) => `<circle cx="50" cy="50" r="46" fill="${bg}"/>` + inner;
    Object.assign(I, {
      "p:mary": portrait("#FFE8D6", mary(50, 42, 24)),
      "p:takeshi": portrait("#E3F0FF", takeshi(50, 42, 24)),
      "p:sora": portrait("#FFE1EC", sora(50, 42, 24)),
      "p:robert": portrait("#E8F6E2", robert(50, 42, 24)),
      "p:yamashita": portrait("#EDE6FF", yama(50, 42, 24)),
      // ---- флаги без древка (таблица в «Знакомстве») ----
      "f:にほん": flag("jp", 15, 25), "f:かんこく": flag("kr", 15, 25), "f:アメリカ": flag("us", 15, 25), "f:イギリス": flag("uk", 15, 25), "f:ロシア": flag("ru", 15, 25),
      // ---- страны и национальности ----
      "にほん": country("jp"),
      "かんこく": country("kr"),
      "アメリカ": country("us"),
      "イギリス": country("uk"),
      "ロシア": country("ru"),
      "にほんじん": nat("jp", TAKESHI),
      "かんこくじん": nat("kr", SORA),
      "アメリカじん": ponytail(42, 40, 21, MARY.hair) + nat("us", MARY, ribbon(42 + 21 * 0.8, 40 - 21 * 0.75, "#FFB347", 0.85)),
      "イギリスじん": nat("uk", ROBERT),
      "ロシアじん": nat("ru", { long: true, hair: "#B07A4E", shirt: "#FFB0CD" }, ribbon(42 + 21 * 0.75, 40 - 21 * 0.8, "#FF7FA8", 0.85)),
      // ---- университет, курс, возраст ----
      "だいがく": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/><rect x="14" y="44" width="72" height="44" rx="3" fill="#FFF0E0" ${st()}/><path d="M8 46 L50 18 L92 46 Z" fill="#AED8FF" ${st()}/>` +
        `<circle cx="50" cy="35" r="6" fill="#fff" ${st(3)}/><path d="M50 32 V35 L52 37" fill="none" ${st(2)}/>` +
        [24, 38, 62, 76].map((x) => `<rect x="${x - 3.5}" y="50" width="7" height="32" rx="2" fill="#fff" ${st(3)}/>`).join("") +
        `<path d="M43 88 V68 Q50 60 57 68 V88" fill="#C98E5A" ${st(3.4)}/><rect x="10" y="84" width="80" height="6" rx="2" fill="#E8D7C6" ${st(3.4)}/>` + bar("M50 18 V6", "#C9B6C0", 2) + `<path d="M51 6 h12 l-3 4 l3 4 h-12 Z" fill="#FF7FA8" ${st(2.6)}/>`,
      "りゅうがくせい": `<circle cx="74" cy="66" r="18" fill="#AED8FF" ${st(4)}/><path d="M60 58 q8 -2 10 6 q-2 8 -8 8 M78 50 q6 6 2 12 q6 4 10 0" fill="#B9E6A8" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>` +
        person(36, 42, 19, { shirt: "#AED8FF", hair: "#F2C46B" }) +
        `<g transform="rotate(-20 72 18)"><path d="M54 18 Q72 12 90 18 Q72 24 54 18 Z" fill="#fff" ${st(3.4)}/><path d="M70 17 L62 6 H68 L78 17 Z M70 19 L62 30 H68 L78 19 Z" fill="#FFB0CD" ${st(3)}/></g>` +
        `<path d="M8 22 q6 -4 12 0" fill="none" stroke="#C9B6C0" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/>`,
      "せんせい": `<rect x="8" y="10" width="40" height="30" rx="4" fill="#5E9E7A" ${st(4)}/><path d="M16 22 H38 M16 30 H30" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` +
        yama(62, 42, 21) + bar("M40 48 L22 34", "#E8B07A", 3) +
        `<circle cx="20" cy="80" r="10" fill="#FF7F9C" ${st(4)}/><path d="M20 70 q2 -6 7 -7" fill="none" ${st(3)}/><path d="M22 66 q6 -6 10 -2 q-6 4 -10 2 Z" fill="#9FD49A" ${st(2.4)}/>` + shine(16, 76, -30, 0.6),
      "せんこう": `<path d="M50 30 Q32 20 10 24 V82 Q32 78 50 88 Q68 78 90 82 V24 Q68 20 50 30 Z" fill="#fff" ${st()}/><path d="M50 30 V88" ${st(3.4)}/>` +
        `<text x="30" y="64" font-size="26" text-anchor="middle" font-family="Klee One, serif" font-weight="600" fill="#FF7FA8">あ</text><text x="70" y="64" font-size="26" text-anchor="middle" font-family="Klee One, serif" font-weight="600" fill="#5E9E7A">ア</text>` +
        `<path d="M64 22 V40 L68 36 L72 40 V22" fill="#FF9EC0" ${st(3)}/>` + spark(14, 12, 6) + spark(86, 10, 5, "#FFB0CD"),
      "なんねんせい": [1, 2, 3, 4].map((n, i) => `<rect x="${8 + i * 21}" y="${74 - i * 14}" width="21" height="${18 + i * 14}" fill="${["#FFE1EC", "#FFD2E2", "#FFC0D6", "#FFADC9"][i]}" ${st(4)}/><text x="${18.5 + i * 21}" y="${88}" font-size="13" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="${O}">${n}</text>`).join("") +
        person(60, 28, 9, { long: true, shirt: "#FFB0CD" }) + bubble(10, 8, 26, "?"),
      "なんさい": `<rect x="18" y="56" width="64" height="30" rx="8" fill="#FFE1EC" ${st()}/><path d="M18 66 q8 8 16 0 q8 8 16 0 q8 8 16 0 q8 8 16 0" fill="none" stroke="#FF9EC0" stroke-width="4"/><rect x="12" y="84" width="76" height="7" rx="3" fill="#fff" ${st(4)}/>` +
        `<rect x="45" y="34" width="10" height="22" rx="3" fill="#AED8FF" ${st(3.4)}/><path d="M50 18 q-6 8 0 12 q6 -4 0 -12 Z" fill="#FFB347" ${st(2.6)}/>` + bubble(62, 6, 26, "?") + spark(18, 30, 6),
      "はたち": `<rect x="14" y="54" width="72" height="32" rx="8" fill="#FFF1C4" ${st()}/><path d="M14 64 q9 8 18 0 q9 8 18 0 q9 8 18 0 q9 8 18 0" fill="none" stroke="#FFB347" stroke-width="4"/><rect x="8" y="84" width="84" height="7" rx="3" fill="#fff" ${st(4)}/>` +
        `<text x="50" y="50" font-size="38" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#FF7FA8" stroke="${O}" stroke-width="2.4" paint-order="stroke">20</text>` +
        spark(12, 20, 7) + spark(88, 22, 6, "#FFB0CD") + spark(80, 8, 4, "#9A7BFF") + `<path d="M24 12 l4 8 M70 10 l-3 9 M10 40 l8 2" stroke="#FF9EC0" stroke-width="3" stroke-linecap="round"/>`,
      // ---- фразы урока: あのう и そうですか ----
      "あのう": `<rect x="6" y="8" width="88" height="84" rx="16" fill="#F1ECFF"/>` + person(42, 48, 17, { long: true, shirt: "#FFB0CD" }) +
        bar("M60 74 Q66 56 64 38", "#FFB0CD", 7) + `<ellipse cx="64" cy="34" rx="6.5" ry="7.5" fill="${SK}" ${st(3.4)}/>` + `<path d="M26 38 q-5 7 0 10 q5 -3 0 -10 Z" fill="#AED8FF" ${st(2.4)}/>` +
        bubble(66, 14, 18, "…", "#fff", "#9A7BFF") + `<rect x="6" y="8" width="88" height="84" rx="16" fill="none" ${st()}/>`,
      "そうですか": `<rect x="6" y="8" width="88" height="84" rx="16" fill="#E6F6EE"/>` + `<g transform="rotate(10 40 70)">` + person(40, 48, 17, { shirt: "#AED8FF" }) + `</g>` +
        `<path d="M14 42 q-4 6 0 12 M66 40 q4 6 0 12" fill="none" stroke="#9FD49A" stroke-width="3.4" stroke-linecap="round"/>` + bubble(60, 14, 20, "!", "#FFF1C4", "#CF8600") + `<rect x="6" y="8" width="88" height="84" rx="16" fill="none" ${st()}/>`
    });
    // ---- урок «どうぞ よろしく»: новые флаги, языки, работа, герои, вывески ----
    const pstar = (cx, cy, R, c) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * 0.42 : R; d += (i ? "L" : "M") + (cx + q * Math.cos(a)).toFixed(1) + " " + (cy + q * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${c}"/>`; };
    Object.assign(FLAG, {
      cn: `<rect width="70" height="50" rx="4" fill="#FF5C6C"/>` + pstar(13, 13, 8, "#FFD84D") + pstar(26, 5.5, 2.6, "#FFD84D") + pstar(30, 10.5, 2.6, "#FFD84D") + pstar(30, 17, 2.6, "#FFD84D") + pstar(26, 22, 2.6, "#FFD84D"),
      fr: `<rect width="70" height="50" rx="4" fill="#fff"/><path d="M4 0 H23.3 V50 H4 Q0 50 0 46 V4 Q0 0 4 0 Z" fill="#4A6FC8"/><path d="M46.7 0 H66 Q70 0 70 4 V46 Q70 50 66 50 H46.7 Z" fill="#FF5C6C"/>`,
      de: `<rect width="70" height="50" rx="4" fill="#FF5C6C"/><path d="M4 0 H66 Q70 0 70 4 V16.7 H0 V4 Q0 0 4 0 Z" fill="#3E3A4A"/><path d="M0 33.3 H70 V46 Q70 50 66 50 H4 Q0 50 0 46 Z" fill="#FFD84D"/>`,
      es: `<rect width="70" height="50" rx="4" fill="#FF5C6C"/><rect y="12.5" width="70" height="25" fill="#FFD84D"/><rect x="14" y="19" width="9" height="12" rx="2" fill="#E8955A"/>`,
      my: `<rect width="70" height="50" rx="4" fill="#fff"/>` + [0, 2, 4, 6].map((i) => `<rect y="${(i * 50 / 7).toFixed(2)}" width="70" height="${(50 / 7).toFixed(2)}" fill="#FF5C6C"/>`).join("") +
        `<rect width="36" height="${(50 * 4 / 7).toFixed(2)}" fill="#4A6FC8"/><circle cx="14" cy="14" r="9" fill="#FFD84D"/><circle cx="17" cy="14" r="7.6" fill="#4A6FC8"/>` + pstar(27, 14, 6, "#FFD84D")
    });
    const FL = (k, x, y, s = 1, w = 5) => flag(k, x, y, s, w);
    Object.assign(I, {
      "f:ちゅうごく": FL("cn", 15, 25), "f:フランス": FL("fr", 15, 25), "f:ドイツ": FL("de", 15, 25), "f:マレーシア": FL("my", 15, 25),
      "ちゅうごく": country("cn"),
      "フランス": country("fr"),
      "ドイツ": country("de"),
      "マレーシア": country("my"),
      "ちゅうごくじん": nat("cn", { hair: "#2E2630", shirt: "#FF9E9E", collar: "#FFE27A" }),
      "くに": `<circle cx="50" cy="54" r="34" fill="#AED8FF" ${st()}/><path d="M26 34 Q34 28 40 36 Q46 40 40 48 Q34 56 38 64 Q30 66 26 56 Q20 46 26 34 Z M56 30 Q68 28 76 40 Q70 44 64 42 Q60 50 66 58 Q72 66 62 76 Q54 70 56 60 Q50 52 54 44 Q50 36 56 30 Z" fill="#B9E6A8" ${st(3.4)}/>` +
        shine(36, 30, -30, 0.8) + bar("M70 36 V12", "#C9B6C0", 2) + `<path d="M71 12 h16 l-4 5 l4 5 h-16 Z" fill="#FF7FA8" ${st(2.6)}/><circle cx="70" cy="37" r="4" fill="#FF5C6C" ${st(2.6)}/>` + spark(14, 86, 6) + spark(88, 84, 5, "#FFB0CD")
    });
    // книга-учебник языка: цвет обложки, флажок и буква на этикетке
    const langBook = (cover, k, glyph, gc = O, gs = 18) => `<rect x="20" y="10" width="60" height="80" rx="6" fill="${cover}" ${st()}/><path d="M30 10 V90" ${st(4)}/><rect x="37" y="20" width="36" height="58" rx="5" fill="#fff" ${st(3.4)}/>` +
      (k ? flag(k, 43, 26, 0.34, 9) : "") + `<text x="55" y="${k ? 68 : 58}" font-size="${gs}" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-weight="900" fill="${gc}">${glyph}</text>`;
    Object.assign(I, {
      "えいご": langBook("#AED8FF", "uk", "ABC", "#4A6FC8", 13),
      "ちゅうごくご": langBook("#FFB3B3", "cn", "中", "#E8454F", 19),
      "かんこくご": langBook("#C8D4FF", "kr", "한", "#4A6FC8", 19),
      "フランスご": langBook("#BFD2FF", "fr", "é", "#4A6FC8", 21),
      "ドイツご": langBook("#FFE38A", "de", "Ä", "#3E3A4A", 20),
      "スペインご": langBook("#FFCB96", "es", "ñ", "#E8454F", 22),
      "アラビアご": langBook("#B6E6C4", "", "ع", "#23845F", 30) + `<path d="M50 30 a6 6 0 1 0 6 8 a4.5 4.5 0 1 1 -6 -8 Z" fill="#FFD84D" ${st(2)}/>` + pstar(62, 33, 4, "#FFD84D"),
      "ロシアご": langBook("#FFB8D2", "ru", "Я", "#E8454F", 20),
      "なにご": `<path d="M8 12 h40 a8 8 0 0 1 8 8 v18 a8 8 0 0 1 -8 8 h-24 l-8 8 v-8 h-8 a8 8 0 0 1 -8 -8 v-18 a8 8 0 0 1 8 -8 Z" fill="#AED8FF" ${st(3.4)}/><text x="28" y="38" font-size="20" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#4A6FC8">Hi</text>` +
        `<path d="M52 30 h32 a8 8 0 0 1 8 8 v18 a8 8 0 0 1 -8 8 h-8 v8 l-8 -8 h-16 a8 8 0 0 1 -8 -8 v-18 a8 8 0 0 1 8 -8 Z" fill="#FFE1EC" ${st(3.4)}/><text x="68" y="56" font-size="20" text-anchor="middle" font-family="Klee One, serif" font-weight="600" fill="#FF5C8A">あ</text>` +
        `<circle cx="34" cy="76" r="15" fill="#FFF1C4" ${st(3.4)}/><text x="34" y="84" font-size="22" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#CF8600">?</text>` + spark(86, 14, 6) + spark(84, 86, 5, "#9A7BFF")
    });
    // ---- работа и учёба ----
    Object.assign(I, {
      "かいしゃいん": person(42, 36, 20, { shirt: "#5E6FA8", collar: "#fff", tie: "#FF7FA8", hair: "#2E2630" }) +
        `<rect x="62" y="64" width="30" height="24" rx="4" fill="#C98E5A" ${st(4)}/><path d="M71 64 V58 H83 V64" fill="none" ${st(3.4)}/><path d="M62 74 H92" ${st(2.6)}/><rect x="74" y="71" width="6" height="6" rx="1.5" fill="#FFE27A" ${st(2)}/>`,
      "だいがくいんせい": person(40, 40, 20, { shirt: "#8FC9A8", hair: "#5E3B2A" }) + glasses(40, 40, 20) +
        `<rect x="62" y="78" width="32" height="10" rx="2" fill="#FFB0CD" ${st(3.4)}/><rect x="64" y="68" width="28" height="10" rx="2" fill="#AED8FF" ${st(3.4)}/><rect x="61" y="58" width="30" height="10" rx="2" fill="#FFE27A" ${st(3.4)}/>` +
        `<path d="M76 46 L92 51 L76 56 L60 51 Z" fill="#3E3A4A" ${st(3)}/>` + spark(14, 16, 6) + spark(88, 22, 5, "#FFB0CD"),
      "しごと": `<rect x="16" y="16" width="68" height="46" rx="5" fill="#EDE6FF" ${st()}/><rect x="22" y="22" width="56" height="34" rx="2" fill="#fff"/>` +
        `<rect x="28" y="42" width="8" height="10" fill="#FFB0CD" ${st(2.4)}/><rect x="40" y="36" width="8" height="16" fill="#AED8FF" ${st(2.4)}/><rect x="52" y="30" width="8" height="22" fill="#B9E6A8" ${st(2.4)}/>` +
        `<path d="M64 46 L70 36 L76 30" fill="none" stroke="#FF7FA8" stroke-width="3.4" stroke-linecap="round"/><path d="M8 62 H92 L86 74 H14 Z" fill="#D9CCD3" ${st()}/>` +
        `<rect x="66" y="74" width="16" height="16" rx="3" fill="#fff" ${st(3.4)}/><path d="M82 78 q6 0 6 4 q0 4 -6 4" fill="none" ${st(3)}/><path d="M70 70 q-2 -3 0 -6 M76 70 q-2 -3 0 -6" fill="none" stroke="#C9B6C0" stroke-width="2.6" stroke-linecap="round"/>`,
      "こうこう": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/><rect x="8" y="44" width="84" height="44" rx="3" fill="#FFF0E0" ${st()}/><rect x="38" y="22" width="24" height="66" rx="3" fill="#FFE1EC" ${st()}/>` +
        `<circle cx="50" cy="36" r="7" fill="#fff" ${st(3)}/><path d="M50 32 V36 L53 38" fill="none" ${st(2)}/>` +
        [14, 26, 66, 78].flatMap((x) => [52, 68].map((y) => `<rect x="${x}" y="${y}" width="9" height="9" rx="1.5" fill="#AED8FF" ${st(2.6)}/>`)).join("") +
        `<path d="M44 88 V70 H56 V88" fill="#C98E5A" ${st(3)}/>` + flower(14, 30, 4, "#FFC4D8", 2.4) + flower(86, 30, 4, "#FFC4D8", 2.4),
      "れきし": `<path d="M18 22 H76 V78 H18 Z" fill="#FFF3D6" ${st()}/><rect x="10" y="14" width="10" height="72" rx="5" fill="#E8B07A" ${st(4)}/><rect x="74" y="14" width="10" height="72" rx="5" fill="#E8B07A" ${st(4)}/>` +
        `<path d="M30 64 L46 36 L62 64 Z" fill="#FFD27A" ${st(3)}/><path d="M38 50 H54" stroke="${O}" stroke-width="2" opacity=".5"/><path d="M28 72 H66" stroke="#E4C9A0" stroke-width="3.4" stroke-linecap="round"/>` +
        `<circle cx="60" cy="32" r="5" fill="#FFB347"/>` + `<path d="M86 64 h10 l-3 9 l3 9 h-10 l3 -9 Z" fill="#AED8FF" ${st(2.6)}/>`,
      "けいざい": `<path d="M12 86 H90" ${st()}/><rect x="16" y="62" width="14" height="24" fill="#FFB0CD" ${st(4)}/><rect x="36" y="50" width="14" height="36" fill="#AED8FF" ${st(4)}/><rect x="56" y="36" width="14" height="50" fill="#B9E6A8" ${st(4)}/>` +
        `<path d="M14 52 L36 38 L52 44 L80 16" fill="none" stroke="#FF7FA8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 14 L82 14 L82 28" fill="none" stroke="#FF7FA8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<ellipse cx="84" cy="78" rx="10" ry="4" fill="#FFE27A" ${st(3)}/><ellipse cx="84" cy="71" rx="10" ry="4" fill="#FFE27A" ${st(3)}/><text x="84" y="60" font-size="16" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#CF8600">¥</text>`,
      "なまえ": `<rect x="10" y="24" width="80" height="58" rx="10" fill="#fff" ${st()}/><path d="M10 44 V34 Q10 24 20 24 H80 Q90 24 90 34 V44 Z" fill="#FF9EC0" ${st(4)}/>` +
        `<text x="50" y="40" font-size="14" text-anchor="middle" font-family="Klee One, serif" font-weight="600" fill="#fff">なまえ</text><path d="M24 66 q6 -10 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#5E6FA8" stroke-width="3.4" stroke-linecap="round"/>` +
        `<rect x="44" y="12" width="12" height="16" rx="3" fill="#FFE27A" ${st(3.4)}/>` + spark(86, 88, 6, "#FFB0CD"),
      "すこし": `<path d="M30 30 H70 L64 88 Q63 92 58 92 H42 Q37 92 36 88 Z" fill="#F3FAFF" ${st()}/><path d="M35.2 78 H64.8 L64 88 Q63 92 58 92 H42 Q37 92 36 88 Z" fill="#FFB347"/><path d="M30 30 H70 L64 88 Q63 92 58 92 H42 Q37 92 36 88 Z" fill="none" ${st()}/>` +
        face(50, 58, 0.6) + `<path d="M76 30 q10 0 10 10 M80 22 q14 2 14 16" fill="none" stroke="#C9B6C0" stroke-width="3" stroke-linecap="round"/>` +
        `<path d="M14 54 h8 M18 50 v8" stroke="#FF9EC0" stroke-width="3" stroke-linecap="round"/>` + `<path d="M78 74 L88 74 M78 80 L84 80" stroke="#FFB347" stroke-width="3" stroke-linecap="round"/>`
    });
    // ---- катакана: вещи ----
    Object.assign(I, {
      "ラジオ": bar("M70 30 L84 8", "#C9B6C0", 2) + `<circle cx="84" cy="8" r="3.4" fill="#FF7FA8" ${st(2.4)}/><rect x="10" y="30" width="80" height="56" rx="10" fill="#FFB0CD" ${st()}/><circle cx="34" cy="58" r="16" fill="#fff" ${st(4)}/>` +
        `<g fill="${O}">${[[-6, -6], [0, -6], [6, -6], [-6, 0], [0, 0], [6, 0], [-6, 6], [0, 6], [6, 6]].map(([x, y]) => `<circle cx="${34 + x}" cy="${58 + y}" r="1.8"/>`).join("")}</g>` +
        `<rect x="56" y="42" width="26" height="12" rx="3" fill="#FFF1C4" ${st(3)}/><path d="M62 42 V54 M70 42 V48" stroke="#FF5C6C" stroke-width="2.4"/><circle cx="62" cy="70" r="5" fill="#fff" ${st(3)}/><circle cx="76" cy="70" r="5" fill="#fff" ${st(3)}/>` +
        `<path d="M92 50 q6 8 0 16" fill="none" stroke="#9A7BFF" stroke-width="3" stroke-linecap="round"/>`,
      "ズボン": `<path d="M26 14 H74 L82 88 H58 L50 40 L42 88 H18 Z" fill="#C3B4A6" ${st()}/><path d="M26 14 H74 V24 H26 Z" fill="#A8977F" ${st(4)}/><path d="M50 24 V40" ${st(3)}/><circle cx="50" cy="19" r="2.6" fill="${O}"/><path d="M32 24 V34 M68 24 V34" ${st(2.4)}/>`,
      "ピアノ": `<rect x="12" y="20" width="76" height="48" rx="6" fill="#4A3A48" ${st()}/><rect x="20" y="28" width="60" height="16" rx="3" fill="#fff" opacity=".2"/><path d="M40 36 q4 -10 8 0 q2 6 6 -2" fill="none" stroke="#FFE27A" stroke-width="2.6" stroke-linecap="round"/><circle cx="40" cy="36" r="2.6" fill="#FFE27A"/>` +
        `<rect x="8" y="62" width="84" height="18" rx="3" fill="#fff" ${st()}/>` + [20, 30, 40, 50, 60, 70, 80].map((x) => `<path d="M${x} 62 V80" stroke="${O}" stroke-width="2"/>`).join("") +
        [16, 26, 46, 56, 66, 76].map((x) => `<rect x="${x + 1}" y="62" width="6" height="10" rx="1" fill="${O}"/>`).join("") + `<path d="M16 80 V90 M84 80 V90" ${st(4)}/>`,
      "パンダ": `<circle cx="24" cy="32" r="12" fill="#3E3A4A" ${st()}/><circle cx="76" cy="32" r="12" fill="#3E3A4A" ${st()}/><circle cx="50" cy="58" r="32" fill="#fff" ${st()}/>` +
        `<ellipse cx="37" cy="54" rx="9" ry="11" fill="#3E3A4A" transform="rotate(-25 37 54)"/><ellipse cx="63" cy="54" rx="9" ry="11" fill="#3E3A4A" transform="rotate(25 63 54)"/><circle cx="38" cy="53" r="3" fill="#fff"/><circle cx="62" cy="53" r="3" fill="#fff"/>` +
        `<ellipse cx="50" cy="66" rx="5" ry="3.4" fill="${O}"/>` + wm(50, 70, 0.8) + `<ellipse cx="30" cy="70" rx="5" ry="3" fill="#FFA3BA" opacity=".85"/><ellipse cx="70" cy="70" rx="5" ry="3" fill="#FFA3BA" opacity=".85"/>`,
      "ボクシング": `<path d="M30 30 Q30 12 52 12 Q76 12 78 34 Q80 52 68 62 L64 66 H32 Q22 56 24 44 Q24 34 30 30 Z" fill="#FF5C6C" ${st()}/><path d="M30 44 Q20 42 20 52 Q22 62 34 60" fill="#FF5C6C" ${st()}/>` +
        `<path d="M36 26 Q52 20 66 28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><rect x="30" y="64" width="38" height="22" rx="4" fill="#fff" ${st()}/><path d="M30 74 H68" stroke="#FF5C6C" stroke-width="4"/>` + spark(86, 74, 7) + spark(12, 20, 5, "#FFB0CD"),
      "ブラウス": `<path d="M36 12 L50 22 L64 12 L88 24 L82 46 L72 42 V88 H28 V42 L18 46 L12 24 Z" fill="#FFF6FA" ${st()}/><path d="M36 12 L50 30 L64 12 L58 10 L50 22 L42 10 Z" fill="#FFB0CD" ${st(3.4)}/>` +
        `<path d="M50 30 V86" stroke="#E4D6DD" stroke-width="3"/>` + [40, 54, 68].map((y) => `<circle cx="50" cy="${y}" r="3" fill="#FFB0CD" ${st(2)}/>`).join("") + `<path d="M28 42 L18 46 M72 42 L82 46" ${st(3)}/>`,
      "ゴリラ": `<circle cx="18" cy="52" r="9" fill="#5E5662" ${st()}/><circle cx="82" cy="52" r="9" fill="#5E5662" ${st()}/><path d="M50 14 Q80 14 80 50 Q80 86 50 86 Q20 86 20 50 Q20 14 50 14 Z" fill="#5E5662" ${st()}/>` +
        `<path d="M30 44 Q32 34 50 36 Q68 34 70 44 Q74 60 66 72 Q58 82 50 82 Q42 82 34 72 Q26 60 30 44 Z" fill="#C9AFA4" ${st(3.4)}/><path d="M32 44 Q50 36 68 44" fill="none" ${st(3.4)}/>` +
        `<circle cx="41" cy="48" r="2.8" fill="${O}"/><circle cx="59" cy="48" r="2.8" fill="${O}"/><ellipse cx="45" cy="60" rx="2.4" ry="1.8" fill="${O}"/><ellipse cx="55" cy="60" rx="2.4" ry="1.8" fill="${O}"/><path d="M42 70 q8 6 16 0" fill="none" ${st(2.6)}/>`,
      "ハイビスカス": (() => { let s = ""; for (let i = 0; i < 5; i++) s += `<ellipse cx="50" cy="28" rx="15" ry="20" fill="#FF5C7A" ${st()} transform="rotate(${i * 72} 50 52)"/>`; return s; })() +
        `<circle cx="50" cy="52" r="9" fill="#C8204A" ${st(3)}/>` + bar("M50 52 L76 22", "#FFD84D", 2) + `<circle cx="77" cy="21" r="3" fill="#FFD84D" ${st(2)}/><circle cx="72" cy="18" r="2.4" fill="#FFD84D" ${st(2)}/><circle cx="80" cy="26" r="2.4" fill="#FFD84D" ${st(2)}/>`,
      "アスパラガス": [[32, "-8"], [44, "-3"], [56, "3"], [68, "8"]].map(([x, r]) => `<g transform="rotate(${r} ${x} 90)"><path d="M${x - 5} 90 V26 Q${x} 10 ${x + 5} 26 V90 Z" fill="#8FCB78" ${st(4)}/><path d="M${x - 5} 34 l5 -4 l5 4 M${x - 5} 50 l5 -4 l5 4" fill="none" ${st(2.4)}/><path d="M${x - 4} 24 Q${x} 12 ${x + 4} 24 Z" fill="#B48ED8"/></g>`).join("") +
        `<path d="M24 62 Q50 70 76 62 V72 Q50 80 24 72 Z" fill="#FF9EC0" ${st(3.4)}/>`,
      "ペン": `<g transform="rotate(40 50 50)"><rect x="40" y="6" width="20" height="66" rx="5" fill="#AED8FF" ${st()}/><rect x="40" y="6" width="20" height="14" rx="5" fill="#4A6FC8" ${st(4)}/><path d="M60 14 H64 V40" fill="none" ${st(3.4)}/>` +
        `<path d="M40 72 H60 L50 94 Z" fill="#fff" ${st()}/><path d="M47 87 L50 94 L53 87 Z" fill="${O}"/></g>` + `<path d="M10 86 q8 -8 14 0 t14 0" fill="none" stroke="#4A6FC8" stroke-width="3" stroke-linecap="round"/>`,
      "ジーンズ": `<path d="M26 14 H74 L82 88 H58 L50 40 L42 88 H18 Z" fill="#6E95D8" ${st()}/><path d="M26 14 H74 V24 H26 Z" fill="#5679BE" ${st(4)}/><path d="M50 24 V40" ${st(3)}/><circle cx="50" cy="19" r="2.6" fill="#FFD84D" ${st(1.6)}/>` +
        `<path d="M30 28 Q36 36 44 28 M56 28 Q64 36 70 28" fill="none" stroke="#FFD27A" stroke-width="2.4" stroke-dasharray="3 3"/><path d="M24 80 H40 M60 80 H76" stroke="#FFD27A" stroke-width="2.4" stroke-dasharray="3 3"/>`,
      "マッチ": `<rect x="10" y="50" width="56" height="36" rx="4" fill="#FF9E6B" ${st()}/><rect x="18" y="58" width="40" height="20" rx="3" fill="#fff" ${st(3)}/><path d="M28 72 l6 -10 l6 10 l6 -10 l6 10" fill="none" stroke="#FF5C6C" stroke-width="2.6"/>` +
        bar("M72 86 L80 40", "#E8C99A", 3) + `<ellipse cx="80.5" cy="37" rx="4.4" ry="5.4" fill="#C8204A" ${st(3)}/><path d="M81 30 Q70 20 78 6 Q84 16 90 14 Q96 26 81 30 Z" fill="#FFB347" ${st(3)}/><path d="M81 26 Q78 18 82 14 Q86 22 81 26 Z" fill="#FFE27A"/>` +
        bar("M26 50 L34 22", "#E8C99A", 3) + `<ellipse cx="34.5" cy="19" rx="4.4" ry="5.4" fill="#C8204A" ${st(3)}/>`,
      "ヨット": `<path d="M52 10 V70" ${st()}/><path d="M48 14 L48 64 L16 64 Z" fill="#fff" ${st()}/><path d="M56 18 L82 62 H56 Z" fill="#FFB0CD" ${st()}/><path d="M52 10 l12 4 l-12 4 Z" fill="#FF5C6C" ${st(2.6)}/>` +
        `<path d="M14 70 H88 L78 84 H24 Z" fill="#E8B07A" ${st()}/><path d="M6 90 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#6EB6E8" stroke-width="4" stroke-linecap="round"/>`,
      "ベッド": `<rect x="8" y="30" width="12" height="58" rx="4" fill="#E8B07A" ${st()}/><rect x="80" y="48" width="12" height="40" rx="4" fill="#E8B07A" ${st()}/><rect x="14" y="56" width="72" height="18" rx="4" fill="#fff" ${st()}/>` +
        `<rect x="22" y="44" width="22" height="14" rx="6" fill="#fff" ${st(4)}/><path d="M40 56 Q40 46 52 46 H84 V62 H40 Z" fill="#AED8FF" ${st()}/><path d="M50 52 h4 M60 54 h4 M70 51 h4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` + sleepy(33, 50, 0.4) + `<text x="26" y="24" font-size="14" font-family="system-ui,sans-serif" font-weight="900" fill="#9A7BFF">z</text><text x="34" y="16" font-size="10" font-family="system-ui,sans-serif" font-weight="900" fill="#9A7BFF">z</text>`,
      "キッチン": `<rect x="10" y="50" width="80" height="40" rx="4" fill="#fff" ${st()}/><path d="M10 62 H90" ${st(3)}/><rect x="18" y="68" width="28" height="16" rx="3" fill="#EDE6FF" ${st(3)}/><rect x="54" y="68" width="28" height="16" rx="3" fill="#EDE6FF" ${st(3)}/>` +
        `<circle cx="30" cy="56" r="2.6" fill="${O}"/><circle cx="70" cy="56" r="2.6" fill="${O}"/><path d="M28 50 V36 Q28 30 34 30 H62 Q68 30 68 36 V50 Z" fill="#FF9EC0" ${st()}/><path d="M22 36 H28 M68 36 H74" ${st(4)}/><path d="M42 30 V26 H54 V30" fill="none" ${st(3)}/>` +
        face(48, 40, 0.5) + `<path d="M40 20 q-4 -6 0 -12 M52 20 q-4 -6 0 -12" fill="none" stroke="#C9B6C0" stroke-width="3" stroke-linecap="round"/>`,
      "ロボット": bar("M50 14 V24", "#C9B6C0", 2) + `<circle cx="50" cy="11" r="4" fill="#FF7FA8" ${st(2.6)}/><rect x="24" y="24" width="52" height="38" rx="10" fill="#C8D4E8" ${st()}/><rect x="16" y="36" width="8" height="14" rx="3" fill="#AED8FF" ${st(3)}/><rect x="76" y="36" width="8" height="14" rx="3" fill="#AED8FF" ${st(3)}/>` +
        `<circle cx="40" cy="40" r="6" fill="#fff" ${st(3)}/><circle cx="60" cy="40" r="6" fill="#fff" ${st(3)}/><circle cx="40" cy="40" r="2.4" fill="${O}"/><circle cx="60" cy="40" r="2.4" fill="${O}"/><rect x="40" y="51" width="20" height="5" rx="2" fill="#fff" ${st(2.4)}/>` +
        `<rect x="30" y="64" width="40" height="26" rx="6" fill="#C8D4E8" ${st()}/><circle cx="44" cy="77" r="4" fill="#FFE27A" ${st(2.4)}/><circle cx="57" cy="77" r="4" fill="#FF9EC0" ${st(2.4)}/>`,
      "クレジット": `<rect x="8" y="22" width="84" height="56" rx="8" fill="#9A8BEA" ${st()}/><path d="M8 34 H92" stroke="${O}" stroke-width="8"/><rect x="18" y="44" width="16" height="12" rx="2" fill="#FFE27A" ${st(2.6)}/><path d="M26 44 V56 M18 50 H34" stroke="${O}" stroke-width="1.6"/>` +
        `<path d="M18 66 H36 M42 66 H54 M60 66 H72" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><circle cx="72" cy="50" r="7" fill="#FF7F9C" opacity=".9"/><circle cx="80" cy="50" r="7" fill="#FFB347" opacity=".9"/>` + shine(80, 28, -10, 0.7),
      "ネックレス": `<path d="M16 16 Q14 62 50 72 Q86 62 84 16" fill="none" stroke="#C9B6C0" stroke-width="2.4"/>` +
        (() => { let s = ""; for (let i = 0; i <= 12; i++) { const t = i / 12, x = (1 - t) * (1 - t) * 16 + 2 * (1 - t) * t * 50 + t * t * 84, y0 = (1 - t) * (1 - t) * 16 + 2 * (1 - t) * t * 104 + t * t * 16; s += `<circle cx="${x.toFixed(1)}" cy="${(y0 * 0.95 - 1).toFixed(1)}" r="4.6" fill="#fff" ${st(2.6)}/>`; } return s; })() +
        `<path d="M50 70 L62 82 L50 96 L38 82 Z" fill="#FF9EC0" ${st(3.4)}/>` + shine(46, 80, -40, 0.6),
      "パイナップル": `<path d="M50 34 L40 8 L48 20 L50 4 L52 20 L60 8 Z" fill="#8FCB78" ${st(3.4)}/><path d="M50 34 L30 16 L42 30 Z M50 34 L70 16 L58 30 Z" fill="#8FCB78" ${st(3.4)}/><ellipse cx="50" cy="62" rx="26" ry="30" fill="#FFD25A" ${st()}/>` +
        `<path d="M30 46 L66 84 M38 38 L74 74 M26 62 L54 90 M70 46 L34 84 M62 38 L26 74 M74 62 L46 90" fill="none" stroke="#E0A23A" stroke-width="2.4"/>` + face(50, 60, 0.7),
      "ホットドッグ": `<path d="M10 54 Q8 74 30 78 H70 Q92 74 90 54 Z" fill="#F6C46A" ${st()}/><path d="M12 50 Q14 38 30 40 H70 Q86 38 88 50 Q90 60 76 60 H24 Q10 60 12 50 Z" fill="#E8634A" ${st()}/>` +
        `<path d="M22 50 q6 -6 12 0 t12 0 t12 0 t12 0 t8 0" fill="none" stroke="#FFD84D" stroke-width="4" stroke-linecap="round"/><path d="M14 58 Q12 66 30 66 H70 Q88 66 86 58" fill="#F6C46A" ${st()}/>` + face(50, 74, 0.55),
      "プラスチック": `<rect x="42" y="8" width="16" height="10" rx="3" fill="#FF7FA8" ${st(4)}/><path d="M44 18 H56 V24 Q70 30 70 46 V84 Q70 92 62 92 H38 Q30 92 30 84 V46 Q30 30 44 24 Z" fill="#DDF1FF" fill-opacity=".9" ${st()}/>` +
        `<rect x="30" y="50" width="40" height="18" fill="#AED8FF" ${st(3)}/><path d="M42 59 l4 -5 l4 5 m-8 0 h8" fill="none" stroke="#fff" stroke-width="2.4"/>` + shine(40, 36, -60, 0.8) +
        `<path d="M76 56 H92 L88 90 H80 Z" fill="#FFE1EC" fill-opacity=".9" ${st(3.4)}/><path d="M86 56 L90 40" ${st(3)}/>`,
      "ノート": `<rect x="22" y="10" width="62" height="80" rx="6" fill="#B9E6A8" ${st()}/><rect x="36" y="22" width="38" height="18" rx="3" fill="#fff" ${st(3)}/><path d="M42 31 H68" stroke="#C9B6C0" stroke-width="3" stroke-linecap="round"/>` +
        [20, 32, 44, 56, 68, 80].map((y) => `<path d="M16 ${y} H28" stroke="${O}" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="${y}" r="2.6" fill="#fff" ${st(2)}/>`).join("") + face(56, 62, 0.6),
      "メニュー": `<path d="M18 12 H74 Q80 12 80 18 V88 H24 Q18 88 18 82 Z" fill="#FFF5E4" ${st()}/><rect x="26" y="18" width="46" height="16" rx="3" fill="#FF9EC0" ${st(3)}/><text x="49" y="31" font-size="11" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#fff">MENU</text>` +
        [44, 56, 68, 80].map((y) => `<circle cx="30" cy="${y}" r="2.6" fill="#FFB347"/><path d="M36 ${y} H58" stroke="#C9B6C0" stroke-width="3" stroke-linecap="round"/><path d="M64 ${y} H70" stroke="#FF7FA8" stroke-width="3" stroke-linecap="round"/>`).join("") +
        bar("M88 30 V90", "#C9B6C0", 3) + `<path d="M84 14 V28 Q84 32 88 32 Q92 32 92 28 V14 M88 14 V26" fill="none" ${st(3)}/>`
    });
    // ---- вывески на разных языках (упражнение «えらびましょう») ----
    const TX = (x, y, s, t, c = O, w = 900) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" font-family="system-ui,-apple-system,'PingFang SC','Apple SD Gothic Neo',sans-serif" font-weight="${w}" fill="${c}">${t}</text>`;
    Object.assign(I, {
      "s:cn": `<rect x="6" y="14" width="88" height="72" rx="10" fill="#fff" ${st()}/>` + TX(50, 38, 15, "优先座位", "#3E3A4A") +
        `<rect x="18" y="48" width="64" height="30" rx="4" fill="#FFE1EC" ${st(3)}/>` + [32, 50, 68].map((x) => `<circle cx="${x}" cy="56" r="3.4" fill="${O}"/><path d="M${x} 60 V68 H${x + 6} V74 M${x - 5} 66 V72 H${x + 2}" fill="none" ${st(2.6)}/>`).join(""),
      "s:kr": `<rect x="6" y="14" width="88" height="72" rx="8" fill="#3E3A4A" ${st()}/>` + TX(32, 40, 13, "10:20", "#FFD27A") + TX(70, 40, 14, "서울", "#fff") + TX(32, 64, 13, "10:30", "#FFD27A") + TX(70, 64, 14, "부산", "#fff") +
        `<path d="M14 49 H86" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`,
      "s:fr": `<rect x="6" y="8" width="88" height="84" rx="12" fill="#E8D7C6"/>` + [24, 40, 56, 72].map((y) => `<path d="M6 ${y} H94" stroke="#D2BCA8" stroke-width="2"/>`).join("") + bar("M50 20 V92", "#8B8094", 3) +
        `<path d="M14 24 H80 L88 32 L80 40 H14 Z" fill="#3E4A6E" ${st(3.4)}/>` + TX(48, 36, 11, "Rue de Paris", "#fff", 800) + `<path d="M20 50 H86 V66 H20 L12 58 Z" fill="#3E4A6E" ${st(3.4)}/>` + TX(54, 62, 11, "← Sortie", "#fff", 800) + `<rect x="6" y="8" width="88" height="84" rx="12" fill="none" ${st()}/>`,
      "s:de": `<rect x="18" y="8" width="64" height="84" rx="6" fill="#fff" ${st()}/><circle cx="50" cy="36" r="20" fill="#fff" stroke="#FF5C6C" stroke-width="6"/>` +
        `<g fill="#3E3A4A"><ellipse cx="47" cy="38" rx="10" ry="5.5"/><circle cx="58.5" cy="31.5" r="5"/><path d="M60 28 L66 31 L61 34 Z"/><path d="M55 27 L54 35 L51 30 Z"/><rect x="39" y="40" width="3" height="9" rx="1.5"/><rect x="44" y="41" width="3" height="8" rx="1.5"/><rect x="50" y="41" width="3" height="8" rx="1.5"/><rect x="54" y="40" width="3" height="9" rx="1.5"/><path d="M38 36 Q32 32 33 26" fill="none" stroke="#3E3A4A" stroke-width="2.6" stroke-linecap="round"/></g><path d="M36 22 L64 50" stroke="#FF5C6C" stroke-width="6"/>` + TX(50, 70, 11, "Für Hunde", "#3E3A4A") + TX(50, 84, 11, "verboten!", "#3E3A4A"),
      "s:en": `<rect x="8" y="24" width="84" height="52" rx="8" fill="#3FA86B" ${st()}/>` + TX(50, 60, 24, "EXIT", "#fff"),
      "s:es": `<rect x="8" y="16" width="84" height="68" rx="10" fill="#FFF5E4" ${st()}/><rect x="8" y="16" width="84" height="20" rx="10" fill="#FF9E6B" ${st(4)}/>` + TX(50, 31, 12, "CAFÉ", "#fff") + TX(50, 56, 14, "¡Hola!", "#E8454F") + TX(50, 74, 11, "Menú del día", "#3E3A4A", 800),
      "s:ru": `<rect x="8" y="24" width="84" height="52" rx="8" fill="#4A7FD8" ${st()}/>` + TX(50, 58, 18, "ВЫХОД", "#fff") + `<path d="M8 66 H92" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>`
    });
    // ---- герои «どうぞ よろしく» и чтения Genki (ключ "p:id") ----
    const bald = (cx, cy, r, o) => person(cx, cy, r, Object.assign({ hair: "#FFE6D4" }, o)) + `<path d="M${cx - r * 1.02} ${cy - r * 0.1} Q${cx - r * 1.1} ${cy - r * 0.5} ${cx - r * 0.8} ${cy - r * 0.6} M${cx + r * 1.02} ${cy - r * 0.1} Q${cx + r * 1.1} ${cy - r * 0.5} ${cx + r * 0.8} ${cy - r * 0.6}" fill="none" stroke="#C9BFC6" stroke-width="${r / 5}" stroke-linecap="round"/>`;
    const bob = (cx, cy, r, c) => `<path d="M${cx - r * 1.15} ${cy + r * 0.7} Q${cx - r * 1.3} ${cy - r * 1.2} ${cx} ${cy - r * 1.18} Q${cx + r * 1.3} ${cy - r * 1.2} ${cx + r * 1.15} ${cy + r * 0.7} Z" fill="${c}" ${st(4)}/>`;
    const bangs = (cx, cy, r, c) => `<path d="M${cx - r * 1.02} ${cy} Q${cx - r} ${cy - r * 1.12} ${cx} ${cy - r * 1.12} Q${cx + r} ${cy - r * 1.12} ${cx + r * 1.02} ${cy} L${cx + r * 0.9} ${cy - r * 0.32} H${cx - r * 0.9} Z" fill="${c}" ${st(4)}/>`;
    const wavy = (cx, cy, r, c) => `<path d="M${cx - r * 1.05} ${cy - r * 0.2} Q${cx - r * 1.6} ${cy + r * 0.6} ${cx - r * 1.2} ${cy + r * 1.1} Q${cx - r * 1.5} ${cy + r * 1.5} ${cx - r * 0.9} ${cy + r * 1.8} H${cx + r * 0.9} Q${cx + r * 1.5} ${cy + r * 1.5} ${cx + r * 1.2} ${cy + r * 1.1} Q${cx + r * 1.6} ${cy + r * 0.6} ${cx + r * 1.05} ${cy - r * 0.2} Z" fill="${c}" ${st()}/>`;
    const spiky = (cx, cy, r, c) => `<path d="M${cx - r * 0.9} ${cy - r * 0.7} l${r * 0.1} ${-r * 0.5} l${r * 0.3} ${r * 0.3} l${r * 0.2} ${-r * 0.5} l${r * 0.3} ${r * 0.4} l${r * 0.3} ${-r * 0.5} l${r * 0.25} ${r * 0.45} l${r * 0.3} ${-r * 0.4} l${r * 0.05} ${r * 0.6}" fill="${c}" ${st(3)}/>`;
    const KIM = { hair: "#2E2630", shirt: "#B48ED8", collar: "#fff" }, KARA = { hair: "#5E3B2A", long: true, shirt: "#C9B6C0" }, YAN = { shirt: "#fff", collar: "#E4D6DD" },
      TANAKA = { hair: "#2E2630", shirt: "#3E4A6E", collar: "#fff", tie: "#FF7FA8" }, NODA = { hair: "#C9C2CC", shirt: "#fff", collar: "#AED8FF" };
    const kim = (cx, cy, r) => bob(cx, cy, r, KIM.hair) + person(cx, cy, r, KIM);
    const kara = (cx, cy, r) => wavy(cx, cy, r, KARA.hair) + person(cx, cy, r, KARA);
    const yan = (cx, cy, r) => bald(cx, cy, r, YAN);
    const tanaka = (cx, cy, r) => person(cx, cy, r, TANAKA);
    const noda = (cx, cy, r) => person(cx, cy, r, NODA) + glasses(cx, cy, r);
    Object.assign(I, {
      "p:kim": portrait("#F1E6FF", kim(50, 42, 24)),
      "p:kara": portrait("#FFE8EC", kara(50, 42, 24)),
      "p:yan": portrait("#FFF3D6", yan(50, 42, 24)),
      "p:tanaka": portrait("#E3F0FF", tanaka(50, 42, 24)),
      "p:noda": portrait("#E8F6E2", noda(50, 42, 24)),
      "p:mai": portrait("#FFE8D6", person(50, 42, 24, { long: true, hair: "#3E2A2A", shirt: "#5E6FA8", collar: "#fff" })),
      "p:ryo": portrait("#E3F0FF", spiky(50, 42, 24, "#2E2630") + person(50, 42, 24, { hair: "#2E2630", shirt: "#FFE27A" })),
      "p:yuto": portrait("#EDE6FF", person(50, 42, 24, { hair: "#2E2630", shirt: "#8FC9A8", collar: "#fff" }) + glasses(50, 42, 24)),
      "p:hiromi": portrait("#FFE1EC", person(50, 42, 24, { long: true, hair: "#2E2630", shirt: "#fff" }) + bangs(50, 42, 24, "#2E2630") + ribbon(50 + 24 * 0.85, 42 - 24 * 0.7, "#FF7FA8", 0.9)),
      "p:makoto": portrait("#E8F6E2", person(50, 42, 24, { hair: "#5E3B2A", shirt: "#E8B07A", collar: "#fff" })),
      "p:aoi": portrait("#FFF3D6", person(50, 42, 24, { long: true, hair: "#4A3530", shirt: "#AED8FF", collar: "#fff" })),
      "マレーシアじん": bald(42, 40, 21, YAN) + bar("M76 88 V34", "#E8B07A", 3) + flag("my", 77, 32, 0.3, 9) + `<ellipse cx="76" cy="72" rx="6" ry="6.5" fill="${SK}" ${st(3.4)}/>`
    });
    // ---- фразы урока: どうぞ よろしく, おくには？, おしごとは？ ----
    const heart = (x, y, k = 1, c = "#FF7FA8") => `<path d="M${x} ${y + 6 * k} C${x - 12 * k} ${y - 2 * k} ${x - 8 * k} ${y - 12 * k} ${x} ${y - 6 * k} C${x + 8 * k} ${y - 12 * k} ${x + 12 * k} ${y - 2 * k} ${x} ${y + 6 * k} Z" fill="${c}" ${st(2.6)}/>`;
    const fr = (bg, inner) => `<rect x="6" y="8" width="88" height="84" rx="16" fill="${bg}"/>` + inner + `<rect x="6" y="8" width="88" height="84" rx="16" fill="none" ${st()}/>`;
    const think = (x, y, inner, c = "#fff") => `<circle cx="${x - 22}" cy="${y + 26}" r="2.6" fill="${c}" ${st(2)}/><circle cx="${x - 16}" cy="${y + 19}" r="3.6" fill="${c}" ${st(2.4)}/><circle cx="${x}" cy="${y}" r="15" fill="${c}" ${st(3.4)}/>` + inner;
    Object.assign(I, {
      "どうぞ よろしく": fr("#FFE8F0", kim(28, 42, 14) + kara(72, 42, 14) + bar("M30 80 Q40 70 50 70", SK, 7) + bar("M70 80 Q60 70 50 70", SK, 7) + `<circle cx="50" cy="70" r="6" fill="${SK}" ${st(3)}/>` +
        spark(50, 24, 7) + spark(16, 18, 4, "#FFB0CD") + spark(84, 18, 4, "#9A7BFF") + heart(50, 50, 0.5)),
      "おくには？": fr("#EAF4FF", person(34, 54, 16, NODA) + glasses(34, 54, 16) + think(70, 30, `<circle cx="70" cy="30" r="10" fill="#AED8FF" ${st(2.4)}/><path d="M64 26 q4 -4 7 0 q3 4 -1 7 M73 22 q4 2 3 6" fill="none" stroke="#5FAE58" stroke-width="2.6" stroke-linecap="round"/>`) +
        `<text x="86" y="62" font-size="18" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#FF7FA8">?</text>`),
      "おしごとは？": fr("#F1ECFF", kim(34, 54, 16) + think(70, 30, `<rect x="61" y="26" width="18" height="12" rx="2" fill="#C98E5A" ${st(2.2)}/><path d="M66 26 V23 H74 V26" fill="none" ${st(2)}/>`) +
        `<text x="86" y="62" font-size="18" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#FF7FA8">?</text>`)
    });
    // ---- урок «かぞくは 3にんです»: семья, люди, счёт людей, города Японии, страны ----
    // фигуры членов семьи (cx, cy, r) — для картинок к словам и «фотографий» в уроке (ключ "fm:id")
    const bun = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy - r * 1.02}" r="${r * 0.42}" fill="${c}" ${st(4)}/>`;
    const pigtails = (cx, cy, r, c) => [-1, 1].map((s) => `<path d="M${cx + s * r * 0.8} ${cy - r * 0.5} Q${cx + s * r * 1.75} ${cy - r * 0.3} ${cx + s * r * 1.45} ${cy + r * 0.85} Q${cx + s * r * 1.2} ${cy + r * 0.2} ${cx + s * r * 0.92} ${cy + r * 0.05} Z" fill="${c}" ${st(3.4)}/>`).join("");
    const mustache = (cx, cy, r) => { const k = r / 30, y = cy + r * 0.2 + 2.6 * k; return `<path d="M${cx - 9 * k} ${y + 2 * k} Q${cx - 4.5 * k} ${y - 2.5 * k} ${cx} ${y + 0.5 * k} Q${cx + 4.5 * k} ${y - 2.5 * k} ${cx + 9 * k} ${y + 2 * k}" fill="#8A8290" ${st(2 * k)}/>`; };
    const FIG = {
      father: (cx, cy, r) => person(cx, cy, r, { hair: "#A8A0B0", shirt: "#3E4A6E", collar: "#fff", tie: "#FF7FA8" }) + mustache(cx, cy, r),
      mother: (cx, cy, r) => bun(cx, cy, r, "#5E3B2A") + person(cx, cy, r, { hair: "#5E3B2A", shirt: "#9FD49A", collar: "#fff" }),
      obro: (cx, cy, r) => person(cx, cy, r, { hair: "#3E2A2A", shirt: "#5E6478", collar: "#fff", tie: "#AED8FF" }),
      osis: (cx, cy, r) => person(cx, cy, r, { long: true, hair: "#6E4632", shirt: "#5FC2B0" }),
      ybro: (cx, cy, r) => spiky(cx, cy, r, "#2E2630") + person(cx, cy, r, { hair: "#2E2630", shirt: "#AED8FF" }),
      ysis: (cx, cy, r) => pigtails(cx, cy, r, "#3E2A2A") + person(cx, cy, r, { hair: "#3E2A2A", shirt: "#FFB347" }),
      hus: (cx, cy, r) => person(cx, cy, r, { hair: "#2E2630", shirt: "#FFE27A", collar: "#fff" }) + glasses(cx, cy, r),
      wife: (cx, cy, r) => bob(cx, cy, r, "#7A4E36") + person(cx, cy, r, { hair: "#7A4E36", shirt: "#FFB0CD" }),
      kid: (cx, cy, r) => person(cx, cy + r * 0.28, r * 0.78, { hair: "#2E2630", shirt: "#8FC9A8" }),
      kid2: (cx, cy, r) => person(cx, cy + r * 0.28, r * 0.78, { long: true, hair: "#4A3530", shirt: "#FFD2E2" }) + ribbon(cx + r * 0.62, cy - r * 0.32, "#FF7FA8", r / 30),
      meF: (cx, cy, r) => person(cx, cy, r, { long: true, hair: "#8A5A3C", shirt: "#FF7F9C" }),
      meM: (cx, cy, r) => person(cx, cy, r, { hair: "#4A3530", shirt: "#fff", collar: "#AED8FF" }),
      suzuki: (cx, cy, r) => person(cx, cy, r, { long: true, hair: "#2E2630", shirt: "#E8606E" }) + bangs(cx, cy, r, "#2E2630")
    };
    const FIG_BG = { father: "#E3F0FF", mother: "#E8F6E2", obro: "#EDE6FF", osis: "#E0F5F1", ybro: "#E3F0FF", ysis: "#FFF3D6", hus: "#FFF3D6", wife: "#FFE1EC", kid: "#E8F6E2", kid2: "#FFE8F0", meF: "#FFE8F0", meM: "#E3F0FF", suzuki: "#FFE8EC" };
    const figPic = (id) => portrait(FIG_BG[id], FIG[id](50, 42, 24));
    Object.keys(FIG).forEach((id) => { I["fm:" + id] = figPic(id); });
    I["p:suzuki"] = figPic("suzuki");
    // о своей семье — домик в уголке, о чужой (вежливо) — цветок
    const houseB = `<circle cx="80" cy="80" r="15" fill="#fff" ${st(3.4)}/><path d="M71 80 L80 71 L89 80 V89 H71 Z" fill="#FFB0CD" ${st(2.6)}/><rect x="77.5" y="82" width="5" height="7" fill="#fff" ${st(2)}/>`;
    const politeB = `<circle cx="80" cy="80" r="15" fill="#FFF1C4" ${st(3.4)}/>` + flower(80, 80, 4.6, "#FF9EC0", 2.2);
    const FAM_WORDS = [["father", "ちち", "おとうさん"], ["mother", "はは", "おかあさん"], ["obro", "あに", "おにいさん"], ["osis", "あね", "おねえさん"], ["ybro", "おとうと", "おとうとさん"],
      ["ysis", "いもうと", "いもうとさん"], ["hus", "おっと", "ごしゅじん"], ["wife", "つま", "おくさん"], ["kid", "こども", "おこさん"]];
    FAM_WORDS.forEach(([id, my, your]) => { I[my] = figPic(id) + houseB; I[your] = figPic(id) + politeB; });
    // люди
    Object.assign(I, {
      "わたしたち": fr("#FFF1F6", FIG.wife(24, 46, 12) + FIG.hus(76, 46, 12) + FIG.meF(50, 40, 15) + heart(50, 16, 0.55) + spark(16, 22, 4) + spark(84, 22, 4, "#9A7BFF") +
        `<path d="M14 82 Q50 92 86 82" fill="none" stroke="#FF9EC0" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 6"/>`),
      "おとこのひと": fr("#E3F0FF", person(50, 40, 22, { hair: "#3E2A2A", shirt: "#5E6FA8", collar: "#fff", tie: "#FFE27A" }) + spark(16, 22, 5)),
      "おんなのひと": fr("#FFE8F0", person(50, 40, 22, { long: true, hair: "#5E3B2A", shirt: "#FF9EC0" }) + spark(84, 22, 5, "#9A7BFF")),
      "おとこのこ": fr("#E8F6E2", spiky(50, 50, 17, "#2E2630") + person(50, 50, 17, { hair: "#2E2630", shirt: "#FFE27A" }) + spark(18, 24, 5) + spark(82, 28, 4, "#FFB0CD")),
      "おんなのこ": fr("#FFF3D6", pigtails(50, 50, 17, "#4A3530") + person(50, 50, 17, { hair: "#4A3530", shirt: "#FFB0CD" }) + ribbon(50 + 17 * 0.8, 50 - 17 * 0.8, "#FF7FA8", 0.75) + spark(18, 24, 5, "#9A7BFF"))
    });
    // счёт людей: n человечков; 0 — «сколько?»
    const CROWD = { 1: [[50, 40, 20]], 2: [[30, 42, 15], [70, 42, 15]], 3: [[22, 46, 12], [50, 38, 13], [78, 46, 12]], 4: [[30, 26, 10.5], [70, 26, 10.5], [30, 60, 10.5], [70, 60, 10.5]],
      5: [[20, 26, 9.5], [50, 26, 9.5], [80, 26, 9.5], [34, 60, 9.5], [66, 60, 9.5]], 6: [[20, 26, 9.5], [50, 26, 9.5], [80, 26, 9.5], [20, 60, 9.5], [50, 60, 9.5], [80, 60, 9.5]] };
    const CROWD_O = [{ shirt: "#FF9EC0", long: true }, { shirt: "#AED8FF", hair: "#2E2630" }, { shirt: "#FFE27A", hair: "#5E3B2A" }, { shirt: "#9FD49A", long: true, hair: "#3E2A2A" },
      { shirt: "#D8BDFF", hair: "#A8A0B0" }, { shirt: "#FFB347", long: true, hair: "#8A5A3C" }];
    const crowd = (n) => fr("#FFF8EE", CROWD[n].map(([x, y, r], i) => person(x, y, r, CROWD_O[i])).join("") +
      `<circle cx="84" cy="80" r="11" fill="#FF7FA8" ${st(3)}/><text x="84" y="86" font-size="16" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#fff">${n}</text>`);
    Object.assign(I, { "ひとり": crowd(1), "ふたり": crowd(2), "さんにん": crowd(3), "よにん": crowd(4), "ごにん": crowd(5), "ろくにん": crowd(6),
      "なんにん": fr("#F1ECFF", [[22, 46, 12], [50, 38, 13], [78, 46, 12]].map(([x, y, r]) => person(x, y, r, { hair: "#B8AEC0", shirt: "#D9CCD3" })).join("") + bubble(60, 66, 26, "?")),
      "どこ": `<path d="M10 30 L36 20 L64 30 L90 20 V80 L64 90 L36 80 L10 90 Z" fill="#E6F6EE" ${st()}/><path d="M36 20 V80 M64 30 V90" stroke="${O}" stroke-width="3" opacity=".35"/>` +
        `<path d="M18 62 Q30 52 44 60 T76 56" fill="none" stroke="#AED8FF" stroke-width="5" stroke-linecap="round"/>` +
        `<path d="M58 54 Q44 36 44 26 A14 14 0 0 1 72 26 Q72 36 58 54 Z" fill="#FF7FA8" ${st(4)}/><text x="58" y="33" font-size="16" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#fff">?</text>`
    });
    // города и места Японии
    const sea = (y = 70) => `<path d="M6 ${y} Q20 ${y - 5} 34 ${y} T62 ${y} T94 ${y} V78 Q94 92 80 92 H20 Q6 92 6 78 Z" fill="#AED8FF"/><path d="M14 ${y + 10} q6 -4 12 0 M58 ${y + 12} q6 -4 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    Object.assign(I, {
      // замок Осаки: каменное основание, белые стены, зелёные крыши
      "おおさか": fr("#EAF4FF", `<path d="M16 90 L24 66 H76 L84 90 Z" fill="#C9C2CC" ${st(4)}/><path d="M30 76 h8 M46 82 h8 M62 76 h8" stroke="${O}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>` +
        `<rect x="30" y="50" width="40" height="16" fill="#fff" ${st(4)}/><path d="M22 52 Q50 42 78 52 L72 44 H28 Z" fill="#5FAE8A" ${st(3.4)}/>` +
        `<rect x="36" y="32" width="28" height="12" fill="#fff" ${st(4)}/><path d="M28 34 Q50 24 72 34 L66 26 H34 Z" fill="#5FAE8A" ${st(3.4)}/>` +
        `<path d="M40 26 Q50 12 60 26 Z" fill="#5FAE8A" ${st(3.4)}/><path d="M42 18 l-4 -6 M58 18 l4 -6" stroke="#FFD84D" stroke-width="4" stroke-linecap="round"/>` +
        `<rect x="45" y="56" width="10" height="10" rx="2" fill="#5A3848" opacity=".2"/><rect x="46" y="36" width="8" height="7" rx="2" fill="#5A3848" opacity=".2"/>` + spark(14, 22, 5) + spark(86, 24, 4, "#FFB0CD")),
      // Хоккайдо: снежная гора и корова
      "ほっかいどう": fr("#E3F0FF", `<path d="M6 60 L32 22 L52 50 L66 34 L94 62 V78 Q94 92 80 92 H20 Q6 92 6 78 Z" fill="#B9E6A8"/><path d="M6 60 L32 22 L52 50 L66 34 L94 62" fill="none" ${st(4)}/>` +
        `<path d="M24 34 L32 22 L40 34 L36 32 L32 36 L28 32 Z" fill="#fff" ${st(2.6)}/><path d="M60 42 L66 34 L72 42 L68 40 L64 43 Z" fill="#fff" ${st(2.6)}/>` +
        `<ellipse cx="52" cy="72" rx="22" ry="13" fill="#fff" ${st(4)}/><path d="M42 64 q6 2 4 8 q-6 2 -8 -4 Z M58 70 q8 -2 8 6 q-6 4 -10 -2 Z" fill="${O}"/>` +
        `<rect x="34" y="80" width="6" height="10" rx="2" fill="#fff" ${st(3)}/><rect x="62" y="80" width="6" height="10" rx="2" fill="#fff" ${st(3)}/>` +
        `<circle cx="28" cy="64" r="10" fill="#fff" ${st(4)}/><ellipse cx="25" cy="69" rx="7" ry="5" fill="#FFC0D6" ${st(2.6)}/><circle cx="25" cy="61" r="1.8" fill="${O}"/><path d="M22 54 l-4 -4 M32 55 l4 -4" stroke="${O}" stroke-width="3" stroke-linecap="round"/>` +
        `<path d="M82 14 v10 M77 19 h10 M78.5 15.5 l7 7 M85.5 15.5 l-7 7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M14 14 v8 M10 18 h8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`),
      // Хиросима: красные ворота тории в море
      "ひろしま": fr("#FFF1E6", `<circle cx="78" cy="26" r="9" fill="#FFD84D" ${st(3)}/>` + sea(66) +
        `<path d="M14 26 Q50 18 86 26 L84 34 Q50 28 16 34 Z" fill="#FF5C6C" ${st(4)}/><rect x="20" y="40" width="60" height="7" fill="#FF5C6C" ${st(3.4)}/>` +
        `<rect x="27" y="32" width="9" height="50" fill="#FF5C6C" ${st(4)}/><rect x="64" y="32" width="9" height="50" fill="#FF5C6C" ${st(4)}/><rect x="46" y="34" width="8" height="7" fill="#FF5C6C" ${st(3)}/>`),
      // Окинава: море, солнце, пальма и гибискус
      "おきなわ": fr("#E6F7FF", `<circle cx="24" cy="26" r="10" fill="#FFD84D" ${st(3)}/><path d="M24 10 v-2 M10 26 h-2 M13 15 l-2 -2 M35 15 l2 -2" stroke="#FFB347" stroke-width="3" stroke-linecap="round"/>` + sea(64) +
        `<path d="M66 82 Q64 56 72 34" fill="none" stroke="${O}" stroke-width="11" stroke-linecap="round"/><path d="M66 82 Q64 56 72 34" fill="none" stroke="#C98E5A" stroke-width="6" stroke-linecap="round"/>` +
        `<path d="M72 34 Q60 22 46 30 Q60 28 72 34 Z M72 34 Q78 18 92 22 Q80 24 72 34 Z M72 34 Q86 34 92 46 Q82 38 72 34 Z M72 34 Q64 40 56 50 Q60 40 72 34 Z" fill="#5FAE58" ${st(3)}/>` +
        `<path d="M6 92 V84 Q20 76 40 82 Q46 86 46 92 Z" fill="#FFE8B0"/>` + flower(26, 80, 5, "#FF5C6C", 2.4)),
      // прочее
      "かわいい": fr("#FFE8F0", FIG.kid2(50, 46, 26) + heart(18, 26, 0.6) + heart(82, 24, 0.75) + heart(84, 62, 0.45, "#FFB0CD") + spark(20, 66, 5)),
      "しゃしん": `<g transform="rotate(-8 50 50)"><rect x="12" y="16" width="76" height="68" rx="4" fill="#fff" ${st()}/><rect x="20" y="24" width="60" height="44" fill="#AED8FF" ${st(3)}/>` +
        `<path d="M20 58 Q40 50 50 56 T80 54 V68 H20 Z" fill="#B9E6A8"/>` + FIG.hus(38, 46, 7.5) + FIG.wife(54, 46, 7.5) + FIG.kid(66, 52, 6) + `<rect x="20" y="24" width="60" height="44" fill="none" ${st(3)}/></g>` +
        `<rect x="40" y="6" width="20" height="10" rx="2" fill="#FFE27A" opacity=".85" transform="rotate(-8 50 11)"/>`
    });
    // фразы урока: かわいい ですね, おいくつ ですか
    const snap = (x, y, s, inner) => `<g transform="translate(${x} ${y}) rotate(6) scale(${s})"><rect x="-20" y="-18" width="40" height="38" rx="3" fill="#fff" ${st(4 / s)}/><rect x="-15" y="-13" width="30" height="24" fill="#FFE8F0"/>${inner}<rect x="-15" y="-13" width="30" height="24" fill="none" ${st(2.4 / s)}/></g>`;
    const cake = (x, y) => `<rect x="${x - 14}" y="${y}" width="28" height="14" rx="4" fill="#FFE1EC" ${st(3)}/><path d="M${x - 14} ${y + 5} q4.7 4 9.3 0 q4.7 4 9.3 0 q4.7 4 9.4 0" fill="none" stroke="#FF9EC0" stroke-width="2.6"/>` +
      [-7, 0, 7].map((d) => `<rect x="${x + d - 1.6}" y="${y - 9}" width="3.2" height="9" rx="1" fill="#AED8FF" ${st(1.8)}/><path d="M${x + d} ${y - 15} q-2.6 3.4 0 5 q2.6 -1.6 0 -5 Z" fill="#FFB347"/>`).join("");
    Object.assign(I, {
      "かわいい ですね": fr("#FFE8F0", kim(30, 48, 15) + snap(70, 46, 1.15, FIG.kid(0, -6, 9)) + heart(66, 16, 0.55) + heart(84, 24, 0.4, "#FFB0CD") + spark(14, 20, 4)),
      "おいくつ ですか": fr("#FFF3D6", FIG.kid(34, 46, 22) + bubble(58, 14, 26, "?") + cake(72, 70) + spark(16, 20, 4, "#9A7BFF"))
    });
    // страны из учебника Genki (стр. 302): флаги
    const h3 = (a, b, c) => `<rect width="70" height="50" rx="4" fill="${b}"/><path d="M4 0 H66 Q70 0 70 4 V16.7 H0 V4 Q0 0 4 0 Z" fill="${a}"/><path d="M0 33.3 H70 V46 Q70 50 66 50 H4 Q0 50 0 46 Z" fill="${c}"/>`;
    const v3 = (a, b, c) => `<rect width="70" height="50" rx="4" fill="${b}"/><path d="M4 0 H23.3 V50 H4 Q0 50 0 46 V4 Q0 0 4 0 Z" fill="${a}"/><path d="M46.7 0 H66 Q70 0 70 4 V46 Q70 50 66 50 H46.7 Z" fill="${c}"/>`;
    const maple = `<path d="M35 9 L38 16 L42 14 L41 23 L47 18 L48 22 L54 21 L51 27 L54 29 L44 35 L45 39 L36 37 V44 H34 V37 L25 39 L26 35 L16 29 L19 27 L16 21 L22 22 L23 18 L29 23 L28 14 L32 16 Z" fill="#FF5C6C"/>`;
    Object.assign(FLAG, {
      nl: h3("#FF5C6C", "#fff", "#4A6FC8"),
      eg: h3("#FF5C6C", "#fff", "#3E3A4A") + `<path d="M35 19 L39 22 L38 30 H32 L31 22 Z" fill="#E8B23C"/><circle cx="35" cy="20" r="2.6" fill="#E8B23C"/>`,
      au: `<rect width="70" height="50" rx="4" fill="#3E4A9E"/><g transform="scale(0.5)">${FLAG.uk}</g>` + pstar(17.5, 38, 6, "#fff") + pstar(52, 12, 3.2, "#fff") + pstar(60, 24, 3.2, "#fff") + pstar(52, 38, 3.4, "#fff") + pstar(44, 24, 3, "#fff"),
      se: `<rect width="70" height="50" rx="4" fill="#4A7FD8"/><rect x="20" width="10" height="50" fill="#FFD84D"/><rect y="20" width="70" height="10" fill="#FFD84D"/>`,
      in: h3("#FF9E4A", "#fff", "#3FA86B") + `<circle cx="35" cy="25" r="6" fill="none" stroke="#3E4A9E" stroke-width="1.8"/><circle cx="35" cy="25" r="1.6" fill="#3E4A9E"/>` +
        [0, 45, 90, 135].map((a) => `<path d="M35 19 V31" stroke="#3E4A9E" stroke-width="1" transform="rotate(${a} 35 25)"/>`).join(""),
      ar: h3("#7EC8F0", "#fff", "#7EC8F0") + `<circle cx="35" cy="25" r="5" fill="#FFD84D" stroke="#E8955A" stroke-width="1.4"/>`,
      ca: v3("#FF5C6C", "#fff", "#FF5C6C").replace(/H23\.3/g, "H17.5").replace(/M46\.7 0/, "M52.5 0").replace(/H46\.7 Z/, "H52.5 Z") + maple
    });
    Object.assign(I, { "オランダ": country("nl"), "エジプト": country("eg"), "オーストラリア": country("au"), "スウェーデン": country("se"), "インド": country("in"), "アルゼンチン": country("ar"), "カナダ": country("ca") });
    // ---- катакана с листков (Маругото, стр. 22–25), слова со звуками 外来音, работа и «круто!» (стр. 41) ----
    {
      const steam = (xs, y = 30) => xs.map((x) => `<path d="M${x} ${y} q-5 -6 0 -11 q5 -5 0 -11" fill="none" stroke="#C9B6C0" stroke-width="3.4" stroke-linecap="round"/>`).join("");
      const note = (x, y, c = "#FF7FA8", k = 1) => `<path d="M${x + 6 * k} ${y} V${y - 18 * k} l${8 * k} ${3 * k}" fill="none" ${st(3)}/><ellipse cx="${x + 2 * k}" cy="${y}" rx="${5 * k}" ry="${4 * k}" fill="${c}" ${st(2.6)} transform="rotate(-20 ${x + 2 * k} ${y})"/>`;
      const drop = (x, y, k = 1) => `<path d="M${x} ${y - 6 * k} Q${x + 4.6 * k} ${y} ${x} ${y + 3 * k} Q${x - 4.6 * k} ${y} ${x} ${y - 6 * k} Z" fill="#9FD3FF" ${st(2.2)}/>`;
      const hardhat = (cx, cy, r) => `<path d="M${cx - r * 1.05} ${cy - r * 0.35} Q${cx - r} ${cy - r * 1.35} ${cx} ${cy - r * 1.35} Q${cx + r} ${cy - r * 1.35} ${cx + r * 1.05} ${cy - r * 0.35} Z" fill="#FFD84D" ${st(4)}/>` +
        `<rect x="${cx - r * 1.3}" y="${cy - r * 0.48}" width="${r * 2.6}" height="${r * 0.26}" rx="${r * 0.12}" fill="#FFD84D" ${st(3.4)}/><path d="M${cx} ${cy - r * 1.33} V${cy - r * 0.5}" ${st(3)}/>`;
      // Яги-сан из учебника (стр. 41) — для сценки «すごい ですね»
      const YAGI = { hair: "#4A3530", shirt: "#9FD49A", collar: "#fff" };
      const yagi = (cx, cy, r) => person(cx, cy, r, YAGI);
      // ---- работа: инженер и госслужащий; «круто!» ----
      Object.assign(I, {
        "エンジニア": person(40, 44, 20, { hair: "#2E2630", shirt: "#5E9EDB", collar: "#fff" }) + hardhat(40, 44, 20) +
          bar("M74 88 V50", "#C9B6C0", 4) + `<path d="M66 42 a10 10 0 1 1 16 0 l-4 6 h-8 Z" fill="#C9B6C0" ${st(3.4)}/><rect x="70" y="34" width="8" height="10" fill="#fff" ${st(2.6)}/>` + spark(14, 16, 5),
        "こうむいん": `<path d="M44 34 L70 20 L96 34 Z" fill="#E8D7C6" ${st(3.4)}/>` + [52, 63, 74, 85].map((x) => `<rect x="${x - 3}" y="36" width="6" height="30" fill="#fff" ${st(2.6)}/>`).join("") +
          `<rect x="44" y="64" width="52" height="7" rx="2" fill="#E8D7C6" ${st(3)}/>` + bar("M70 20 V8", "#C9B6C0", 2) + `<path d="M71 8 h10 l-2 3 l2 3 h-10 Z" fill="#fff" ${st(2.2)}/><circle cx="76" cy="11" r="1.6" fill="#FF5C6C"/>` +
          person(30, 50, 18, { hair: "#2E2630", shirt: "#3E4A6E", collar: "#fff", tie: "#FF7FA8" }) + `<rect x="34" y="78" width="10" height="7" rx="2" fill="#FFE27A" ${st(2.4)}/>`,
        "すごい": star5(50, 54, 38, 17, "#FFE27A") + face(50, 58, 0.9).replace(/<path[^>]*\/>/, `<ellipse cx="50" cy="66" rx="4" ry="5" fill="${O}"/>`) +
          spark(14, 18, 7) + spark(86, 20, 6, "#FFB0CD") + spark(88, 82, 5, "#9A7BFF") + `<path d="M16 46 l-8 -4 M14 60 l-9 2 M84 46 l8 -4 M86 60 l9 2" stroke="#FF9EC0" stroke-width="3.4" stroke-linecap="round"/>`,
        "すごい ですね": fr("#FFF3D6", kara(30, 48, 15) + yagi(72, 50, 14) + bubble(44, 12, 34, "!!", "#fff", "#FF7FA8") + spark(16, 22, 5) + spark(88, 80, 4, "#FFB0CD") + spark(54, 84, 4, "#9A7BFF"))
      });
      // ---- еда и дом ----
      Object.assign(I, {
        "パン": I["ぱん"],
        "コーヒー": `<ellipse cx="46" cy="86" rx="34" ry="6" fill="#F3E3EA" ${st(4)}/><path d="M72 44 Q90 44 88 58 Q86 72 70 70" fill="none" ${st(6)}/><path d="M72 44 Q86 45 85 58 Q84 68 70 67" fill="none" stroke="#fff" stroke-width="2"/>` +
          `<path d="M18 34 H74 V66 Q74 84 56 84 H36 Q18 84 18 66 Z" fill="#fff" ${st()}/><ellipse cx="46" cy="36" rx="25" ry="5" fill="#8B5A3C" ${st(3)}/>` + face(46, 60, 0.8) + steam([36, 48, 60], 26),
        "ジュース": `<path d="M26 26 H70 L64 88 H32 Z" fill="#fff" ${st()}/><path d="M29 44 H67 L63 85 H33 Z" fill="#FFB347"/><path d="M26 26 H70 L64 88 H32 Z" fill="none" ${st()}/>` +
          bar("M56 40 L74 6", "#FF7FA8", 4) + `<circle cx="70" cy="30" r="13" fill="#FFE27A" ${st(4)}/><circle cx="70" cy="30" r="8" fill="#FFF3B8"/><path d="M70 22 V38 M62 30 H78 M64 24 L76 36 M76 24 L64 36" stroke="#FFC94D" stroke-width="2"/>` + shine(38, 56, -80, 0.9),
        "テレビ": `<path d="M36 16 L50 28 L64 12" fill="none" ${st(4)}/><rect x="10" y="28" width="80" height="54" rx="10" fill="#8B8094" ${st()}/><rect x="18" y="35" width="56" height="40" rx="5" fill="#AED8FF" ${st(3.4)}/>` +
          face(46, 54, 0.9) + `<circle cx="82" cy="44" r="3.4" fill="#FFE27A" ${st(2.4)}/><circle cx="82" cy="58" r="3.4" fill="#FF7FA8" ${st(2.4)}/><path d="M30 82 L26 90 M70 82 L74 90" ${st(4)}/>`,
        "トイレ": `<rect x="22" y="10" width="40" height="30" rx="6" fill="#fff" ${st()}/><rect x="52" y="16" width="12" height="5" rx="2" fill="#C9B6C0" ${st(2.4)}/>` +
          `<path d="M14 44 H84 Q84 70 60 74 L64 90 H34 L38 74 Q14 70 14 44 Z" fill="#fff" ${st()}/><ellipse cx="49" cy="46" rx="33" ry="7" fill="#EAF4FF" ${st(4)}/><rect x="30" y="38" width="20" height="4" rx="2" fill="#C9B6C0"/>` + face(50, 60, 0.7),
        "ソファ": `<rect x="18" y="22" width="64" height="34" rx="12" fill="#FF9EC0" ${st()}/><rect x="8" y="40" width="18" height="38" rx="8" fill="#FFB0CD" ${st()}/><rect x="74" y="40" width="18" height="38" rx="8" fill="#FFB0CD" ${st()}/>` +
          `<rect x="24" y="52" width="52" height="24" rx="6" fill="#FFC9DB" ${st()}/><path d="M50 52 V76" ${st(3)}/><path d="M14 78 V88 M86 78 V88" ${st(5)}/>` + face(50, 36, 0.75),
        "シャワー": bar("M24 92 V22 Q24 12 36 12 H56", "#C9B6C0", 5) + `<path d="M50 14 H80 L74 32 H56 Z" fill="#AED8FF" ${st(4)}/>` +
          [[58, 44], [68, 48], [78, 44], [62, 62], [74, 66], [56, 80], [70, 84], [84, 62]].map(([x, y]) => drop(x, y, 1.1)).join(""),
        "テーブル": `<ellipse cx="50" cy="36" rx="42" ry="12" fill="#E8B07A" ${st()}/><path d="M8 36 Q8 44 50 48 Q92 44 92 36" fill="#C98E5A" ${st(4)}/>` +
          bar("M26 46 L20 90", "#C98E5A", 5) + bar("M74 46 L80 90", "#C98E5A", 5) + bar("M50 48 V88", "#C98E5A", 5) + `<path d="M40 30 q4 -12 10 -2 q4 -10 10 2" fill="#FF9EC0" ${st(2.6)}/>`,
        "エアコン": `<rect x="8" y="18" width="84" height="38" rx="10" fill="#fff" ${st()}/><path d="M14 46 H86" ${st(3)}/>` + [20, 28, 36].map((y) => `<path d="M60 ${y + 4} H84" stroke="#C9B6C0" stroke-width="2.6" stroke-linecap="round"/>`).join("") +
          `<circle cx="18" cy="28" r="2.6" fill="#9FD49A"/>` + face(36, 32, 0.7) + [24, 44, 64].map((x) => `<path d="M${x} 62 q-4 8 2 14 q6 6 0 14" fill="none" stroke="#9FD3FF" stroke-width="4" stroke-linecap="round"/>`).join(""),
        "カメラ": `<rect x="30" y="18" width="22" height="12" rx="3" fill="#C9B6C0" ${st(4)}/><rect x="8" y="26" width="84" height="56" rx="10" fill="#8B8094" ${st()}/>` +
          `<circle cx="50" cy="54" r="21" fill="#fff" ${st()}/><circle cx="50" cy="54" r="13" fill="#5A6E9E" ${st(4)}/>` + shine(45, 49, -30, 0.9) + `<rect x="72" y="32" width="12" height="7" rx="2" fill="#FFE27A" ${st(2.4)}/>`
      });
      // ---- одежда, хобби, музыка ----
      Object.assign(I, {
        "シャツ": `<path d="M36 12 L50 20 L64 12 L88 24 L82 46 L72 42 V88 H28 V42 L18 46 L12 24 Z" fill="#E3F0FF" ${st()}/>` +
          [36, 46, 56, 66].map((x) => `<path d="M${x} 24 V86" stroke="#AED8FF" stroke-width="4"/>`).join("") +
          `<path d="M36 12 L50 20 L64 12 L88 24 L82 46 L72 42 V88 H28 V42 L18 46 L12 24 Z" fill="none" ${st()}/><path d="M36 12 L44 28 L50 20 L56 28 L64 12" fill="#fff" ${st(3.4)}/>` +
          [38, 52, 66].map((y) => `<circle cx="50" cy="${y}" r="2.6" fill="#fff" ${st(2)}/>`).join(""),
        "ユニフォーム": `<path d="M34 12 Q50 22 66 12 L88 22 L82 44 L72 42 V88 H28 V42 L18 44 L12 22 Z" fill="#FF7FA8" ${st()}/><path d="M34 12 Q50 26 66 12" fill="none" stroke="#fff" stroke-width="4"/>` +
          `<path d="M18 34 L14 32 M82 34 L86 32" stroke="#fff" stroke-width="4"/><text x="50" y="72" font-size="30" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#fff" stroke="${O}" stroke-width="2.4" paint-order="stroke">10</text>`,
        "ファッション": bar("M50 12 V20", "#C9B6C0", 2) + `<path d="M50 12 q-6 0 -6 -5" fill="none" ${st(3)}/><path d="M24 30 L50 20 L76 30" fill="none" ${st(4)}/>` +
          `<path d="M38 28 L50 34 L62 28 L64 50 L86 88 H14 L36 50 Z" fill="#D8BDFF" ${st()}/><path d="M36 50 H64" ${st(3.4)}/><circle cx="50" cy="42" r="3" fill="#FFE27A" ${st(2)}/>` +
          `<path d="M30 70 q8 6 20 0 q12 6 20 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` + spark(84, 22, 6) + spark(14, 42, 5, "#FFB0CD"),
        "マンガ": `<path d="M50 22 Q32 12 8 16 V82 Q32 78 50 88 Q68 78 92 82 V16 Q68 12 50 22 Z" fill="#fff" ${st()}/><path d="M50 22 V88" ${st(3.4)}/>` +
          `<rect x="14" y="24" width="30" height="22" fill="#FFE0EC" ${st(2.6)}/><rect x="14" y="50" width="30" height="24" fill="#E3F0FF" ${st(2.6)}/><rect x="56" y="24" width="30" height="50" fill="#FFF3D6" ${st(2.6)}/>` +
          face(29, 34, 0.5) + `<path d="M62 32 h18 a4 4 0 0 1 4 4 v6 a4 4 0 0 1 -4 4 h-8 l-4 4 v-4 h-6 a4 4 0 0 1 -4 -4 v-6 a4 4 0 0 1 4 -4 Z" fill="#fff" ${st(2.4)}/><path d="M71 35 V41 M71 44 V44.5" ${st(3)}/>` + spark(70, 62, 6) + spark(29, 62, 5, "#FFB0CD"),
        "カラオケ": `<circle cx="38" cy="30" r="17" fill="#C9B6C0" ${st()}/><path d="M26 22 Q38 16 50 22 M24 32 H52 M26 40 Q38 46 50 40" fill="none" stroke="#fff" stroke-width="2.6"/>` +
          bar("M46 44 L66 84", "#FF7FA8", 7) + `<path d="M62 76 q10 8 22 0" fill="none" ${st(3)}/>` + note(66, 34, "#FFE27A") + note(80, 56, "#AED8FF", 0.8) + spark(14, 70, 6),
        "パーティー": `<path d="M30 88 L46 30 L62 88 Z" fill="#FFB0CD" ${st()}/><path d="M36 66 L56 66 M40 50 L52 50" stroke="#fff" stroke-width="4"/><circle cx="46" cy="28" r="5" fill="#FFE27A" ${st(3)}/>` +
          `<ellipse cx="78" cy="34" rx="12" ry="15" fill="#AED8FF" ${st(4)}/><path d="M78 49 l-3 4 h6 Z" fill="#AED8FF" ${st(2.4)}/><path d="M78 53 q-6 10 0 18 q6 8 0 16" fill="none" ${st(2.4)}/>` + shine(74, 28, -30, 0.7) +
          [[14, 20, "#FFE27A"], [22, 48, "#9A7BFF"], [12, 70, "#9FD49A"], [70, 76, "#FF7FA8"], [88, 66, "#FFB347"]].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="7" height="4" rx="1.5" fill="${c}" transform="rotate(${i * 37} ${x} ${y})"/>`).join("") + spark(26, 10, 5),
        "デュエット": person(28, 46, 15, { long: true, hair: "#5E3B2A", shirt: "#FFB0CD" }) + person(72, 46, 15, { hair: "#2E2630", shirt: "#8FA8E8" }) +
          bar("M40 70 L46 56", "#8B8094", 4) + `<circle cx="47" cy="54" r="4.6" fill="#C9B6C0" ${st(3)}/>` + bar("M60 70 L54 56", "#8B8094", 4) + `<circle cx="53" cy="54" r="4.6" fill="#C9B6C0" ${st(3)}/>` +
          note(38, 22, "#FF7FA8", 0.75) + note(58, 16, "#AED8FF", 0.75) + `<path d="M50 30 c-3 -4 -8 -2 -6 2 1 2 6 5 6 5s5 -3 6 -5c2 -4 -3 -6 -6 -2z" fill="#FF7FA8" ${st(1.6)}/>`,
        "モーツァルト": [[-1, 0.2], [-1.05, 0.62], [1, 0.2], [1.05, 0.62]].map(([dx, dy]) => `<circle cx="${50 + 24 * dx}" cy="${40 + 24 * dy}" r="7" fill="#F4F0F6" ${st(3.4)}/>`).join("") +
          person(50, 40, 24, { hair: "#F4F0F6", shirt: "#B7243A", collar: "#fff" }) + `<path d="M44 66 q6 6 12 0 q-6 12 -12 0 Z" fill="#fff" ${st(2.4)}/>` + note(80, 28, "#FFE27A", 0.8) + note(14, 22, "#FFB0CD", 0.7)
      });
      // ---- город ----
      Object.assign(I, {
        "ホテル": `<ellipse cx="50" cy="90" rx="42" ry="5" fill="#B9E6A8"/><rect x="24" y="14" width="52" height="76" rx="3" fill="#FFF0E0" ${st()}/>` +
          [26, 40, 54].flatMap((y) => [34, 50, 66].map((x) => `<rect x="${x - 5}" y="${y}" width="10" height="9" rx="2" fill="#AED8FF" ${st(2.4)}/>`)).join("") +
          `<path d="M42 90 V72 H58 V90" fill="#C98E5A" ${st(3.4)}/><rect x="60" y="4" width="26" height="18" rx="4" fill="#FF7FA8" ${st(3.4)}/><text x="73" y="18" font-size="13" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="#fff">H</text>`,
        "タクシー": `<rect x="38" y="14" width="24" height="10" rx="3" fill="#fff" ${st(3)}/><text x="50" y="22" font-size="7" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="${O}">TAXI</text>` +
          `<path d="M26 44 L34 26 H66 L74 44 Z" fill="#AED8FF" ${st()}/><path d="M50 26 V44" ${st(3)}/><rect x="8" y="42" width="84" height="28" rx="10" fill="#FFD84D" ${st()}/>` +
          `<path d="M8 58 H92" stroke="${O}" stroke-width="2" stroke-dasharray="5 5"/><circle cx="28" cy="72" r="9" fill="#5A3848"/><circle cx="72" cy="72" r="9" fill="#5A3848"/><circle cx="28" cy="72" r="3.6" fill="#C9B6C0"/><circle cx="72" cy="72" r="3.6" fill="#C9B6C0"/>` +
          `<circle cx="14" cy="50" r="3" fill="#fff" ${st(2)}/><circle cx="86" cy="50" r="3" fill="#FF7F9C" ${st(2)}/>`,
        "レストラン": `<circle cx="50" cy="54" r="34" fill="#fff" ${st()}/><circle cx="50" cy="54" r="22" fill="#FFF5E4" ${st(3)}/>` + face(50, 56, 0.8) +
          bar("M8 20 V88", "#C9B6C0", 3) + `<path d="M3 20 V36 Q8 42 13 36 V20" fill="none" ${st(3)}/>` + bar("M92 20 Q82 40 90 52 V88", "#C9B6C0", 3) + spark(26, 14, 5) + spark(76, 12, 5, "#FFB0CD")
      });
      // ---- вещи и природа (звуки 外来音) ----
      const link = (x, y, deg, c) => `<g transform="rotate(${deg} ${x} ${y})"><rect x="${x - 15}" y="${y - 9}" width="30" height="18" rx="9" fill="none" stroke="${O}" stroke-width="12"/><rect x="${x - 15}" y="${y - 9}" width="30" height="18" rx="9" fill="none" stroke="${c}" stroke-width="5"/></g>`;
      Object.assign(I, {
        "チェーン": link(22, 78, -40, "#C9B6C0") + link(39, 60, -40, "#E8D7C6") + link(56, 42, -40, "#C9B6C0") + link(73, 24, -40, "#E8D7C6") + spark(84, 70, 6) + spark(18, 22, 5, "#FFB0CD"),
        "ジェット": `<path d="M50 70 Q44 40 50 10 Q56 40 50 70 Z" fill="#AED8FF" ${st(3.4)}/><path d="M50 22 Q32 22 24 46 M50 22 Q68 22 76 46" fill="none" stroke="#9FD3FF" stroke-width="5" stroke-linecap="round"/>` +
          drop(22, 54, 1.1) + drop(78, 54, 1.1) + drop(34, 40, 0.9) + drop(66, 40, 0.9) +
          `<path d="M12 70 H88 L82 88 H18 Z" fill="#E8D7C6" ${st()}/><ellipse cx="50" cy="70" rx="38" ry="6" fill="#9FD3FF" ${st(4)}/>` + shine(48, 30, -80, 0.8),
        "クオリティー": `<path d="M36 56 L26 92 L38 86 L44 96 L50 62 Z" fill="#FF7FA8" ${st(4)}/><path d="M64 56 L74 92 L62 86 L56 96 L50 62 Z" fill="#AED8FF" ${st(4)}/>` +
          `<circle cx="50" cy="40" r="30" fill="#FFE27A" ${st()}/><circle cx="50" cy="40" r="22" fill="#FFF3B8" ${st(3)}/>` + star5(50, 41, 14, 6, "#FFB347") + spark(88, 16, 6) + spark(12, 22, 5, "#FFB0CD"),
        "エンゼルフィッシュ": `<path d="M30 50 Q24 24 52 6 Q46 30 58 40 Z" fill="#FFE27A" ${st(4)}/><path d="M30 50 Q24 76 52 94 Q46 70 58 60 Z" fill="#FFE27A" ${st(4)}/>` +
          `<path d="M76 50 L92 38 L90 62 Z" fill="#FFE27A" ${st(4)}/><path d="M14 50 Q32 28 60 36 Q76 42 78 50 Q76 58 60 64 Q32 72 14 50 Z" fill="#FFF3B8" ${st()}/>` +
          `<path d="M42 33 V67 M58 37 V63" stroke="#5A3848" stroke-width="4" opacity=".7"/>` + `<circle cx="27" cy="47" r="3.6" fill="${O}"/><circle cx="28.2" cy="45.8" r="1.2" fill="#fff"/><ellipse cx="26" cy="55" rx="3.4" ry="2" fill="#FFA3BA"/>` +
          `<circle cx="84" cy="18" r="4" fill="#fff" ${st(2.4)}/><circle cx="92" cy="8" r="2.6" fill="#fff" ${st(2)}/>`,
        "フロッピーディスク": `<path d="M12 12 H78 L88 22 V88 H12 Z" fill="#8FA8E8" ${st()}/><rect x="28" y="12" width="40" height="26" fill="#E8E4EC" ${st(3.4)}/><rect x="54" y="16" width="9" height="18" fill="#8B8094"/>` +
          `<rect x="22" y="50" width="56" height="38" rx="3" fill="#fff" ${st(3.4)}/><path d="M30 62 H70 M30 72 H62" stroke="#FFB0CD" stroke-width="3" stroke-linecap="round"/>` + face(50, 80, 0.55).replace(/<path[^>]*\/>/, "")
      });
      // ---- страны (листок Маругото, стр. 25): флаги ----
      Object.assign(FLAG, {
        it: v3("#3FA86B", "#fff", "#FF5C6C"),
        id: `<rect width="70" height="50" rx="4" fill="#fff"/><path d="M4 0 H66 Q70 0 70 4 V25 H0 V4 Q0 0 4 0 Z" fill="#FF5C6C"/>`,
        es: `<rect width="70" height="50" rx="4" fill="#FF5C6C"/><rect y="12.5" width="70" height="25" fill="#FFD84D"/><rect x="14" y="19" width="9" height="12" rx="2" fill="#E8955A"/>`,
        th: `<rect width="70" height="50" rx="4" fill="#FF5C6C"/><rect y="8.3" width="70" height="33.4" fill="#fff"/><rect y="16.7" width="70" height="16.6" fill="#3E4A9E"/>`,
        hu: h3("#FF5C6C", "#fff", "#3FA86B"),
        ph: `<rect width="70" height="50" rx="4" fill="#FF5C6C"/><path d="M4 0 H66 Q70 0 70 4 V25 H0 V4 Q0 0 4 0 Z" fill="#3E5FC8"/><path d="M0 4 Q0 0 4 0 L40 25 L4 50 Q0 50 0 46 Z" fill="#fff"/>` + pstar(13, 25, 5, "#FFD84D"),
        br: `<rect width="70" height="50" rx="4" fill="#3FA86B"/><path d="M35 6 L64 25 L35 44 L6 25 Z" fill="#FFD84D"/><circle cx="35" cy="25" r="10" fill="#3E4A9E"/><path d="M26 23 Q35 20 44 26" fill="none" stroke="#fff" stroke-width="1.6"/>`,
        vn: `<rect width="70" height="50" rx="4" fill="#FF5C6C"/>` + pstar(35, 26, 13, "#FFD84D"),
        mx: v3("#3FA86B", "#fff", "#FF5C6C") + `<circle cx="35" cy="25" r="6" fill="#C98E5A"/><path d="M29 30 Q35 34 41 30" fill="none" stroke="#3FA86B" stroke-width="1.6"/>`
      });
      Object.assign(I, { "イタリア": country("it"), "インドネシア": country("id"), "スペイン": country("es"), "タイ": country("th"), "ハンガリー": country("hu"),
        "フィリピン": country("ph"), "ブラジル": country("br"), "ベトナム": country("vn"), "メキシコ": country("mx") });
    }
  }
  // ---- урок «なにが すきですか»: еда, напитки, как часто, герои; пиктограммы кандзи (ключ "kp:знак") ----
  {
    const SK = "#FFE6D4", DSK = "#D9A27A";
    const steam = (xs, y = 30) => xs.map((x) => `<path d="M${x} ${y} q-5 -6 0 -11 q5 -5 0 -11" fill="none" stroke="#C9B6C0" stroke-width="3.4" stroke-linecap="round"/>`).join("");
    const portrait = (bg, inner) => `<circle cx="50" cy="50" r="46" fill="${bg}"/>` + inner;
    const glasses = (cx, cy, r) => { const k = r / 30, y = cy + r * 0.2; return `<circle cx="${cx - 7 * k}" cy="${y}" r="${6 * k}" fill="#fff" fill-opacity=".35" ${st(2.6)}/><circle cx="${cx + 7 * k}" cy="${y}" r="${6 * k}" fill="#fff" fill-opacity=".35" ${st(2.6)}/>` + face(cx, y, k).replace(/<ellipse[^>]*>/g, ""); };
    // календарик: ✓ в отмеченных днях (сколько раз за неделю)
    const cal = (on) => `<rect x="12" y="18" width="76" height="70" rx="10" fill="#fff" ${st()}/><path d="M12 30 Q12 18 24 18 H76 Q88 18 88 30 V36 H12 Z" fill="#FF9EC0" ${st(4)}/>` +
      `<path d="M30 12 V24 M70 12 V24" ${st(5)}/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 23 + (i % 4) * 18, y = 50 + Math.floor(i / 4) * 22;
        return on.includes(i) ? `<circle cx="${x}" cy="${y}" r="7.5" fill="#FFE1EC" ${st(2.6)}/><path d="M${x - 4} ${y} l3 3.4 l5.6 -6.6" fill="none" stroke="#E24A84" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<circle cx="${x}" cy="${y}" r="7.5" fill="#F3EEF1" stroke="#D9CCD3" stroke-width="2.4"/>`; }).join("");
    const glass = (x, y, w, hgt, c, lvl = 0.6) => { const top = y + hgt * (1 - lvl);
      return `<path d="M${x} ${y} H${x + w} L${x + w - 5} ${y + hgt} H${x + 5} Z" fill="#fff" fill-opacity=".9" ${st()}/><path d="M${x + 1.2 + 5 * (top - y) / hgt} ${top} H${x + w - 1.2 - 5 * (top - y) / hgt} L${x + w - 6.5} ${y + hgt - 2} H${x + 6.5} Z" fill="${c}"/><path d="M${x} ${y} H${x + w} L${x + w - 5} ${y + hgt} H${x + 5} Z" fill="none" ${st()}/>`; };
    const heartP = (x, y, k, c) => `<path d="M${x} ${y + 26 * k} C${x - 44 * k} ${y - 4 * k} ${x - 28 * k} ${y - 40 * k} ${x} ${y - 18 * k} C${x + 28 * k} ${y - 40 * k} ${x + 44 * k} ${y - 4 * k} ${x} ${y + 26 * k} Z" fill="${c}" ${st()}/>`;
    const bowl = (c = "#E8634A") => `<path d="M12 50 H88 Q86 82 50 84 Q14 82 12 50 Z" fill="${c}" ${st()}/><rect x="38" y="82" width="24" height="7" rx="3" fill="${c}" ${st(4)}/>`;
    Object.assign(I, {
      "ぎゅうにゅう": `<path d="M18 30 L30 14 H58 L70 30 V90 H18 Z" fill="#fff" ${st()}/><path d="M18 30 H70 L58 14 H30 Z" fill="#AED8FF" ${st(4)}/><path d="M44 14 V30" ${st(3)}/>` +
        `<path d="M24 46 q6 -6 12 0 q-2 8 -10 6 Z M48 66 q8 -4 12 4 q-6 8 -12 2 Z M26 74 q4 -4 8 0 q-2 6 -8 3 Z" fill="${O}" opacity=".85"/>` + face(44, 58, 0.55) +
        glass(66, 48, 24, 40, "#fff", 0.75) + `<path d="M70 60 H86" stroke="#F3EEF1" stroke-width="3"/>`,
      "くだもの": `<path d="M24 40 Q50 96 86 52 Q80 48 74 54 Q54 74 34 40 Z" fill="#FFE27A" ${st()}/><path d="M80 48 l6 -8" ${st(4)}/>` +
        `<circle cx="30" cy="62" r="18" fill="#FFA640" ${st()}/><path d="M30 44 l2 -6" ${st(3)}/>` +
        `<path d="M62 22 C72 16 88 20 86 40 C85 52 74 60 62 56 C50 60 40 52 40 40 C38 20 52 16 62 22 Z" fill="#FF6B6B" ${st()}/><path d="M62 22 Q62 12 68 8" fill="none" ${st(3.4)}/><path d="M66 14 Q76 6 84 10 Q78 18 66 14 Z" fill="#7CC67E" ${st(3)}/>` + face(62, 38, 0.55),
      "みそしる": steam([38, 52, 64], 34) + bowl("#C8204A") + `<ellipse cx="50" cy="50" rx="36" ry="7" fill="#D9A26A" ${st(4)}/>` +
        `<rect x="34" y="46" width="7" height="6" rx="1.5" fill="#fff" ${st(1.8)}/><rect x="56" y="47" width="7" height="6" rx="1.5" fill="#fff" ${st(1.8)}/><circle cx="47" cy="51" r="2" fill="#7CC67E"/><circle cx="68" cy="50" r="2" fill="#7CC67E"/><circle cx="28" cy="51" r="2" fill="#7CC67E"/>` + face(50, 66, 0.7),
      "こうちゃ": `<path d="M8 40 Q2 30 14 32" fill="none" ${st(4)}/><path d="M12 36 Q14 20 32 20 Q50 20 52 36 Q54 54 32 56 Q10 54 12 36 Z" fill="#fff" ${st()}/><path d="M24 20 Q32 10 40 20" fill="#fff" ${st(4)}/><path d="M50 30 L60 24" ${st(5)}/>` +
        `<ellipse cx="62" cy="86" rx="30" ry="6" fill="#F3E3EA" ${st(4)}/><path d="M38 58 H86 Q84 82 62 82 Q40 82 38 58 Z" fill="#fff" ${st()}/><ellipse cx="62" cy="60" rx="23" ry="4.5" fill="#B5543A" ${st(3)}/><path d="M86 62 Q96 62 94 70 Q92 76 84 74" fill="none" ${st(4)}/>` + face(62, 70, 0.55) + steam([56, 68], 50),
      "ワイン": `<path d="M18 30 Q18 22 24 20 V8 H34 V20 Q40 22 40 30 V88 H18 Z" fill="#7E3A5A" ${st()}/><rect x="22" y="44" width="14" height="22" rx="2" fill="#FFF3D6" ${st(3)}/><path d="M26 52 H32 M26 58 H32" stroke="#C8204A" stroke-width="2.4"/>` +
        `<path d="M54 30 H86 Q88 56 70 60 Q52 56 54 30 Z" fill="#fff" fill-opacity=".9" ${st()}/><path d="M55.5 42 H84.5 Q83 56 70 58 Q57 56 55.5 42 Z" fill="#C8204A"/><path d="M54 30 H86 Q88 56 70 60 Q52 56 54 30 Z" fill="none" ${st()}/><path d="M70 60 V84 M58 88 H82" ${st(5)}/>` + shine(62, 36, -10, 0.7),
      "ビール": `<path d="M70 40 Q90 40 90 56 Q90 72 70 72" fill="none" ${st(7)}/><path d="M70 40 Q86 41 86 56 Q86 69 70 69" fill="none" stroke="#fff" stroke-width="2"/><rect x="18" y="30" width="54" height="60" rx="8" fill="#FFC54D" ${st()}/>` +
        `<path d="M14 32 Q14 14 30 18 Q36 8 48 14 Q60 6 68 18 Q80 16 76 32 Q76 40 66 38 Q60 44 50 38 Q40 44 32 38 Q16 42 14 32 Z" fill="#fff" ${st()}/><g fill="#FFF3C4"><circle cx="30" cy="60" r="3"/><circle cx="56" cy="74" r="2.4"/><circle cx="44" cy="52" r="2"/></g>` + face(45, 66, 0.75),
      "コーラ": `<path d="M36 8 H52 V20 Q66 30 64 46 Q60 58 64 70 Q66 88 52 90 H36 Q22 88 24 70 Q28 58 24 46 Q22 30 36 20 Z" fill="#6B3A2E" ${st()}/><rect x="33" y="5" width="22" height="8" rx="2" fill="#FF5C6C" ${st(3)}/>` +
        `<path d="M24.6 54 Q44 48 63.4 54 V64 Q44 70 24.6 64 Z" fill="#FF5C6C" ${st(3)}/><path d="M30 60 q7 -6 14 0 t14 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` + shine(34, 32, -60, 1) +
        `<g fill="#fff" opacity=".7"><circle cx="48" cy="80" r="2"/><circle cx="40" cy="76" r="1.6"/><circle cx="52" cy="40" r="1.6"/></g>` + spark(80, 22, 6, "#FFB0CD") + spark(82, 80, 5),
      "テキーラ": `<path d="M16 26 L22 8 H34 L40 26 V88 H16 Z" fill="#FFE8B0" ${st()}/><rect x="20" y="46" width="16" height="24" rx="2" fill="#fff" ${st(3)}/><path d="M28 50 V66 M23 56 Q28 50 33 56 M23 62 Q28 56 33 62" fill="none" stroke="#3FA86B" stroke-width="2.4" stroke-linecap="round"/>` +
        `<path d="M50 54 H80 L76 90 H54 Z" fill="#fff" fill-opacity=".9" ${st()}/><path d="M51.2 64 H78.8 L76.2 87.6 H53.8 Z" fill="#F6B53A"/><path d="M50 54 H80 L76 90 H54 Z" fill="none" ${st()}/>` +
        `<path d="M70 52 A16 16 0 0 1 94 40 L70 52 Z" fill="#B9E06A" ${st(3.4)}/><path d="M74 49 L88 42" stroke="#E8F7C8" stroke-width="2.4"/>` + face(65, 76, 0.45) + `<g fill="#fff" ${st(1.6)}><rect x="46" y="40" width="5" height="5" rx="1"/><rect x="54" y="36" width="4" height="4" rx="1"/></g>`,
      "そば": bar("M60 6 L84 46", "#E8B07A", 3) + bar("M70 4 L88 44", "#E8B07A", 3) + `<path d="M10 50 H90 L84 64 H16 Z" fill="#E8C99A" ${st()}/>` +
        `<path d="M18 50 Q22 30 34 40 Q40 26 50 38 Q58 24 66 38 Q76 28 82 50 Z" fill="#B49A86" ${st()}/><path d="M26 48 Q32 36 38 46 M42 48 Q48 32 56 46 M60 48 Q66 36 74 46" fill="none" stroke="#8E7562" stroke-width="2.6" stroke-linecap="round"/>` +
        `<path d="M16 64 L10 84 H90 L84 64" fill="#D2B07E" ${st()}/><path d="M24 70 V80 M38 70 V80 M52 70 V80 M66 70 V80 M78 70 V80" stroke="#B88E5A" stroke-width="2.6"/>` + face(50, 56, 0.55),
      "あさごはん": `<circle cx="80" cy="18" r="10" fill="#FFD84D" ${st(3.4)}/><path d="M80 2 V0 M94 18 H98 M91 7 l3 -3 M69 7 l-3 -3" ${st(3)}/>` +
        `<ellipse cx="44" cy="70" rx="38" ry="18" fill="#fff" ${st()}/><path d="M18 62 Q16 48 30 48 H50 Q62 48 60 62 Q58 76 40 76 Q20 76 18 62 Z" fill="#F6C46A" ${st(4)}/><path d="M24 60 Q24 54 32 54 H48 Q54 54 54 60 Q54 70 40 70 Q24 70 24 60 Z" fill="#FFE8B0"/>` +
        `<ellipse cx="66" cy="66" rx="12" ry="9" fill="#fff" ${st(3.4)}/><circle cx="66" cy="66" r="5" fill="#FFB347" ${st(2.6)}/>` + face(38, 62, 0.45) +
        `<path d="M80 36 H96 Q95 52 88 52 Q81 52 80 36 Z" fill="#fff" ${st(3.4)}/><ellipse cx="88" cy="37" rx="7" ry="2" fill="#8B5A3C"/>`,
      "たべもの": `<ellipse cx="50" cy="68" rx="44" ry="22" fill="#fff" ${st()}/><ellipse cx="50" cy="66" rx="34" ry="14" fill="#FFF5E4"/>` +
        `<path d="M22 66 L32 46 L42 66 Q32 72 22 66 Z" fill="#fff" ${st(3.4)}/><rect x="26" y="60" width="12" height="8" rx="1" fill="#3E5A3E"/>` +
        `<path d="M46 64 Q54 52 66 58 L76 52 L74 68 L66 64 Q54 72 46 64 Z" fill="#9FD3FF" ${st(3.4)}/><circle cx="52" cy="62" r="1.8" fill="${O}"/>` +
        `<path d="M74 30 C80 26 90 28 89 40 C88 48 82 52 76 50 C70 52 62 48 62 40 C62 28 70 26 74 30 Z" fill="#FF6B6B" ${st(3.4)}/><path d="M76 30 Q76 22 80 20" fill="none" ${st(3)}/>` + spark(18, 22, 6) + spark(40, 30, 4, "#FFB0CD"),
      "のみもの": glass(10, 34, 34, 54, "#FFB347", 0.7) + bar("M30 44 L42 6", "#FF7FA8", 3) + `<circle cx="16" cy="40" r="7" fill="#FFE27A" ${st(3)}/>` +
        `<path d="M76 54 Q92 54 90 66 Q88 76 74 74" fill="none" ${st(6)}/><path d="M50 46 H78 V76 Q78 90 64 90 Q50 90 50 76 Z" fill="#fff" ${st()}/><ellipse cx="64" cy="48" rx="13" ry="3.4" fill="#8BCB78" ${st(2.6)}/>` + face(64, 68, 0.55) + steam([58, 70], 38),
      "たべます": person(42, 36, 20, { hair: "#5E3B2A", shirt: "#FFB0CD" }).replace(/<path d="M[^"]*q[^"]*" fill="none"[^>]*\/>(?=<ellipse)/, "") + `<ellipse cx="42" cy="47" rx="5" ry="4" fill="${O}"/>` +
        bowl("#FF9EC0").replace(/M12 50 H88 Q86 82 50 84 Q14 82 12 50 Z/, "M44 70 H92 Q91 90 68 91 Q45 90 44 70 Z").replace(/<rect[^>]*\/>/, "") + `<path d="M46 70 Q50 58 62 62 Q68 54 76 62 Q86 58 90 70 Z" fill="#fff" ${st(3)}/>` +
        `<path d="M64 26 L46 44 M70 30 L50 46" stroke="#E8B07A" stroke-width="4" stroke-linecap="round"/><path d="M64 26 L46 44 M70 30 L50 46" fill="none" ${st(1.4)}/><ellipse cx="48" cy="44" rx="4" ry="3" fill="#fff" ${st(2)}/>`,
      "のみます": person(40, 36, 20, { long: true, hair: "#2E2630", shirt: "#AED8FF" }).replace(/<path d="M[^"]*q[^"]*" fill="none"[^>]*\/>(?=<ellipse)/, "") +
        `<g transform="rotate(-28 64 46)">` + glass(52, 26, 20, 34, "#8FD0FF", 0.55) + `</g><path d="M80 18 q4 6 0 10 M88 26 q4 6 0 10" fill="none" stroke="#8FD0FF" stroke-width="3" stroke-linecap="round"/>`,
      "すき": heartP(50, 50, 1.05, "#FF7FA8") + face(50, 46, 0.85) + shine(34, 32, -40, 0.9) + spark(14, 16, 6) + spark(88, 18, 5, "#FFB0CD") + spark(86, 84, 4, "#9A7BFF"),
      "いつも": cal([0, 1, 2, 3, 4, 5, 6]),
      "よく": cal([0, 2, 3, 5, 6]),
      "あまり": cal([4]),
      "なに": `<path d="M50 10 C74 10 90 24 90 44 C90 64 72 76 50 76 C46 76 40 76 36 74 L20 88 L24 70 C14 64 10 54 10 44 C10 24 26 10 50 10 Z" fill="#EDE6FF" ${st()}/>` +
        `<path d="M40 34 Q40 22 52 22 Q64 22 64 32 Q64 40 54 44 Q50 46 50 52" fill="none" stroke="#9A7BFF" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="63" r="4.4" fill="#9A7BFF"/>`,
      // ---- пиктограммы: из каких рисунков выросли кандзи (как a–d на стр. 53) ----
      "kp:水": `<rect x="8" y="8" width="84" height="84" rx="14" fill="#E8F4FF"/><path d="M50 14 Q40 30 50 46 Q60 62 50 86 M30 22 Q22 36 30 50 Q36 62 28 78 M70 22 Q78 36 70 50 Q64 62 72 78" fill="none" stroke="${O}" stroke-width="6" stroke-linecap="round"/><path d="M50 14 Q40 30 50 46 Q60 62 50 86" fill="none" stroke="#6EB6E8" stroke-width="2" stroke-linecap="round"/>`,
      "kp:魚": `<rect x="8" y="8" width="84" height="84" rx="14" fill="#E8F4FF"/><path d="M50 12 Q70 30 66 52 Q62 68 50 74 Q38 68 34 52 Q30 30 50 12 Z" fill="none" stroke="${O}" stroke-width="5.4" stroke-linejoin="round"/>` +
        `<path d="M50 74 L36 90 M50 74 L64 90 M50 74 V90" fill="none" stroke="${O}" stroke-width="5.4" stroke-linecap="round"/><path d="M38 44 L62 58 M62 44 L38 58" stroke="${O}" stroke-width="4.4" stroke-linecap="round"/><circle cx="50" cy="28" r="3.6" fill="${O}"/>`,
      "kp:卵": `<rect x="8" y="8" width="84" height="84" rx="14" fill="#FFF8EC"/><ellipse cx="50" cy="50" rx="26" ry="36" fill="none" stroke="${O}" stroke-width="5.4"/><ellipse cx="50" cy="50" rx="16" ry="26" fill="none" stroke="${O}" stroke-width="4"/>` +
        `<path d="M44 36 Q56 42 46 52 Q40 58 54 64" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="42" r="3" fill="${O}"/>`,
      "kp:肉": `<rect x="8" y="8" width="84" height="84" rx="14" fill="#FFF0F2"/><path d="M50 12 V88" stroke="${O}" stroke-width="5.4" stroke-linecap="round"/><path d="M28 34 Q40 30 50 36 Q60 42 72 34 M28 62 Q40 58 50 64 Q60 70 72 62" fill="none" stroke="${O}" stroke-width="4.4" stroke-linecap="round"/>` +
        `<path d="M28 34 Q20 48 28 62 M72 34 Q80 48 72 62" fill="none" stroke="${O}" stroke-width="5.4" stroke-linecap="round"/>`
    });
    // ---- пиктограммы чисел (Genki «Kanji Look and Learn», урок 1) ----
    const card = (bg, inner) => `<rect x="8" y="8" width="84" height="84" rx="14" fill="${bg}"/>` + inner;
    // кулак слева, n пальцев вправо (как черты 一 二 三)
    const fingers = (n) => { const ys = n === 1 ? [50] : n === 2 ? [40, 60] : [32, 50, 68];
      return card("#FFF3E8", ys.map((y) => `<rect x="36" y="${y - 6}" width="48" height="12" rx="6" fill="${SK}" ${st(3.4)}/>`).join("") +
        `<rect x="14" y="${ys[0] - 12}" width="30" height="${ys[ys.length - 1] - ys[0] + 26}" rx="12" fill="${SK}" ${st()}/><path d="M22 ${ys[ys.length - 1] + 6} h14" ${st(2.4)}/>`); };
    const match = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#E8C99A" stroke-width="6" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" fill="none" ${st(1.4)}/><circle cx="${x2}" cy="${y2}" r="4.6" fill="#E8454F" ${st(2)}/>`;
    const T = (x, y, sz, t, c = O) => `<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="${c}">${t}</text>`;
    Object.assign(I, {
      "kp:一": fingers(1), "kp:二": fingers(2), "kp:三": fingers(3),
      "kp:四": card("#EAF4FF", `<rect x="20" y="28" width="60" height="46" rx="3" fill="#fff" ${st()}/>` + [[20, 28], [80, 28], [20, 74], [80, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#FF7FA8" ${st(2.6)}/>`).join("")),
      "kp:五": card("#FFF8EC", match(24, 26, 72, 24) + match(44, 28, 40, 70) + match(30, 48, 66, 46) + match(66, 48, 62, 72) + match(18, 76, 84, 74)),
      "kp:六": card("#FFF3E8", `<rect x="32" y="36" width="34" height="32" rx="12" fill="${SK}" ${st()}/><rect x="20" y="20" width="12" height="28" rx="6" fill="${SK}" ${st(3.4)}/>` +
        `<rect x="60" y="62" width="12" height="24" rx="6" fill="${SK}" ${st(3.4)}/><path d="M40 46 h18 M40 54 h18" ${st(2.4)}/>`),
      "kp:七": card("#F1ECFF", T(50, 62, 32, "2+5", "#7A5BE0") + `<path d="M24 76 h52" stroke="#B48ED8" stroke-width="4" stroke-linecap="round"/>`),
      "kp:八": card("#FFF0F5", T(44, 70, 46, "ハ") + T(76, 70, 22, "チ", "#E24A84")),
      "kp:九": card("#E8F6E2", `<circle cx="22" cy="40" r="8" fill="${SK}" ${st(3.4)}/><path d="M28 46 L70 52 L84 72" fill="none" ${st(6)}/><path d="M34 48 L30 74 M78 64 L76 76" fill="none" ${st(5)}/>` +
        `<path d="M10 78 H90" stroke="#8FCB78" stroke-width="4" stroke-linecap="round"/><path d="M14 22 q3 -6 0 -10 M22 20 q3 -6 0 -10" fill="none" stroke="#6EB6E8" stroke-width="2.6" stroke-linecap="round"/>`),
      "kp:十": card("#FFF8EC", [30, 38, 46, 54, 62, 70].map((x) => `<rect x="${x - 3}" y="16" width="6" height="68" rx="3" fill="#E8C99A" ${st(2.2)}/>`).join("") + `<rect x="18" y="44" width="64" height="10" rx="4" fill="#FF7FA8" ${st(3)}/>`),
      "kp:百": card("#EAF4FF", `<g transform="rotate(90 50 50)">${T(50, 64, 38, "100", "#4A6FC8")}</g>`),
      // урок 6: 食 — миска с едой под крышкой, 飲 — миска и человек с открытым ртом
      "kp:食": card("#FFF3E8", `<path d="M18 42 L50 16 L82 42 Z" fill="#FF9EBB" ${st()}/><path d="M22 52 Q50 92 78 52 Z" fill="#AED8FF" ${st()}/>` +
        `<ellipse cx="50" cy="52" rx="28" ry="7" fill="#fff" ${st(3)}/><path d="M42 80 L36 88 H64 L58 80" fill="#AED8FF" ${st(3.4)}/><circle cx="50" cy="16" r="4" fill="${O}"/>`),
      "kp:飲": card("#E8F4FF", `<path d="M10 46 L28 32 L46 46 Z" fill="#FF9EBB" ${st(3.4)}/><path d="M12 54 Q28 80 44 54 Z" fill="#AED8FF" ${st(3.4)}/><ellipse cx="28" cy="54" rx="16" ry="4" fill="#fff" ${st(2.4)}/>` +
        `<circle cx="70" cy="40" r="16" fill="${SK}" ${st()}/><ellipse cx="62" cy="46" rx="6" ry="7" fill="#2E2630" ${st(2)}/><circle cx="74" cy="34" r="2.6" fill="${O}"/>` +
        `<path d="M70 56 L70 80 M70 64 L56 72 M70 64 L84 72 M70 80 L62 92 M70 80 L78 92" fill="none" ${st(4.4)}/><path d="M54 40 q-6 2 -8 6" fill="none" stroke="#6EB6E8" stroke-width="3" stroke-linecap="round"/>`)
    });
    // герои урока 5 (ключ "p:id")
    const bun = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy - r * 1.15}" r="${r * 0.42}" fill="${c}" ${st(4)}/>`;
    const tan = (svg) => svg.replace(/fill="#FFE6D4"/g, `fill="${DSK}"`);
    const mous = (cx, cy, r) => `<path d="M${cx - r * 0.42} ${cy + r * 0.52} Q${cx} ${cy + r * 0.3} ${cx + r * 0.42} ${cy + r * 0.52} Q${cx} ${cy + r * 0.42} ${cx - r * 0.42} ${cy + r * 0.52} Z" fill="#2E2630" ${st(2.4)}/>`;
    Object.assign(I, {
      "p:joi": portrait("#E8F6E2", person(50, 42, 24, { hair: "#2E2630", shirt: "#8FC9A8", collar: "#fff" }) + glasses(50, 42, 24)),
      "p:shin": portrait("#FFF3D6", tan(person(50, 42, 24, { hair: "#2E2630", shirt: "#FFE27A", collar: "#fff" }))),
      "p:abe": portrait("#FFE1EC", bun(50, 42, 24, "#2E2630") + person(50, 42, 24, { long: true, hair: "#2E2630", shirt: "#FFB0CD", collar: "#fff" })),
      "p:yoshida": portrait("#EDE6FF", person(50, 42, 24, { hair: "#5E3B2A", shirt: "#B48ED8", collar: "#fff", tie: "#FFE27A" })),
      "p:hose": portrait("#FFE8D6", tan(person(50, 42, 24, { hair: "#2E2630", shirt: "#3E4A6E", collar: "#fff" })) + mous(50, 42, 24)),
      "p:kawai": portrait("#E3F0FF", person(50, 42, 24, { long: true, hair: "#5E3B2A", shirt: "#AED8FF", collar: "#fff" }))
    });
  }
  // ---- уроки 6–7: блюда, кафе, «какой?», дом, счёт вещей ----
  {
    const steam2 = (xs, y = 30) => xs.map((x) => `<path d="M${x} ${y} q-5 -6 0 -11 q5 -5 0 -11" fill="none" stroke="#C9B6C0" stroke-width="3.4" stroke-linecap="round"/>`).join("");
    const bowlB = (c = "#FF9EC0", y = 50) => `<path d="M10 ${y} H90 Q88 ${y + 34} 50 ${y + 36} Q12 ${y + 34} 10 ${y} Z" fill="${c}" ${st()}/><rect x="37" y="${y + 33}" width="26" height="7" rx="3" fill="${c}" ${st(4)}/>`;
    const sticks = (x1, y1, x2, y2) => bar(`M${x1} ${y1} L${x2} ${y2}`, "#E8B07A", 3) + bar(`M${x1 + 8} ${y1 - 2} L${x2 + 8} ${y2 - 2}`, "#E8B07A", 3);
    const mini = (key, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${I[key] || ""}</g>`;
    const T = (x, y, sz, t, c = O) => `<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" fill="${c}">${t}</text>`;
    const sunS = (x, y, r) => { let s = ""; for (let i = 0; i < 8; i++) s += `<path d="M${x} ${y - r - 3} V${y - r - 8}" transform="rotate(${i * 45} ${x} ${y})" stroke="#FFB347" stroke-width="4" stroke-linecap="round"/>`; return s + `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFD84D" ${st(3.4)}/>`; };
    const moonS = (x, y, r) => `<path d="M${x} ${y - r} A${r} ${r} 0 1 0 ${x + r * 0.95} ${y + r * 0.45} A${r * 0.78} ${r * 0.78} 0 1 1 ${x} ${y - r} Z" fill="#FFE9A0" ${st(3.4)}/>`;
    const cloud = (x, y, k = 1) => `<path d="M${x - 16 * k} ${y + 6 * k} q-8 0 -8 -7 q0 -8 9 -7 q2 -9 12 -8 q8 -6 15 2 q9 -1 9 8 q6 1 5 7 Q${x + 26 * k} ${y + 6 * k} ${x + 20 * k} ${y + 6 * k} Z" fill="#fff" ${st(3.4)}/>`;
    const heartS = (x, y, s = 1, c = "#FF7FA8") => `<path d="M${x} ${y + 6 * s} C${x - 12 * s} ${y - 2 * s} ${x - 8 * s} ${y - 12 * s} ${x} ${y - 6 * s} C${x + 8 * s} ${y - 12 * s} ${x + 12 * s} ${y - 2 * s} ${x} ${y + 6 * s} Z" fill="${c}" ${st(2.6)}/>`;
    // витрина кафе: навес, вывеска с картинкой блюда (key) или надписью
    const shop = (aw, sign, key) => `<ellipse cx="50" cy="92" rx="44" ry="5" fill="#B9E6A8"/><rect x="14" y="48" width="72" height="43" rx="3" fill="#FFF0E0" ${st()}/>` +
      `<path d="M10 48 L16 36 H84 L90 48 Z" fill="${aw}" ${st(4)}/>` + [26, 38, 50, 62, 74].map((x) => `<path d="M${x} 36 L${x - 2} 48" stroke="#fff" stroke-width="5"/>`).join("") + `<path d="M10 48 L16 36 H84 L90 48 Z" fill="none" ${st(4)}/>` +
      `<rect x="22" y="58" width="26" height="20" rx="3" fill="#AED8FF" ${st(3.4)}/><path d="M35 58 V78" ${st(2.4)}/><rect x="56" y="60" width="22" height="31" rx="2" fill="#C98E5A" ${st(3.4)}/><circle cx="73" cy="76" r="2" fill="${O}"/>` +
      `<rect x="26" y="2" width="48" height="32" rx="8" fill="#fff" ${st(4)}/>` + (key ? mini(key, 35, 3.5, 0.3) : T(50, 24, 14, sign, "#E24A84"));
    // маленький домик
    const hs = (x, y, k, wall = "#FFF0E0", roof = "#FF7FA8") => `<rect x="${x - 20 * k}" y="${y}" width="${40 * k}" height="${30 * k}" rx="3" fill="${wall}" ${st(4)}/><path d="M${x - 27 * k} ${y + 3 * k} L${x} ${y - 20 * k} L${x + 27 * k} ${y + 3 * k} Z" fill="${roof}" ${st(4)}/>` +
      `<rect x="${x - 6 * k}" y="${y + 12 * k}" width="${12 * k}" height="${18 * k}" rx="2" fill="#C98E5A" ${st(3)}/>`;
    const arrowH = (x1, x2, y, c = "#E24A84") => `<path d="M${x1} ${y} H${x2}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M${x1 + (x2 > x1 ? 7 : -7)} ${y - 6} L${x1} ${y} L${x1 + (x2 > x1 ? 7 : -7)} ${y + 6} M${x2 - (x2 > x1 ? 7 : -7)} ${y - 6} L${x2} ${y} L${x2 - (x2 > x1 ? 7 : -7)} ${y + 6}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const calD = (mark) => `<rect x="14" y="18" width="72" height="70" rx="10" fill="#fff" ${st()}/><path d="M14 30 Q14 18 26 18 H74 Q86 18 86 30 V36 H14 Z" fill="#FF9EC0" ${st(4)}/><path d="M32 12 V24 M68 12 V24" ${st(5)}/>` + mark;
    // конфетки для счёта: n штук сеткой
    const COLS = ["#FF9EC0", "#FFE27A", "#AED8FF", "#B9E6A8", "#D8BDFF"];
    const candies = (n, extra = "") => {
      const per = n <= 3 ? n : n <= 4 ? 2 : n <= 6 ? 3 : n <= 8 ? 4 : 5, rows = Math.ceil(n / per), r = n <= 3 ? 12 : n <= 6 ? 10 : 8, gx = r * 2.6, gy = r * 2.6;
      let s = "";
      for (let i = 0; i < n; i++) { const row = Math.floor(i / per), inRow = Math.min(per, n - row * per), col = i % per;
        const x = 50 + (col - (inRow - 1) / 2) * gx, y = 42 + (row - (rows - 1) / 2) * gy;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${COLS[i % 5]}" ${st(3)}/>` + shine(x - r * 0.35, y - r * 0.35, -30, r / 14); }
      return s + extra;
    };
    const numTag = (t) => `<rect x="30" y="76" width="40" height="18" rx="9" fill="#FFF3D6" ${st(3)}/>` + T(50, 90, 14, t);
    const room = (inner, wall = "#FFF3E8") => `<path d="M8 12 H92 V88 H8 Z" fill="${wall}" ${st()}/><path d="M8 70 L22 60 H78 L92 70" fill="#F2D3B6" ${st(3.4)}/><path d="M22 60 V12 M78 60 V12" stroke="#E8CBB4" stroke-width="3"/>` + inner;
    Object.assign(I, {
      "そら": `<rect x="6" y="8" width="88" height="84" rx="16" fill="#BFE3FF"/>` + sunS(74, 30, 11) + cloud(34, 36, 1) + cloud(56, 66, 0.8) + `<path d="M14 82 q6 -6 12 0 M70 50 q5 -5 10 0" fill="none" ${st(2.6)}/><rect x="6" y="8" width="88" height="84" rx="16" fill="none" ${st()}/>`,
      // блюда
      "すし": `<ellipse cx="50" cy="84" rx="44" ry="7" fill="#E8C99A" ${st(4)}/>` +
        [[30, 58], [70, 58]].map(([x, y], i) => `<path d="M${x - 18} ${y + 18} Q${x - 20} ${y} ${x} ${y} Q${x + 20} ${y} ${x + 18} ${y + 18} Z" fill="#fff" ${st()}/>` +
          `<path d="M${x - 22} ${y + 4} Q${x - 10} ${y - 16} ${x + 22} ${y - 6} Q${x + 18} ${y + 6} ${x - 22} ${y + 4} Z" fill="${i ? "#FF8A6A" : "#FFB08A"}" ${st(4)}/>` +
          `<path d="M${x - 12} ${y - 4} l8 -6 M${x} ${y - 6} l8 -5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`).join("") + face(30, 70, 0.55) + face(70, 70, 0.55),
      "うどん": steam2([36, 50, 64], 32) + bowlB("#FFB0CD") + `<ellipse cx="50" cy="50" rx="38" ry="8" fill="#F6E2B8" ${st(4)}/>` +
        `<path d="M22 50 Q30 40 38 50 T54 50 T70 50 M30 52 Q38 44 46 52 T62 52" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` + `<path d="M62 46 l10 -4 l4 8 Z" fill="#9FD49A" ${st(2.4)}/>` + face(50, 70, 0.7),
      "ラーメン": sticks(58, 8, 82, 46) + bowlB("#E8634A") + `<ellipse cx="50" cy="50" rx="38" ry="8" fill="#F0B866" ${st(4)}/>` +
        `<path d="M20 50 q6 -6 12 0 t12 0 t12 0" fill="none" stroke="#FFE8A8" stroke-width="4" stroke-linecap="round"/><ellipse cx="66" cy="48" rx="9" ry="5" fill="#fff" ${st(2.6)}/><circle cx="66" cy="48" r="3.4" fill="#FFB347"/>` +
        `<circle cx="38" cy="47" r="5" fill="#fff" ${st(2.4)}/><path d="M36 47 q2 -3 4 0" fill="none" stroke="#FF7FA8" stroke-width="2"/>` + `<g fill="#fff"><circle cx="30" cy="66" r="2.6"/><circle cx="50" cy="70" r="2.6"/><circle cx="70" cy="66" r="2.6"/></g>` + face(50, 72, 0.6).replace(/<g[^>]*>.*<\/g>/, ""),
      "カレー": `<ellipse cx="50" cy="62" rx="44" ry="26" fill="#fff" ${st()}/><path d="M14 60 Q16 42 40 42 Q50 44 50 62 Q50 80 30 80 Q14 76 14 60 Z" fill="#FFFDF4" ${st(3.4)}/>` +
        `<path d="M48 46 Q70 38 84 52 Q90 66 74 76 Q60 82 50 74 Q56 62 48 46 Z" fill="#C8873A" ${st(3.4)}/><rect x="62" y="54" width="7" height="6" rx="1.5" fill="#FFA24C" ${st(1.8)}/><rect x="72" y="62" width="7" height="6" rx="1.5" fill="#FFF3B8" ${st(1.8)}/>` +
        face(32, 60, 0.6) + bar("M86 20 L64 44", "#C9B6C0", 3),
      "バナナ": `<path d="M22 30 Q20 70 52 80 Q78 84 86 66 Q60 72 46 58 Q32 44 34 26 Z" fill="#FFE27A" ${st()}/><path d="M30 34 Q34 60 58 70" fill="none" stroke="#E8B53A" stroke-width="3" stroke-linecap="round"/><path d="M24 30 l6 -10 l6 4 l-2 4" fill="#8A6A3A" ${st(3)}/><path d="M84 66 l6 2" ${st(4)}/>`,
      "ピザ": `<circle cx="50" cy="52" r="38" fill="#F2B866" ${st()}/><circle cx="50" cy="52" r="30" fill="#FFD27A" ${st(3)}/>` +
        `<path d="M50 22 V82 M24 37 L76 67 M24 67 L76 37" stroke="#E8A250" stroke-width="2.4"/>` + [[38, 36], [64, 40], [34, 62], [62, 66], [50, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" fill="#E8454F" ${st(2.4)}/>`).join("") +
        `<path d="M44 44 l4 -3 M58 58 l4 3 M70 52 l3 -4" stroke="#55A45A" stroke-width="3" stroke-linecap="round"/>`,
      "ハンバーガー": `<path d="M14 46 Q14 14 50 14 Q86 14 86 46 Z" fill="#F2B866" ${st()}/><g fill="#FFF3D6"><ellipse cx="38" cy="26" rx="2.4" ry="1.4"/><ellipse cx="54" cy="22" rx="2.4" ry="1.4"/><ellipse cx="66" cy="30" rx="2.4" ry="1.4"/></g>` +
        `<path d="M10 50 Q20 44 30 50 T50 50 T70 50 T90 50 L88 56 H12 Z" fill="#8BCB78" ${st(3.4)}/><path d="M12 54 H88 L86 64 L72 58 L60 66 L46 58 L32 66 L14 60 Z" fill="#FFD84D" ${st(3.4)}/>` +
        `<rect x="12" y="60" width="76" height="12" rx="6" fill="#8B5A3C" ${st(4)}/><path d="M14 74 H86 Q86 90 50 90 Q14 90 14 74 Z" fill="#F2B866" ${st()}/>` + face(50, 34, 0.7),
      "サンドイッチ": `<path d="M16 84 L50 14 L84 84 Z" fill="#FFF0CF" ${st()}/><path d="M22 72 L50 18 L78 72" fill="none" stroke="#F2B866" stroke-width="4"/>` +
        `<path d="M24 66 H76 L80 74 H20 Z" fill="#8BCB78" ${st(3)}/><path d="M20 74 H80 L82 80 H18 Z" fill="#FF9EC0" ${st(3)}/>` + `<path d="M16 84 L50 14 L84 84 Z" fill="none" ${st()}/>` + face(50, 52, 0.6),
      "りょうり": steam2([38, 52, 66], 26) + `<path d="M8 40 H18 M82 40 H92" ${st(6)}/><rect x="16" y="34" width="68" height="46" rx="10" fill="#C9B6C0" ${st()}/><rect x="10" y="30" width="80" height="10" rx="5" fill="#E4D6DD" ${st(4)}/>` +
        `<rect x="44" y="22" width="12" height="9" rx="4" fill="#8B8094" ${st(3)}/>` + face(50, 58, 0.8) + spark(88, 14, 5) + spark(12, 18, 4, "#FFB0CD"),
      "にほんりょうり": `<rect x="6" y="40" width="88" height="48" rx="8" fill="#C98E5A" ${st()}/>` +
        `<path d="M14 62 Q14 48 28 48 Q42 48 42 62 Q40 76 28 76 Q16 76 14 62 Z" fill="#fff" ${st(3.4)}/>` + `<path d="M46 56 H90 Q88 78 68 78 Q48 78 46 56 Z" fill="#C8204A" ${st(3.4)}/><ellipse cx="68" cy="57" rx="21" ry="4" fill="#D9A26A" ${st(2.6)}/>` +
        `<rect x="22" y="8" width="56" height="26" rx="3" fill="#fff" ${st(4)}/><circle cx="50" cy="21" r="8" fill="#FF5C6C"/>` + face(28, 60, 0.45),
      "ひるごはん": sunS(78, 20, 9) + `<rect x="10" y="38" width="80" height="50" rx="8" fill="#FF9EC0" ${st()}/><rect x="16" y="44" width="68" height="38" rx="5" fill="#fff" ${st(3.4)}/><path d="M50 44 V82" ${st(3)}/>` +
        `<g fill="#EADFE4"><circle cx="26" cy="56" r="2"/><circle cx="36" cy="64" r="2"/><circle cx="28" cy="72" r="2"/></g><circle cx="33" cy="62" r="5" fill="#FF5C6C"/>` +
        `<ellipse cx="64" cy="56" rx="9" ry="6" fill="#FFB347" ${st(2.6)}/><path d="M58 70 q6 -6 12 0 q-6 8 -12 0 Z" fill="#8BCB78" ${st(2.6)}/><circle cx="76" cy="72" r="4.6" fill="#FFE27A" ${st(2.4)}/>` + face(33, 74, 0.4).replace(/<ellipse[^>]*>/g, ""),
      // какой?
      "おいしい": `<circle cx="46" cy="54" r="32" fill="#FFE6D4" ${st()}/><path d="M32 48 q4 -6 8 0 M52 48 q4 -6 8 0" fill="none" ${st(3)}/><path d="M34 62 Q46 76 58 62 Z" fill="#E8454F" ${st(3)}/><path d="M42 68 q4 6 8 0" fill="#FF9EC0"/>` +
        `<ellipse cx="28" cy="60" rx="5" ry="3" fill="#FFA3BA"/><ellipse cx="64" cy="60" rx="5" ry="3" fill="#FFA3BA"/>` + heartS(84, 24, 1) + spark(82, 52, 6) + spark(14, 18, 5, "#FFB0CD") + bar("M80 92 L68 72", "#C9B6C0", 3) + `<ellipse cx="66" cy="68" rx="6" ry="8" fill="#E4D6DD" ${st(3)}/>`,
      "まずい": `<circle cx="50" cy="54" r="32" fill="#D7EFC4" ${st()}/><path d="M32 44 l8 4 l-8 4 M68 44 l-8 4 l8 4" fill="none" ${st(3)}/><path d="M34 70 q4 -6 8 0 q4 6 8 0 q4 -6 8 0 q4 6 8 0" fill="none" ${st(3)}/>` +
        `<path d="M74 22 q-5 7 0 10 q5 -3 0 -10 Z" fill="#AED8FF" ${st(2.4)}/><path d="M14 30 q6 -6 12 0 M10 40 q6 -6 12 0" fill="none" stroke="#8BCB78" stroke-width="3" stroke-linecap="round"/>`,
      "たかい": `<rect x="10" y="40" width="64" height="40" rx="5" fill="#C8E6B8" ${st()}/><rect x="16" y="34" width="64" height="40" rx="5" fill="#D8F0C8" ${st()}/><circle cx="48" cy="54" r="11" fill="#fff" ${st(3)}/>` + T(48, 59, 14, "¥") +
        bar("M86 86 V22", "#FF7FA8", 5) + `<path d="M76 32 L86 18 L96 32" fill="none" ${st(5)}/><path d="M77 32 L86 20 L95 32" fill="none" stroke="#FF7FA8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
      "やすい": `<circle cx="38" cy="58" r="24" fill="#E4D6DD" ${st()}/><circle cx="38" cy="58" r="17" fill="none" stroke="#C9B6C0" stroke-width="3"/>` + T(38, 64, 15, "100") +
        `<circle cx="72" cy="66" r="18" fill="#E4D6DD" ${st()}/>` + T(72, 71, 11, "100") + face(38, 74, 0.45).replace(/<circle[^>]*><circle[^>]*>/, "") +
        bar("M82 12 V40", "#8BCB78", 5) + `<path d="M72 32 L82 46 L92 32" fill="none" ${st(5)}/><path d="M73 32 L82 44 L91 32" fill="none" stroke="#8BCB78" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
      "はやい": `<path d="M6 40 H26 M2 52 H22 M8 64 H28" stroke="#AED8FF" stroke-width="5" stroke-linecap="round"/>` + bowlB("#FFB0CD", 40).replace(/M10 40 H90/, "M30 40 H94").replace(/Q88 74 50 76 Q12 74 10 40/, "Q92 74 62 76 Q32 74 30 40").replace(/x="37"/, 'x="49"') +
        `<ellipse cx="62" cy="40" rx="32" ry="7" fill="#F0B866" ${st(4)}/>` + face(62, 58, 0.7) + spark(88, 16, 6) + `<path d="M44 92 l6 -8 M70 92 l6 -8" ${st(4)}/>`,
      "おそい": `<ellipse cx="50" cy="86" rx="44" ry="5" fill="#B9E6A8"/><path d="M14 84 Q14 72 30 72 H64 Q72 72 72 82 V84 Z" fill="#FFE6A8" ${st()}/><path d="M66 74 Q70 54 78 52 Q86 52 86 62 Q86 72 72 76" fill="#FFE6A8" ${st()}/>` +
        `<path d="M78 52 L74 40 M84 54 L88 42" ${st(3)}/><circle cx="74" cy="39" r="3" fill="${O}"/><circle cx="88" cy="41" r="3" fill="${O}"/>` +
        `<circle cx="42" cy="56" r="22" fill="#E8B07A" ${st()}/><path d="M42 56 m-12 0 a12 12 0 1 0 12 -12 a7 7 0 1 0 -7 7" fill="none" ${st(3)}/>` + face(78, 62, 0.45) +
        `<path d="M10 30 q4 -6 8 0 t8 0" fill="none" stroke="#C9B6C0" stroke-width="3" stroke-linecap="round"/>` + T(22, 22, 12, "z z", "#B6A6C9"),
      "きらい": `<path d="M50 84 C6 54 22 18 48 34 L42 48 L54 56 L46 70 Z" fill="#B6A6C9" ${st()}/><path d="M56 34 C78 18 94 54 52 84 L58 66 L50 58 L60 46 Z" fill="#B6A6C9" ${st()}/>` +
        `<path d="M28 44 l6 4 M34 44 l-6 4 M66 44 l6 4 M72 44 l-6 4" ${st(2.8)}/>` + `<path d="M82 12 L94 24 M94 12 L82 24" stroke="#E8454F" stroke-width="5" stroke-linecap="round"/>`,
      "おおきい": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/>` + hs(42, 46, 1.35) + face(42, 72, 0.6).replace(/<path[^>]*\/>/, "") + hs(86, 76, 0.32, "#fff", "#C9B6C0") +
        arrowH(10, 76, 12, "#FF7FA8") + spark(90, 30, 5),
      "ちいさい": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/><path d="M22 52 L50 28 L78 52 V88 H22 Z" fill="none" stroke="#D9CCD3" stroke-width="3" stroke-dasharray="6 5"/>` +
        hs(50, 72, 0.55) + `<path d="M34 62 L40 68 M66 62 L60 68 M50 56 V62" stroke="#FF7FA8" stroke-width="3.4" stroke-linecap="round"/>` + spark(80, 70, 4) + spark(20, 74, 4, "#FFB0CD"),
      "あたらしい": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/>` + hs(50, 50, 1.2, "#fff", "#FF9EC0") + `<rect x="30" y="58" width="12" height="10" rx="2" fill="#AED8FF" ${st(2.6)}/><rect x="58" y="58" width="12" height="10" rx="2" fill="#AED8FF" ${st(2.6)}/>` +
        spark(14, 30, 8) + spark(88, 22, 7, "#FFB0CD") + spark(86, 64, 5, "#9A7BFF") + spark(16, 66, 5) + shine(40, 36, -40, 1),
      "ふるい": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#D8D0B8"/>` + hs(50, 50, 1.2, "#E8D7C6", "#B48A6A") + `<path d="M32 56 l6 6 l-4 4 l6 6 M70 54 l-5 6 l4 4" fill="none" ${st(2.4)}/>` +
        `<rect x="60" y="60" width="12" height="9" fill="#C9B6C0" ${st(2.2)}/><path d="M60 60 L72 69 M72 60 L60 69" ${st(1.6)}/>` +
        `<path d="M20 36 L8 30 M20 36 L12 46 M20 36 L22 24 M14 33 Q12 38 16 41 Q20 36 15 30" fill="none" stroke="#B6A6C9" stroke-width="1.8"/>` + `<path d="M84 28 q4 6 0 10" fill="none" stroke="#B6A6C9" stroke-width="3" stroke-linecap="round"/>`,
      "あかるい": room(`<rect x="30" y="20" width="40" height="32" rx="3" fill="#CDEBFF" ${st(3.4)}/><path d="M50 20 V52 M30 36 H70" ${st(2.6)}/>` + sunS(60, 30, 6) +
        `<path d="M32 56 L20 80 M50 56 V82 M68 56 L80 80" stroke="#FFE27A" stroke-width="5" stroke-linecap="round" opacity=".8"/>` + face(50, 76, 0.5), "#FFFBE8"),
      "くらい": room(`<rect x="30" y="20" width="40" height="32" rx="3" fill="#4E4A8E" ${st(3.4)}/><path d="M50 20 V52 M30 36 H70" ${st(2.6)}/>` + moonS(60, 30, 6) + spark(38, 28, 3, "#fff") +
        sleepy(50, 76, 0.5), "#8C84B6"),
      "ひろい": room(arrowH(16, 84, 50) + `<rect x="64" y="62" width="20" height="10" rx="3" fill="#FFB0CD" ${st(3)}/>` + face(50, 68, 0.45), "#FFF3E8"),
      "せまい": `<path d="M30 12 H70 V88 H30 Z" fill="#FFF3E8" ${st()}/><rect x="34" y="40" width="32" height="18" rx="3" fill="#FFB0CD" ${st(3.4)}/><rect x="36" y="62" width="28" height="24" rx="3" fill="#E8B07A" ${st(3.4)}/>` +
        `<path d="M8 50 H24 M18 44 L24 50 L18 56 M92 50 H76 M82 44 L76 50 L82 56" fill="none" stroke="#E24A84" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + sleepy(50, 26, 0.5),
      // дом
      "へや": room(`<rect x="34" y="20" width="32" height="24" rx="3" fill="#CDEBFF" ${st(3.4)}/><path d="M50 20 V44" ${st(2.4)}/>` +
        `<rect x="14" y="58" width="36" height="16" rx="4" fill="#FFB0CD" ${st(3.4)}/><rect x="12" y="52" width="10" height="22" rx="3" fill="#E8B07A" ${st(3)}/><rect x="16" y="56" width="10" height="6" rx="2" fill="#fff" ${st(2)}/>` +
        `<rect x="58" y="56" width="26" height="6" rx="2" fill="#C98E5A" ${st(3)}/><path d="M62 62 V76 M80 62 V76" ${st(3.4)}/><rect x="64" y="46" width="12" height="10" rx="2" fill="#8B8094" ${st(2.6)}/>`),
      "いっこだて": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/>` + hs(46, 52, 1.15) + `<rect x="28" y="58" width="10" height="9" rx="2" fill="#AED8FF" ${st(2.4)}/>` +
        `<circle cx="84" cy="50" r="12" fill="#8BCB78" ${st(4)}/><path d="M84 62 V88" ${st(5)}/>` + `<path d="M4 76 H96 M10 70 V86 M22 70 V86 M72 70 V86 M86 70 V86 M96 70 V86" stroke="#E8B07A" stroke-width="4" stroke-linecap="round"/>` + face(46, 78, 0.45).replace(/<path[^>]*\/>/, ""),
      "アパート": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/><rect x="14" y="28" width="56" height="60" rx="3" fill="#FFE8D6" ${st()}/><path d="M10 30 H74" ${st(5)}/>` +
        [40, 64].flatMap((y) => [24, 42].map((x) => `<rect x="${x}" y="${y}" width="12" height="14" rx="2" fill="#AED8FF" ${st(2.6)}/>`)).join("") +
        `<path d="M70 88 L88 66 V60 M70 62 L88 40 V34" fill="none" ${st(4)}/><path d="M70 58 H86 M70 82 H86" ${st(3)}/>` + `<rect x="54" y="42" width="10" height="16" rx="2" fill="#C98E5A" ${st(2.4)}/><rect x="54" y="68" width="10" height="20" rx="2" fill="#C98E5A" ${st(2.4)}/>`,
      "マンション": `<ellipse cx="50" cy="92" rx="44" ry="5" fill="#B9E6A8"/><rect x="24" y="6" width="52" height="86" rx="3" fill="#E3F0FF" ${st()}/>` +
        [14, 28, 42, 56, 70].flatMap((y) => [32, 46, 60].map((x) => `<rect x="${x - 1}" y="${y}" width="10" height="8" rx="1.5" fill="${(x + y) % 3 ? "#AED8FF" : "#FFE27A"}" ${st(2.2)}/>`)).join("") +
        `<rect x="44" y="80" width="12" height="12" fill="#C98E5A" ${st(2.6)}/>`,
      "ペット": `<path d="M18 30 Q10 52 22 56 L30 40 Z M54 30 Q62 52 50 56 L42 40 Z" fill="#C98E5A" ${st(4)}/><circle cx="36" cy="52" r="20" fill="#F2C48E" ${st()}/>` + face(36, 54, 0.7) +
        `<path d="M58 44 L62 26 L74 38 M90 44 L86 26 L74 38" fill="#FFB0CD" ${st(4)}/><circle cx="74" cy="56" r="18" fill="#FFF0E0" ${st()}/>` + face(74, 58, 0.6) +
        `<path d="M30 86 Q36 76 50 80 Q64 76 70 86" fill="none" ${st(3)}/>` + heartS(54, 82, 0.9),
      "こうえん": `<rect x="6" y="8" width="88" height="84" rx="16" fill="#E8F6E2"/><path d="M6 72 H94 V76 Q94 92 78 92 H22 Q6 92 6 76 Z" fill="#B9E6A8"/>` +
        `<circle cx="22" cy="40" r="13" fill="#8BCB78" ${st(4)}/><path d="M22 53 V74" ${st(5)}/><circle cx="80" cy="36" r="11" fill="#8BCB78" ${st(4)}/><path d="M80 47 V74" ${st(5)}/>` +
        `<path d="M40 74 V34 H64 V74" fill="none" ${st(4)}/><path d="M48 34 V56 M58 34 V56" stroke="${O}" stroke-width="2"/><rect x="45" y="56" width="16" height="5" rx="2" fill="#FF9EC0" ${st(2.4)}/>` +
        `<rect x="66" y="66" width="24" height="5" rx="2" fill="#E8B07A" ${st(2.6)}/><path d="M70 71 V77 M86 71 V77" ${st(3)}/><rect x="6" y="8" width="88" height="84" rx="16" fill="none" ${st()}/>`,
      "デパート": `<ellipse cx="50" cy="92" rx="44" ry="5" fill="#B9E6A8"/><rect x="12" y="26" width="76" height="66" rx="3" fill="#FFF0E0" ${st()}/>` + bar("M22 26 V8", "#C9B6C0", 2) + `<path d="M22 8 L34 12 L22 16 Z" fill="#FF7FA8" ${st(2.4)}/>` +
        bar("M78 26 V8", "#C9B6C0", 2) + `<path d="M78 8 L90 12 L78 16 Z" fill="#AED8FF" ${st(2.4)}/>` + [34, 50].flatMap((y) => [20, 40, 60].map((x) => `<rect x="${x}" y="${y}" width="20" height="12" rx="2" fill="#AED8FF" ${st(2.4)}/>`)).join("") +
        `<rect x="38" y="70" width="24" height="22" fill="#C98E5A" ${st(3)}/><rect x="64" y="70" width="18" height="14" rx="2" fill="#FF9EC0" ${st(3)}/><path d="M73 70 V84 M64 76 H82" stroke="#FFE27A" stroke-width="3"/>`,
      "ちかく": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/>` + hs(28, 58, 0.8) + `<circle cx="74" cy="56" r="13" fill="#8BCB78" ${st(4)}/><path d="M74 69 V88" ${st(5)}/>` +
        arrowH(40, 62, 24, "#E24A84") + spark(50, 12, 5),
      "ともだち": person(30, 44, 16, { long: true, hair: "#5E3B2A", shirt: "#FFB0CD" }) + person(70, 44, 16, { hair: "#2E2630", shirt: "#AED8FF" }) + heartS(50, 18, 1.1) +
        `<path d="M44 78 Q50 72 56 78" fill="none" ${st(4)}/>`,
      // время, деньги, глаголы
      "きょう": calD(`<circle cx="50" cy="62" r="18" fill="#FFE1EC" stroke="#E24A84" stroke-width="4"/>` + T(50, 70, 22, "!", "#E24A84") + [[26, 48], [74, 48], [26, 76], [74, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#F3EEF1"/>`).join("")),
      "じかん": `<path d="M24 10 H76 M24 90 H76" ${st(6)}/><path d="M30 12 Q30 40 50 50 Q30 60 30 88 H70 Q70 60 50 50 Q70 40 70 12 Z" fill="#fff" fill-opacity=".9" ${st()}/>` +
        `<path d="M38 24 H62 Q60 38 50 44 Q40 38 38 24 Z" fill="#FFD27A"/><path d="M50 52 V74 M36 86 Q36 74 50 72 Q64 74 64 86 Z" fill="#FFD27A" stroke="#FFD27A" stroke-width="2"/>` + `<path d="M30 12 Q30 40 50 50 Q30 60 30 88 H70 Q70 60 50 50 Q70 40 70 12 Z" fill="none" ${st()}/>` + spark(86, 30, 5),
      "おかね": `<rect x="8" y="22" width="60" height="36" rx="5" fill="#D8F0C8" ${st()}/><circle cx="38" cy="40" r="10" fill="#fff" ${st(3)}/>` + T(38, 45, 13, "¥") +
        `<circle cx="66" cy="70" r="18" fill="#FFE27A" ${st()}/><circle cx="66" cy="70" r="12" fill="none" stroke="#FFC94D" stroke-width="3"/>` + T(66, 75, 13, "¥", "#CF8600") +
        `<circle cx="30" cy="76" r="13" fill="#E4D6DD" ${st()}/>` + shine(26, 72, -30, 0.6) + spark(88, 20, 6),
      "やすみ": calD(`<path d="M30 86 L44 50" ${st(4)}/><path d="M20 58 Q36 34 60 50 Z" fill="#FF7FA8" ${st(3.4)}/><path d="M30 52 L40 42 M48 46 L44 38" stroke="#fff" stroke-width="2.6"/>` +
        `<path d="M50 80 Q66 64 80 70 L76 78 Z" fill="#AED8FF" ${st(3)}/>` + T(72, 56, 12, "zz", "#9A7BFF")),
      "いきます": `<ellipse cx="50" cy="90" rx="44" ry="5" fill="#B9E6A8"/>` + person(42, 34, 16, { long: true, hair: "#2E2630", shirt: "#FFB0CD" }) +
        `<path d="M32 76 L24 88 M50 76 L60 86" ${st(6)}/>` + bar("M66 50 H90", "#FF7FA8", 4) + `<path d="M82 42 L92 50 L82 58" fill="none" ${st(5)}/><path d="M83 43 L91 50 L83 57" fill="none" stroke="#FF7FA8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="M8 44 H18 M4 56 H16" stroke="#C9B6C0" stroke-width="4" stroke-linecap="round"/>`,
      "あります": `<ellipse cx="44" cy="88" rx="38" ry="5" fill="#F3E3EA"/><rect x="14" y="54" width="56" height="8" rx="3" fill="#E8B07A" ${st(4)}/><path d="M20 62 V86 M64 62 V86" ${st(5)}/>` +
        `<rect x="30" y="30" width="24" height="24" rx="4" fill="#AED8FF" ${st(4)}/><path d="M54 36 Q64 36 62 46 Q60 52 54 50" fill="none" ${st(4)}/>` + face(42, 42, 0.5) +
        `<circle cx="80" cy="26" r="14" fill="#E3F7DC" ${st(4)}/><path d="M73 26 l5 5 l9 -10" fill="none" stroke="#3FA86B" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`,
      "います": `<path d="M18 42 L22 22 L36 34 M66 42 L62 22 L48 34" fill="#FFB0CD" ${st(4)}/><ellipse cx="42" cy="54" rx="28" ry="24" fill="#FFF0E0" ${st()}/>` + face(42, 56, 0.8) +
        `<path d="M68 72 Q86 70 84 52" fill="none" ${st(6)}/><path d="M18 76 Q42 90 66 76" fill="#FFF0E0" ${st(4)}/>` +
        `<circle cx="80" cy="24" r="14" fill="#E3F7DC" ${st(4)}/><path d="M73 24 l5 5 l9 -10" fill="none" stroke="#3FA86B" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`,
      // счёт вещей: ひとつ … とお
      "ひとつ": candies(1, numTag("1")), "ふたつ": candies(2, numTag("2")), "みっつ": candies(3, numTag("3")), "よっつ": candies(4, numTag("4")), "いつつ": candies(5, numTag("5")),
      "むっつ": candies(6, numTag("6")), "ななつ": candies(7, numTag("7")), "やっつ": candies(8, numTag("8")), "ここのつ": candies(9, numTag("9")), "とお": candies(10, numTag("10")),
      "いくつ": candies(3, `<rect x="30" y="74" width="40" height="20" rx="10" fill="#EDE6FF" ${st(3)}/>` + T(50, 90, 16, "?", "#9A7BFF"))
    });
    // вывески кафе — после блюд: на вывеске картинка блюда
    Object.assign(I, {
      "みせ": shop("#FF9EC0", "みせ"),
      "ラーメンや": shop("#E8634A", "", "ラーメン"),
      "すしや": shop("#5A6E9E", "", "すし"),
      "うどんや": shop("#FFB347", "", "うどん"),
      "そばや": shop("#8E7562", "", "そば"),
      "ピザや": shop("#3FA86B", "", "ピザ"),
      "カレーや": shop("#E8A250", "", "カレー"),
      "コーヒーショップ": shop("#8B5A3C", "", "コーヒー")
    });
    Object.assign(I, {
      "じゃあ、わたし も いきます": `<rect x="6" y="8" width="88" height="84" rx="16" fill="#FFF3D6"/>` + mini("ラーメンや", 46, 30, 0.5) + person(28, 46, 15, { long: true, hair: "#C98E5A", shirt: "#AED8FF" }) +
        `<path d="M8 22 h30 a6 6 0 0 1 6 6 v8 a6 6 0 0 1 -6 6 h-18 l-6 6 v-6 h-6 a6 6 0 0 1 -6 -6 v-8 a6 6 0 0 1 6 -6 Z" fill="#fff" ${st(3)}/>` + heartS(23, 32, 0.6) + `<rect x="6" y="8" width="88" height="84" rx="16" fill="none" ${st()}/>`,
      "あそびに きて ください": `<rect x="6" y="8" width="88" height="84" rx="16" fill="#E8F6E2"/>` + hs(36, 54, 0.95) + person(74, 50, 13, { long: true, hair: "#5E3B2A", shirt: "#FFB0CD" }) +
        bar("M86 66 L92 50", "#FFE6D4", 4) + `<path d="M6 82 H94" stroke="#B9E6A8" stroke-width="6"/>` + heartS(60, 22, 0.9) + spark(84, 20, 5) + `<rect x="6" y="8" width="88" height="84" rx="16" fill="none" ${st()}/>`
    });
    // урок 7: герои (Сато, Кимура, Имаи) и четыре дома со стр. 73: большой/маленький, новый/старый
    const pt = (bg, inner) => `<circle cx="50" cy="50" r="46" fill="${bg}"/>` + inner;
    const oldH = (x, y, k) => hs(x, y, k, "#E6DCCF", "#B89A8A") + `<path d="M${x - 14 * k} ${y + 6 * k} l4 6 l-3 5 M${x + 12 * k} ${y + 4 * k} l-3 7" fill="none" ${st(2.4)}/>` +
      `<path d="M${x - 20 * k} ${y + 30 * k} q-6 -4 -4 -10 M${x + 20 * k} ${y + 30 * k} q6 -5 3 -11" fill="none" stroke="#8FCB78" stroke-width="3" stroke-linecap="round"/>`;
    const newH = (x, y, k) => hs(x, y, k, "#FFF6EC", "#FF7FA8") + `<rect x="${x + 9 * k}" y="${y + 6 * k}" width="${8 * k}" height="${8 * k}" rx="1.5" fill="#BFE6FF" ${st(2.4)}/><rect x="${x - 17 * k}" y="${y + 6 * k}" width="${8 * k}" height="${8 * k}" rx="1.5" fill="#BFE6FF" ${st(2.4)}/>` + spark(x + 26 * k, y - 14 * k, 4 + k * 2);
    const ground = `<path d="M10 84 H90" stroke="#B9E6A8" stroke-width="6" stroke-linecap="round"/>`;
    Object.assign(I, {
      "p:sato": pt("#FFE8F0", person(50, 42, 24, { long: true, hair: "#2E2630", shirt: "#FF9EBB", collar: "#fff" })),
      "p:kimura": pt("#E6F2FF", person(50, 42, 24, { hair: "#2E2630", shirt: "#7FB2E8", collar: "#fff", tie: "#E24A84" })),
      "p:imai": pt("#FFF3D6", person(50, 42, 24, { long: true, hair: "#8A5A3A", shirt: "#FFD27A", collar: "#fff" })),
      "h:a": ground + newH(50, 40, 1.45),
      "h:b": ground + oldH(50, 40, 1.45),
      "h:c": ground + newH(50, 56, 0.9),
      "h:d": ground + oldH(50, 56, 0.9)
    });
  }
  return { get: (w) => I[w], has: (w) => !!I[w], all: () => Object.keys(I) };
})();
if (typeof module !== "undefined") module.exports = WordIcons;
