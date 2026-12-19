"""Сборка: hiragana.html (тетрадь в Claude) и сайт в корне репозитория (приложение для телефона).
Запуск: python3 src/build.py   — VERSION в sw.js меняется сам при каждой сборке (дата и время, UTC).
Пишет в корень: index.html, sw.js, manifest.webmanifest, шрифты в fonts/, иконки из icons/ и licenses.txt."""
import json, os, shutil, time
os.chdir(os.path.dirname(os.path.abspath(__file__)))
OUT = '..'  # корень репозитория — оттуда GitHub Pages раздаёт сайт
rd = lambda f: open(f, encoding='utf-8').read()
t = rd('app_template.html')
parts = {'__KANA__': rd('kana2.json'), '__KATA__': rd('kata.json'), '__KANJI__': rd('kanji.json'), '__RECOG__': rd('recognizer.js'), '__STAB__': rd('stabilizer.js'),
         '__PUPPY__': rd('puppy.js'), '__ROOM__': rd('room.js'), '__ICONS__': rd('icons.js'), '__PICS__': rd('pics.js')}
def fill(tpl, pwa):
    out = tpl.replace('__IS_PWA__', 'true' if pwa else 'false', 1)
    for k, v in parts.items(): out = out.replace(k, v, 1)
    return out

# 1) тетрадь в Claude
art = fill(t, False)
open('hiragana.html', 'w', encoding='utf-8').write(art)

# 2) приложение
# Шрифты — отдельными файлами в fonts/ (а не base64 внутри index.html): страница меньше и быстрее разбирается,
# а сами шрифты service worker кладёт в кэш вместе со страницей, так что без сети всё работает.
FONT_FILES = [('Klee One', 600, 'klee-600.woff2'), ('Dela Gothic One', 400, 'dela-400.woff2')] + [('M PLUS Rounded 1c', w, f'mplus-{w}.woff2') for w in (400, 700, 800)]
def face(family, weight, file):
    return f'@font-face{{font-family:"{family}";font-weight:{weight};font-style:normal;font-display:swap;src:url(fonts/{file}) format("woff2");}}'
fonts = (''.join(f'<link rel="preload" href="fonts/{f}" as="font" type="font/woff2" crossorigin>' for _, _, f in FONT_FILES)
         + '<style>' + ''.join(face(*x) for x in FONT_FILES) + '</style>')
a = t.index('<!--FONTS-->'); b = t.index('<!--/FONTS-->') + len('<!--/FONTS-->')
pt = t[:a] + fonts + t[b:]
app = fill(pt, True)
split = app.index('<div class="wrap" id="app">')
head_extra = ('<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
  '<meta name="theme-color" content="#FFD9E6">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n'
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="Котомо">\n'
  '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<link rel="icon" type="image/png" href="icon-192.png">\n')
html = '<!doctype html>\n<html lang="ru">\n<head>\n' + head_extra + app[:split] + '\n</head>\n<body>\n' + app[split:] + '\n</body>\n</html>\n'
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(html)

manifest = {"name": "Котомо · ことも", "short_name": "Котомо", "start_url": "./", "scope": "./", "display": "standalone",
  "orientation": "portrait", "background_color": "#FFEDF3", "theme_color": "#FFD9E6", "lang": "ru",
  "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
open(f'{OUT}/manifest.webmanifest', 'w', encoding='utf-8').write(json.dumps(manifest, ensure_ascii=False, indent=2))

version = time.strftime('%Y%m%d-%H%M%S', time.gmtime())
sw = rd('sw_template.js').replace('__VERSION__', version).replace('__FONTS__', ', '.join(f'"./fonts/{f}"' for _, _, f in FONT_FILES))
open(f'{OUT}/sw.js', 'w', encoding='utf-8').write(sw)
for f in sorted(os.listdir('icons')): shutil.copyfile(f'icons/{f}', f'{OUT}/{f}')
os.makedirs(f'{OUT}/fonts', exist_ok=True)
for _, _, f in FONT_FILES: shutil.copyfile(f'fonts/{f}', f'{OUT}/fonts/{f}')
shutil.copyfile('licenses.txt', f'{OUT}/licenses.txt')
print('hiragana.html', len(art.encode()), '| index.html', len(html.encode()), '| версия', version)
