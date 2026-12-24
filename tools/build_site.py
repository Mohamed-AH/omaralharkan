"""Write the deployable site to _site/: one real HTML page per address (no # in any URL), each with its own
title, description, canonical link and pre-rendered content for search engines, plus sitemap.xml and robots.txt.
app.js takes over in the browser and moves between pages without reloading (so the player keeps playing).

Usage: python3 -I tools/build_site.py [--out _site]
Canonical address: SITE_URL (default https://omaralharkan.com/).
"""
import json, os, re, shutil, sys, html
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else os.path.join(ROOT, '_site')
SITE = os.environ.get('SITE_URL', 'https://omaralharkan.com/').rstrip('/') + '/'
VERIFY = os.environ.get('GSC_VERIFICATION', '').strip()
C = json.load(open(os.path.join(ROOT, 'data', 'catalog.json'), encoding='utf-8'))
TPL = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
AR = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')
e = lambda s: html.escape(str(s), quote=True)
NAME = 'دروس الشيخ عمر بن حمد الحركان'

def dars(n):
    r = n % 100
    return 'درس واحد' if n == 1 else 'درسان' if n == 2 else f'{str(n).translate(AR)} درس' if r in (0, 1, 2) else f'{str(n).translate(AR)} دروس' if r <= 10 else f'{str(n).translate(AR)} درساً'

def hdate(iso):
    return iso.replace('-', '/').translate(AR) + 'م' if iso else ''

def video(l, b):
    m, sec = divmod(l[3] or 0, 60); h, m = divmod(m, 60)
    v = {'@type': 'VideoObject', 'name': f'{b["title"]}: ' + (l[2] or 'الدرس ' + str(l[1]).translate(AR)),
         'description': f'{b["title"]}، الدرس {str(l[1]).translate(AR)}، لفضيلة الشيخ عمر بن حمد الحركان.',
         'thumbnailUrl': f'https://i.ytimg.com/vi/{l[0]}/hqdefault.jpg', 'embedUrl': f'https://www.youtube-nocookie.com/embed/{l[0]}',
         'url': f'https://www.youtube.com/watch?v={l[0]}', 'inLanguage': 'ar'}
    if l[4]: v['uploadDate'] = l[4]
    if l[3]: v['duration'] = f'PT{h}H{m}M{sec}S'
    return v

def page(path, title, desc, hero, body, index=True, img='site', ld=None):
    url = SITE + path
    head = (f'<link rel="canonical" href="{e(url)}">\n<meta property="og:type" content="website">\n<meta property="og:title" content="{e(title)}">\n'
            f'<meta property="og:description" content="{e(desc)}">\n<meta property="og:url" content="{e(url)}">\n<meta property="og:locale" content="ar_SA">\n'
            + f'<meta property="og:image" content="{SITE}og/{img}.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
            + '<meta name="twitter:card" content="summary_large_image">\n'
            + ('<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>\n' if ld else '')
            + ('' if index else '<meta name="robots" content="noindex,follow">\n')
            + (f'<meta name="google-site-verification" content="{e(VERIFY)}">\n' if VERIFY else ''))
    s = TPL.replace('<title>دروس الشيخ عمر بن حمد الحركان</title>', f'<title>{e(title)}</title>')
    s = re.sub(r'<meta name="description" content="[^"]*">', lambda m: f'<meta name="description" content="{e(desc)}">', s, count=1)
    s = s.replace('</head>', head + '</head>', 1)
    s = s.replace('<div id="heroSlot"></div>', f'<div id="heroSlot">{hero}</div>', 1)
    s = s.replace('<span id="updated"></span>', f'<span id="updated">{e(hdate(C["updated"]))}</span>', 1)
    s = s.replace('<main id="main" class="wrap" tabindex="-1"></main>', f'<main id="main" class="wrap" tabindex="-1">{body}</main>', 1)
    d = os.path.join(OUT, path)
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(s)
    return url

if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)
urls = []

# home: the library at a glance, counted from the catalog (app.js counts the same way)
def tamyiz(n, few, many, sing):
    r = n % 100
    return sing if r <= 2 else few if r <= 10 else many
grp = lambda n: f'{n:,}'.replace(',', '٬').translate(AR)
LS = [l for b in C['books'] for x in b['exps'] for l in x['lessons']]
HRS = sum(l[3] or 0 for l in LS) // 3600
f = lambda n, w: f'<span><b>{grp(n)}</b> {w}</span>'
STATS = (f'<div class="stats"><a href="/lessons/">{f(len(LS), tamyiz(len(LS), "دروس", "درساً", "درس"))}</a>'
         f'{f(HRS, tamyiz(HRS, "ساعات", "ساعة", "ساعة"))}{f(len(C["books"]), tamyiz(len(C["books"]), "شروح وسلاسل", "شرحاً وسلسلة", "شرح وسلسلة"))}</div>')
cards = ''.join(f'<li><a href="/book/{b["id"]}/">{e(b["title"])}</a> ({dars(b["count"])})</li>' for b in C['books'])
urls.append(page('', NAME, 'شروح المتون العلمية لفضيلة الشيخ عمر بن حمد الحركان: كتاب التوحيد، صحيح البخاري، شرح السنة للبربهاري، الرحيق المختوم وغيرها، مرتبة كتاباً كتاباً مع الاستماع والمتابعة.',
                 f'<div class="hero"><div class="who"><small>دروس فضيلة الشيخ</small><h1>عمر بن حَمَد الحَرْكان</h1>{STATS}</div></div>',
                 f'<section class="block"><h2>الشروح</h2><ul>{cards}</ul></section>',
                 ld={'@context': 'https://schema.org', '@graph': [
                     {'@type': 'WebSite', 'name': NAME, 'url': SITE, 'inLanguage': 'ar',
                      'potentialAction': {'@type': 'SearchAction', 'target': SITE + 'lessons/?q={q}', 'query-input': 'required name=q'}},
                     {'@type': 'Person', 'name': 'عمر بن حمد الحركان', 'sameAs': [C['channel']]}]}))

# one page per book, and per explanation when a book was explained more than once
for b in C['books']:
    for ei, x in enumerate(b['exps']):
        path = f'book/{b["id"]}/' + (f'{ei + 1}/' if ei else '')
        label = f' ({x["label"]})' if x['label'] else ''
        lis = ''.join(f'<li>{str(l[1]).translate(AR)}. <a href="https://www.youtube.com/watch?v={l[0]}" rel="noopener">{e(l[2] or "الدرس " + str(l[1]).translate(AR))}</a></li>' for l in x['lessons'])
        topics = '، '.join(l[2] for l in x['lessons'][-6:] if l[2])
        desc = f'{b["title"]}{label}: {dars(len(x["lessons"]))} لفضيلة الشيخ عمر بن حمد الحركان' + (f'، منها: {topics}' if topics else '') + '.'
        urls.append(page(path, f'{b["title"]}{label} | {NAME}', desc[:300],
                         f'<div class="sub-hero"><div class="k">{e(b["cat"])}</div><h1>{e(b["title"])}</h1>' + (f'<div class="a">{e(b["author"])}</div>' if b['author'] else '') + '</div>',
                         f'<div class="panel"><ol class="lessons">{lis}</ol></div>',
                         img=b['id'] if os.path.exists(os.path.join(ROOT, 'og', b['id'] + '.jpg')) else 'site',
                         ld={'@context': 'https://schema.org', '@type': 'ItemList', 'name': f'{b["title"]}{label}', 'numberOfItems': len(x['lessons']),
                             'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'item': video(l, b)} for i, l in enumerate(x['lessons'][:100])]}))

BY = {b['id']: b for b in C['books']}
recent = sorted(((l, b) for b in C['books'] for x in b['exps'] for l in x['lessons']), key=lambda t: t[0][4], reverse=True)[:30]
lis = ''.join(f'<li><a href="https://www.youtube.com/watch?v={l[0]}" rel="noopener">{e(l[2] or "الدرس " + str(l[1]).translate(AR))}</a> (<a href="/book/{b["id"]}/">{e(b["title"])}</a>)</li>' for l, b in recent)
urls.append(page('lessons/', f'كل الدروس | {NAME}', 'جميع دروس الشيخ عمر بن حمد الحركان مع البحث والتصفية حسب الفن والكتاب والسنة والمدة.',
                 f'<div class="sub-hero"><div class="k">كل الدروس</div><h1>جميع الدروس</h1></div>',
                 f'<div class="panel"><h2>أحدث الدروس</h2><ol class="lessons">{lis}</ol></div>'))
page('search/', f'البحث | {NAME}', 'ابحث في دروس الشيخ عمر بن حمد الحركان.', '', '', index=False)
page('mine/', f'ما أتابعه | {NAME}', 'الدروس التي تتابعها على هذا الجهاز.', '', '', index=False)
nf = TPL.replace('<title>دروس الشيخ عمر بن حمد الحركان</title>', f'<title>الصفحة غير موجودة | {NAME}</title>').replace('</head>', '<meta name="robots" content="noindex">\n</head>', 1)
open(os.path.join(OUT, '404.html'), 'w', encoding='utf-8').write(nf)

for d in ('og', 'icons', 'stats'):  # stats/: the admins' analytics page (its data comes from functions/api/admin)
    if os.path.isdir(os.path.join(ROOT, d)): shutil.copytree(os.path.join(ROOT, d), os.path.join(OUT, d))
for f in ('styles.css', 'app.js', 'feed.xml', '_headers', 'manifest.webmanifest', 'favicon.ico', 'favicon.svg', 'apple-touch-icon.png'):
    shutil.copy(os.path.join(ROOT, f), OUT)
# Lesson scenes: visuals/<video id>.html + visuals/<video id>.js. Each page is served at /visuals/<id>/ (a folder, so the
# address and its ?embed work the same locally and on Cloudflare Pages), and the ids go into the catalog as "visuals"
# ({id: [[start second, scene title], …]}) so the player shows «المشاهد» for those lessons. Nothing to edit by hand: add the two files and push.
scenes, vd = {}, os.path.join(ROOT, 'visuals')
if os.path.isdir(vd):
    ids = {l[0] for b in C['books'] for x in b['exps'] for l in x['lessons']}
    for f in sorted(os.listdir(vd)):
        vid, ext = os.path.splitext(f)
        if ext != '.html': continue
        js = os.path.join(vd, vid + '.js')
        if not os.path.exists(js): print(f'visuals: {f} has no {vid}.js next to it, skipped'); continue
        page_html, code = open(os.path.join(vd, f), encoding='utf-8').read(), open(js, encoding='utf-8').read()
        if f'/visuals/{vid}.js' not in page_html: print(f'visuals: {f} does not load /visuals/{vid}.js, skipped'); continue
        # older Safari (iOS 15, e.g. iPhone 7) has no container units: route them through --cq, which visuals/kit.js sets
        page_html = re.sub(r'(?<![\w.-])(\d*\.?\d+)cqw\b', r'calc(\1 * var(--cq, 1cqw))', page_html)
        boxes = ','.join(sorted({sel.strip() for m in re.finditer(r'([^{}]+)\{[^}]*container-type', page_html) for sel in m.group(1).split(',')})) or '#stage'
        page_html = page_html.replace(f'<script src="/visuals/{vid}.js">', f'<script src="/visuals/kit.js" data-containers="{html.escape(boxes)}"></script>\n<script src="/visuals/{vid}.js">', 1)
        page_html = page_html.replace('</head>', '<link rel="stylesheet" href="/visuals/kit.css">\n</head>', 1)  # after the page's own styles
        os.makedirs(os.path.join(OUT, 'visuals', vid))
        open(os.path.join(OUT, 'visuals', vid, 'index.html'), 'w', encoding='utf-8').write(page_html)
        # Safari 15 and older (iPhone 7) lose block-level consts inside functions declared in a block ("Can't find
        # variable"), so a script written as one { … } block runs inside a function instead
        body = code.strip()
        if body.startswith('{') and body.endswith('}'): body = body[1:-1]
        open(os.path.join(OUT, 'visuals', vid + '.js'), 'w', encoding='utf-8').write('(function () {\n' + body + '\n})();\n')
        # the scene list (start second, title) becomes chapters in the player and under the lesson's row
        if vid in ids: scenes[vid] = [[int(c), t] for t, c in re.findall(r"\{\s*t\s*:\s*'((?:[^'\\]|\\.)*)'\s*,\s*c\s*:\s*(\d+)", code)]
        else: print(f'visuals: {vid} is not a lesson in the catalog; its page is published but no lesson links to it')
    for f in ('kit.js', 'kit.css'): shutil.copy(os.path.join(vd, f), os.path.join(OUT, 'visuals'))
    print(f'visuals: scenes for {len(scenes)} lesson(s)')
os.makedirs(os.path.join(OUT, 'data'))
json.dump({**C, 'visuals': scenes}, open(os.path.join(OUT, 'data', 'catalog.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
open(os.path.join(OUT, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\nDisallow: /search/\nDisallow: /mine/\nDisallow: /visuals/\nDisallow: /stats/\nSitemap: {SITE}sitemap.xml\n')
last = {b['id']: b['last'] for b in C['books']}
sm = ''.join(f'<url><loc>{e(u)}</loc>' + (f'<lastmod>{last.get(u[len(SITE):].split("/")[1] if "/book/" in u else "", C["updated"]) or C["updated"]}</lastmod>') + '</url>' for u in urls)
open(os.path.join(OUT, 'sitemap.xml'), 'w', encoding='utf-8').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{sm}</urlset>\n')
print(f'{len(urls)} pages in sitemap, written to {OUT}')
