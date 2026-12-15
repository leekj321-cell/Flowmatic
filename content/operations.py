"""Build three localized, read-only operations examples. No production data."""
from html import escape as e
from pathlib import Path
import json

# Rechecks per 100 records and person-minutes per recheck, before and after.
# The homepage and the adjustable comparison use the very same assumptions.
RECHECK_EXAMPLES = ((12, 30, 6, 20), (10, 45, 5, 30))

def messages(lang):
    result = {}
    col = ('ko', 'en', 'ar').index(lang)
    for line in Path(__file__).with_suffix('.txt').read_text(encoding='utf-8').splitlines():
        if not line or line.startswith('#'):
            continue
        key, *values = line.split('|')
        assert len(values) == 3 and all(values) and key not in result, key
        result[key] = values[col]
    result['examples'] = RECHECK_EXAMPLES
    return result

def build_operations(root, lang, release):
    m = messages(lang)
    folder = root / lang / 'operations'
    folder.mkdir(exist_ok=True)
    title = e(m['title'])
    brand = 'ko-horizontal.png' if lang=='ko' else 'global-horizontal.svg'
    route = 'en&amp;from=ar' if lang=='ar' else lang
    links = ''.join(f'<a href="/{loc}/operations/" data-locale="{loc}" lang="{loc}" hreflang="{loc}" aria-current="{"page" if loc==lang else "false"}">{tag}</a>' for loc,tag in (('ko','KO'),('en','EN'),('ar','عربي')))
    tabs = ''.join(f'<a href="#{k}" data-pane="{k}"><bdi>0{i+1}</bdi> {e(m[k])}</a>' for i,k in enumerate(('brief','tasks','improve')))
    data = json.dumps(m,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    html = f'''<!doctype html>
<html lang="{lang}" dir="{'rtl' if lang=='ar' else 'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Flowmatic Factory OS</title><meta name="description" content="{e(m['desc'])}">
<meta name="flowmatic-release" content="{release}"><link rel="canonical" href="https://flowmatic-os.com/{lang}/operations/">
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/operations-demo.css?v={release}">
<script src="/operations-demo.js?v={release}" defer></script></head>
<body><header class="top"><div class="wrap">
<a href="/{lang}/#team-tasks"><img class="logo" src="/assets/branding/canonical/flowmatic-ci-{brand}" alt="Flowmatic"></a>
<div class="languages" dir="ltr">{links}</div></div></header>
<main class="wrap">
<div class="apart context"><a href="/{lang}/#team-tasks">{e(m['home'])}</a><span>{e(m['sim'])}</span></div>
<div class="title"><h1>{title}</h1><button class="btn white" id="reset" hidden>{e(m['reset'])}</button></div>
<nav class="modes" aria-label="{title}">{tabs}</nav>
<div id="screen"><p>{e(m['desc'])}</p><p class="sub">{e(m['fallback'])}</p></div>
<div class="end"><a href="/workflow-map/?lang={route}#team-tasks">{e(m['map'])} ↗</a><a href="/{lang}/#contact">{e(m['contact'])} ↗</a></div>
<footer><b>{e(m['now'])}</b> · {e(m['scope'])}</footer>
</main>
<script type="application/json" id="copy">{data}</script></body></html>
'''
    (folder / 'index.html').write_text(html,encoding='utf-8',newline='\n')
