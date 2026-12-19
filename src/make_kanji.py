"""Кандзи для письма: эталоны AnimCJK (svgsJa) → src/kanji.json в формате kata.json.
Запуск: python3 src/make_kanji.py ПАПКА_С_SVG  (файлы вида 39770.svg — десятичный код знака).
Скачать: https://raw.githubusercontent.com/parsimonhi/animCJK/master/svgsJa/<код>.svg
Контуры (o) и медианы (m) — как есть, p — медиана первой части черты, 32 точки в поле 109, n — точка в 7.45 до начала черты (место цифры)."""
import json, math, os, re, sys
KANJI = "魚肉卵水一二三四五六七八九十百食飲"
K = 109 / 1024

def resample(pts, n=32):
    L = [0.0]
    for a, b in zip(pts, pts[1:]): L.append(L[-1] + math.dist(a, b))
    tot, out, j = L[-1], [], 0
    for k in range(n):
        t = tot * k / (n - 1)
        while j < len(L) - 2 and L[j + 1] < t: j += 1
        seg = (L[j + 1] - L[j]) or 1
        f = min(1, max(0, (t - L[j]) / seg))
        a, b = pts[j], pts[j + 1]
        out.append([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f])
    return out

def conv(svg):
    outl = dict(re.findall(r'<path id="z\d+d(\w+)" d="([^"]+)"', svg))
    meds = re.findall(r'clip-path="url\(#z\d+c(\w+)\)" d="([^"]+)"', svg)
    strokes = {}
    for cid, d in meds:
        num = re.match(r"\d+", cid).group()
        pts = [[float(x), float(y)] for x, y in re.findall(r"(-?[\d.]+)[ ,](-?[\d.]+)", d)]
        strokes.setdefault(num, []).append({"o": outl[cid], "m": " ".join(f"{x:g},{y:g}" for x, y in pts), "_pts": pts})
    res = []
    for num in sorted(strokes, key=int):
        parts = strokes[num]
        p = [[round(x * K, 1), round(y * K, 1)] for x, y in resample(parts[0]["_pts"])]
        dx, dy = p[1][0] - p[0][0], p[1][1] - p[0][1]; l = math.hypot(dx, dy) or 1
        n = [round(p[0][0] - 7.45 * dx / l, 1), round(p[0][1] - 7.45 * dy / l, 1)]
        res.append({"parts": [{"o": q["o"], "m": q["m"]} for q in parts], "p": p, "n": n})
    return res

if __name__ == "__main__":
    src = sys.argv[1]
    data = {c: conv(open(os.path.join(src, f"{ord(c)}.svg"), encoding="utf-8").read()) for c in KANJI}
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "kanji.json")
    open(out, "w", encoding="utf-8").write(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    print({c: len(v) for c, v in data.items()})
