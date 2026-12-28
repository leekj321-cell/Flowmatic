"""Deterministic compact product homepage for the 2026-12-01 owner request.

The canonical build entry point is retained. Actual product media is selected
explicitly; the retired investor-scroll layout is no longer regenerated.
"""
from __future__ import annotations
import json
import sys
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from content import cowork
from content.product_home import BOOKING_PAGE, COPY, RELEASE, ORDER_FLOW, ORDER_SAVINGS
from content.workforce import COPY as WORKFORCE, SCREEN as WORKFORCE_SCREEN
from content.operations import build_operations, RECHECK_EXAMPLES
from content.product_tour import COPY as TOUR_COPY, MEDIA, MOVIE

FEATURE_IDS = ('process', 'nc', 'fixture', 'logistics', 'scada', 'quality')
KO_MOVIE = 'Flowmatic_Product_Tour_KO_20261201_Master.mp4'


def e(value):
    return escape(str(value), quote=True)


def arrow():
    return '<span aria-hidden="true">↗</span>'


def order_example(lang):
    copy = dict(ORDER_FLOW[lang], savings=ORDER_SAVINGS)
    labels = json.dumps(copy, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    tabs = ''.join(
        f'<button type="button" data-order-step="{step}" aria-controls="order-flow-diagram order-story order-hours" '
        f'aria-pressed="{"true" if not i else "false"}"><bdi class="tab-index">0{i+1}</bdi>{e(label)}</button>'
        for i, (step, label) in enumerate(zip((0, 1, 2), copy['tabs'])))
    scenes = ''.join(
        f'<button type="button" data-video-time="{sec}" class="text-link">'
        f'<bdi>{sec // 60:02}:{sec % 60:02}</bdi> {e(label)}</button>'
        for sec, label in zip((22, 74, 99), copy['links']))
    full = {'ko': 'ko', 'en': 'en', 'ar': 'en&amp;from=ar'}[lang]
    return f"""<section class="order-example" id="workflow" aria-labelledby="order-heading">
<div class="section-heading">
<div><p class="eyebrow"><span aria-hidden="true" class="brand-square"></span>{e(copy['badge'])}</p><h2 id="order-heading">{e(copy['heading'])}</h2></div>
<p>{e(copy['lead'])}</p></div>
<p class="order-summary">{e(copy['nojs'])}</p>
<article class="feature-workspace order-board" hidden>
<div class="order-control"><div class="order-options" role="group" aria-label="{e(copy['select'])}">{tabs}</div>
<button type="button" class="order-play"></button></div>
<div class="order-hours" id="order-hours" role="group" aria-label="{e(copy['scale'])}">
<div class="order-pair"><div><span></span><bdi></bdi></div><div><span></span><bdi></bdi></div></div>
<div class="order-bar" aria-hidden="true"><i></i></div></div>
<div id="order-story" aria-live="off" aria-atomic="true"></div>
<div class="order-metrics">
<div class="order-legend"><span><i></i>{e(copy['key'][0])}</span><span><i></i>{e(copy['key'][1])}</span></div>
<div class="order-totals"><div>{e(copy['counts'][0])}<bdi></bdi></div><div>{e(copy['counts'][1])}<bdi></bdi></div></div>
</div>
<figure class="order-frame"><svg id="order-flow-diagram" role="img" aria-labelledby="order-narration" xmlns="http://www.w3.org/2000/svg"></svg>
<figcaption class="order-description" id="order-narration"></figcaption></figure>
<div class="order-annotation">
<button type="button" class="text-link order-share" aria-controls="order-flow-diagram order-story" aria-pressed="false">{e(copy['combine'])}</button>
<label class="order-alternative"><input type="checkbox" autocomplete="off"><span>{e(copy['toggle'])}</span></label></div>
</article>
<div class="order-foot"><p class="order-boundary">{e(cowork.copy(lang)['scopes'])}</p>
<details class="order-basis"><summary>{e(copy['basis'])}</summary><p>{e(copy['method'])}</p><p>{e(copy['limit'])}</p></details></div>
<div class="order-evidence">
<div class="order-reel" hidden><span>{e(copy['details'])}</span>{scenes}</div>
<div class="order-next"><a class="text-link" href="/workflow-map/?lang={full}" hreflang="{'ko' if lang=='ko' else 'en'}">{e(copy['full'])} {arrow()}</a>
<a class="text-link" href="/workflow-map/?lang={full}#capacity">{e(WORKFORCE[lang]['compare'])} {arrow()}</a>
<a class="text-link secondary-link" href="#contact">{e(copy['pilot'])} <span aria-hidden="true">↓</span></a></div></div>
<script id="order-strings" type="application/json">{labels}</script>
</section>"""


def system_gap_example(c):
    """Counterfactual nominal transfer at fixed volume and effort. No HR or savings data."""
    before, minutes, after, revised = RECHECK_EXAMPLES[0]
    cases = [(before, minutes), (before, minutes), (after, revised)]
    scale = max(count * duration for count, duration in cases) or 1
    rows = []
    for name, (count, duration) in zip(c['variants'], cases):
        total = count * duration
        rows.append(f'''<li data-person-minutes="{total}">
<span><b>{e(name)}</b><small><bdi>{count}</bdi>{e(c['countUnit'])} × <bdi>{duration}</bdi>{e(c['timeUnit'])}</small></span>
<span class="wf-track" aria-hidden="true"><i style="width:{100*total/scale:.4f}%"></i></span>
<strong><bdi>{total/60:g}</bdi> {e(c['units'])}</strong></li>''')
    return f'''<div class="wf-scenario" id="wf-gap">
<div class="wf-request"><div><h3>{e(c['problem'])}</h3><p>{e(c['cause'])}</p></div></div>
<div class="wf-results"><h3>{e(c['metric'])}</h3><ul>{''.join(rows)}</ul><p class="wf-equation">{e(c['basis'])}</p></div>
</div>'''


def workforce_example(lang):
    """Expose the inputs and three states as static HTML, then enhance playback."""
    b = cowork.copy(lang)
    c = WORKFORCE[lang]
    route = {'ko':'ko','en':'en','ar':'en&amp;from=ar'}[lang]
    labels = ''.join(f'<button type="button" data-wf-step="{i}" aria-pressed="{str(i==0).lower()}" aria-controls="wf-card-{i}">{e(t)}</button>' for i,t in enumerate(c['steps']))
    parts = []
    for phase, values in enumerate(((('75% → 125%',125),('50% → 75%',75)),(('37.5% → 87.5%',87.5),('50% → 75%',75)),(('80%',80),('20%',20),('0%',0)))):
        rows = []
        for i,(value,amount) in enumerate(values):
            width = amount if phase==2 else amount / 1.5
            rows.append(f'''<li><span><b>{e(c['people'][i])}</b><small>{e(c['rows'][phase][i])}</small></span>
<span class="wf-track" aria-hidden="true"><i style="width:{width:.4f}%"></i></span>
<bdi dir="ltr" class="wf-val">{value}</bdi></li>''')
        parts.append(f'''<div class="wf-view" id="wf-card-{phase}"><h3>{e(c['labels'][phase])}</h3>
<ul>{''.join(rows)}</ul><p>{e(c['message'][phase])}</p></div>''')
    demos=''.join(f'<a href="/{lang}/operations/#{key}"><span>{e(label)}</span>{arrow()}</a>' for label,key in zip(c['go'],('brief','tasks','improve')))
    modes = [(2,'cw-supply'), (3,'cw-capacity'), (0,'wf-gap'), (1,'wf-assignment')]
    switch = ''.join(f'<button type="button" data-wf-case="{i}" aria-controls="{target}" aria-pressed="{str(i==2).lower()}">{e(label)}</button>'
                     for (i,target),label in zip(modes,b['tabs'].split('/')))
    return f'''<section class="workforce" id="team-tasks" aria-labelledby="wf-title" data-stage="0">
<span id="co-work" class="anchor-alias" aria-hidden="true"></span><span id="workforce" class="anchor-alias" aria-hidden="true"></span>
<div class="section-heading"><div><p class="eyebrow"><span class="brand-square" aria-hidden="true"></span><bdi>07　Co-work</bdi> · {e(c['badge'])}</p><h2 id="wf-title">{e(c['heading'])}</h2></div><p>{e(b['intro'])}</p></div>
<div class="wf-demo">
<div class="wf-switch" role="group" aria-label="{e(c['switchName'])}" hidden>{switch}</div>
{cowork.supply(lang)}
{cowork.capacity(lang)}
{system_gap_example(c)}
<div class="wf-scenario" id="wf-assignment">
<div class="wf-request"><div><p>{e(c['route'])}</p><h3>{e(c['task'])}</h3></div>
<div><p>{e(c['effort'])}</p><strong><bdi>6</bdi> {e(c['units'])}</strong></div><small>{e(c['detail'])}</small></div>
<div class="wf-body"><div class="wf-controls" role="group" aria-label="{e(c['nav'])}" hidden>{labels}
<button type="button" class="wf-play" data-play="{e(c['play'][0])}" data-pause="{e(c['play'][1])}" data-repeat="{e(c['play'][2])}"><span aria-hidden="true">▶</span></button></div>
<div id="wf-example" aria-live="off">{''.join(parts)}</div></div>
</div>
<div class="wf-actions">{demos}</div></div>
<div class="wf-footer"><span>{e(c['scope'])}</span><div>
<a class="text-link" href="{WORKFORCE_SCREEN}" target="_blank" rel="noopener">{e(c['proof'])} {arrow()}</a>
<a class="text-link" href="/workflow-map/?lang={route}#team-tasks">{e(c['map'])} {arrow()}</a></div></div>
</section>'''


def meeting_options(lang):
    meeting = COPY[lang]['meeting']
    contact = COPY[lang]['contact']
    return f'''<div class="meeting-options" id="meetings">
<h3>{e(meeting['title'])}</h3>
<a class="meeting-choice" href="{e(BOOKING_PAGE)}?hl={lang}" target="_blank" rel="noopener noreferrer">
<span><strong><bdi>Google Meet</bdi></strong><small>{e(meeting['book'])}</small></span>{arrow()}</a>
<details id="voov"><summary class="meeting-choice">
<span><strong><bdi>VooV Meeting</bdi> · <bdi lang="zh-Hans">腾讯会议</bdi></strong><small>{e(meeting['request'])}</small></span>
<span class="meeting-chevron" aria-hidden="true">↓</span></summary>
<form action="https://formspree.io/f/xojgorkl" method="post" data-meeting-request data-sending="{e(contact['sending'])}" data-success="{e(meeting['success'])}" data-failed="{e(contact['error'])}">
<input type="hidden" name="language" value="{lang}"><input type="hidden" name="_subject" value="Flowmatic VooV meeting request">
<input type="hidden" name="platform" value="VooV Meeting">
<p class="meeting-hours" id="meeting-hours">{e(meeting['hours'])}</p>
<div class="form-row"><div><label for="meeting-name">{e(contact['company'])}</label><input id="meeting-name" name="name" autocomplete="section-meeting organization" maxlength="180" required></div>
<div><label for="meeting-email">{e(contact['email'])}</label><input id="meeting-email" name="email" type="email" dir="ltr" autocomplete="section-meeting email" maxlength="254" required></div></div>
<label for="meeting-time">{e(meeting['when'])}</label><input id="meeting-time" name="preferred_time_and_zone" aria-describedby="meeting-hours" maxlength="240" required>
<label for="meeting-topic">{e(meeting['topic'])}</label><input id="meeting-topic" name="topic" maxlength="400">
<div class="honeypot" aria-hidden="true"><label for="meeting-website">Website</label><input id="meeting-website" name="_gotcha" tabindex="-1" autocomplete="off"></div>
<button class="btn btn-primary" type="submit">{e(meeting['submit'])}{arrow()}</button>
<p class="meeting-status" role="status" aria-live="polite"></p>
<a class="text-link" href="mailto:contact@flowmatic-os.com?subject=Flowmatic%20VooV%20meeting%20request">{e(meeting['email'])} {arrow()}</a>
</form></details></div>'''


def build_home(lang):
    c = COPY[lang]
    hero, product, resources = c['hero'], c['product'], c['resources']
    pilot, contact, ui = c['pilot'], c['contact'], c['ui']
    features = c['features']
    assert tuple(f['id'] for f in features) == FEATURE_IDS, lang
    movie = MEDIA + (KO_MOVIE if lang == 'ko' else MOVIE)
    poster = '/media/product-20261201/poster-ko.jpg' if lang == 'ko' else MEDIA + 'poster-v28.jpg'
    logo = 'flowmatic-ci-ko-horizontal.png' if lang == 'ko' else 'flowmatic-ci-global-horizontal.svg'
    nav = ''.join(f'<a href="#{e(target)}">{e(label)}</a>' for target, label in c['nav'])
    locales = ''.join(
        f'<a href="/{code}/" lang="{code}" hreflang="{code}" data-lang-link="{code}"'
        f'{" aria-current=page" if code == lang else ""}>{label}</a>'
        for code, label in [('ko', '한국어'), ('en', 'EN'), ('ar', 'العربية')])
    # Korean master already contains localized captions. Avoid a duplicate layer.
    tracks = '' if lang == 'ko' else (
        f'<track kind="captions" srclang="en" label="English" '
        f'src="{MEDIA}captions-en-v28-quality-20261126.vtt" default>')
    chapters = ''.join(
        f'<button type="button" data-video-time="{time}" data-chapter>'
        f'<bdi>{e(clock)}</bdi><span>{e(label)}</span></button>'
        for clock, time, label, _ in TOUR_COPY[lang]['chapters'])
    tabs = ''.join(
        f'<button type="button" role="tab" id="tab-{f["id"]}" data-feature="{f["id"]}" '
        f'aria-controls="panel-{f["id"]}" aria-selected="{"true" if i == 0 else "false"}">'
        f'<span class="tab-index" aria-hidden="true">{i+1:02}</span>{e(f["tab"])}</button>'
        for i, f in enumerate(features))
    panels, evidence = [], []
    for i, f in enumerate(features):
        key = f['id']
        src = f'/media/product-20261201/{key}.jpg'
        evidence.append({'id': key, 'src': src, 'alt': f['alt'],
                         'label': f['tab'], 'caption': f['caption'], 'boundary': f['scope']})
        outputs = ''.join(f'<li>{e(item)}</li>' for item in f['outputs'])
        panels.append(f'''<article class="feature-panel{' is-active' if i == 0 else ''}" id="panel-{key}"
role="tabpanel" aria-labelledby="tab-{key}" tabindex="0">
<div class="feature-copy"><p class="feature-number"><bdi>{i+1:02} / 06</bdi><span>{e(f['tab'])}</span></p>
<h3>{e(f['title'])}</h3><p class="feature-body">{e(f['body'])}</p><ul class="feature-outputs">{outputs}</ul>
<div class="feature-actions"><button class="text-link" type="button" data-video-time="{f['time']}">{e(ui['watchScene'])} {arrow()}</button>
<a class="text-link secondary-link" href="{e(f['linkPath'])}">{e(f['linkLabel'])} {arrow()}</a></div>
</div>
<figure class="feature-figure"><button type="button" class="image-open" data-open-shot="{key}" aria-label="{e(ui['zoom'] + ' · ' + f['tab'])}">
<img src="{src}" alt="{e(f['alt'])}" width="1600" height="1000" loading="lazy" decoding="async"><span class="zoom-label" aria-hidden="true">{e(ui['zoom'])} ↗</span></button>
<figcaption>{e(f['caption'])}</figcaption></figure></article>''')
    resource_cards = []
    for item in resources['items']:
        pdf = item['path'].lower().endswith('.pdf')
        attrs = ' target="_blank" rel="noopener"' if pdf else ''
        resource_cards.append(f'''<a class="resource-card" href="{e(item['path'])}"{attrs}>
<span class="resource-type">{'PDF' if pdf else 'WEB'} <span aria-hidden="true">↗</span></span>
<h3>{e(item['title'])}</h3><p>{e(item['body'])}</p><span class="resource-action">{e(item['label'])}</span></a>''')
    pilot_steps = ''.join(
        f'<li><span class="step-number">{i+1:02}</span><div><h3>{e(title)}</h3><p>{e(body)}</p></div></li>'
        for i, (title, body) in enumerate(pilot['steps']))
    resource_eyebrow = {'ko': '소개자료 · 적용 현황', 'en': 'Resources · Adoption', 'ar': 'المواد التعريفية · التبني'}[lang]
    adoption_label = {'ko': '채택 · 인계 준비', 'en': 'Selected · Handover in preparation', 'ar': 'تم الاختيار · جارٍ إعداد التسليم'}[lang]
    # Previously shared fragment URLs and links from detail routes remain useful.
    aliases = ''.join(f'<span id="{key}" class="anchor-alias"></span>' for key in ['proof', 'products', 'demos', 'journey', 'problem'])
    html = f'''<!doctype html>
<html lang="{lang}" dir="{'rtl' if lang == 'ar' else 'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{e(c['meta']['description'])}"><meta name="color-scheme" content="light">
<meta name="flowmatic-release" content="{RELEASE}"><title>{e(c['meta']['title'])}</title>
<link rel="canonical" href="https://flowmatic-os.com/{lang}/">
{''.join(f'<link rel="alternate" hreflang="{code}" href="https://flowmatic-os.com/{code}/">' for code in COPY)}
<link rel="alternate" hreflang="x-default" href="https://flowmatic-os.com/ko/">
<meta property="og:title" content="{e(c['meta']['title'])}"><meta property="og:description" content="{e(c['meta']['description'])}">
<meta property="og:image" content="https://flowmatic-os.com{poster}"><meta property="og:type" content="website">
<meta property="og:locale" content="{'ko_KR' if lang == 'ko' else 'en_US' if lang == 'en' else 'ar_SA'}">
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/flowmatic-home.css?v={RELEASE}">
<link rel="stylesheet" href="/order-flow.css?v={RELEASE}">
<link rel="stylesheet" href="/workforce.css?v={RELEASE}">
<script src="/workforce.js?v={RELEASE}" defer></script>
<link rel="stylesheet" href="/cowork.css?v={RELEASE}">
<script src="/cowork.js?v={RELEASE}" defer></script>
<script src="/investor-home.js?v={RELEASE}" defer></script>
<script src="/order-flow.js?v={RELEASE}" defer></script></head>
<body><a class="skip" href="#main">{e(ui['skip'])}</a>
<header class="site-header"><div class="wrap navigation-wrap"><a class="brand" href="/{lang}/" aria-label="Flowmatic">
<img src="/assets/branding/canonical/{logo}" alt="Flowmatic" width="220" decoding="async"></a>
<button type="button" class="menu-toggle" id="menu-toggle" aria-controls="navigation" aria-expanded="false">{e(ui['menu'])}<span aria-hidden="true">☰</span></button>
<nav class="nav-links" id="navigation" aria-label="{e(ui['menu'])}">{nav}<div class="lang-switcher">{locales}</div></nav></div></header>
<main id="main">
<section class="hero wrap" id="hero" aria-labelledby="hero-title"><div class="hero-grid">
<div class="hero-copy"><p class="eyebrow"><span class="brand-square" aria-hidden="true"></span>{e(hero['kicker'])}</p>
<h1 id="hero-title">{''.join(f'<span>{e(line)}</span>' for line in hero['h1'])}</h1>
<p class="hero-lead">{e(hero['lead'])}</p>
<div class="actions"><a class="btn btn-primary" href="#product">{e(hero['primary'])}<span aria-hidden="true">↓</span></a><a class="btn" href="#meetings">{e(hero['secondary'])}<span aria-hidden="true">↓</span></a></div>
<p class="hero-audience">{e(pilot['audience'])}</p></div>
<figure class="film-card" id="product-demo"><div class="film-heading"><span>{e(hero['filmTitle'])}</span><bdi>02:35</bdi></div>
<video id="product-film" controls playsinline preload="none" poster="{poster}" aria-label="{e(hero['filmTitle'])}" width="1920" height="{1320 if lang == 'ko' else 1200}">
<source src="{movie}" type="video/mp4">{tracks}<a href="{movie}">{e(hero['filmTitle'])}</a></video>
<figcaption><span class="film-meta">{e(hero['filmMeta'])}</span><p>{e(hero['filmNote'])}</p></figcaption>
<details class="video-chapters"><summary>{e(hero['chapterLabel'])}<span aria-hidden="true">+</span></summary><div class="chapter-grid">{chapters}</div></details></figure>
</div></section>
<section class="product-section" id="product" aria-labelledby="product-title">{aliases}<div class="wrap">
<div class="section-heading"><div><p class="eyebrow">{e(product['eyebrow'])}</p><h2 id="product-title">{e(product['title'])}</h2></div><p>{e(product['intro'])}</p></div>
<div class="feature-workspace"><div class="feature-tabs" role="tablist" aria-label="{e(product['title'])}">{tabs}</div>
<div class="feature-panels">{''.join(panels)}</div></div>
<div class="product-links"><a class="text-link wf-jump" href="#team-tasks"><bdi>07　Co-work</bdi> · {e(cowork.copy(lang)['jump'])} <span aria-hidden="true">↓</span></a><a class="text-link" href="{e(resources['platformPath'])}">{e(resources['platformLabel'])} {arrow()}</a></div>
{workforce_example(lang)}
{order_example(lang)}
</div></section>
<section class="resources-section wrap" id="resources" aria-labelledby="resources-title">{''.join(f'<span id="{key}" class="anchor-alias"></span>' for key in ['product-cases', 'value', 'readiness', 'stack', 'loop'])}
<div class="section-heading"><div><p class="eyebrow">{e(resource_eyebrow)}</p><h2 id="resources-title">{e(resources['title'])}</h2></div><p>{e(resources['intro'])}</p></div>
<div class="resource-grid">{''.join(resource_cards)}</div>
<div class="adoption-proof"><div class="proof-mark" aria-hidden="true">✓</div><div><h3>{e(resources['adoptionTitle'])}</h3><p>{e(resources['adoptionBody'])}</p></div><span class="proof-tag">{e(adoption_label)}</span></div>
{cowork.program(lang)}
</section>
<section class="contact-section" id="contact" aria-labelledby="contact-title">{''.join(f'<span id="{key}" class="anchor-alias"></span>' for key in ['adoption', 'pilot'])}<div class="wrap">
<div class="contact-grid"><div class="pilot-copy"><p class="eyebrow">{e(pilot['eyebrow'])}</p><h2 id="contact-title">{e(pilot['title'])}</h2><p class="pilot-lead">{e(pilot['body'])}</p>
<div class="pilot-facts"><span>{e(pilot['duration'])}</span><strong><bdi>{e(pilot['price'])}</bdi></strong></div><p class="pilot-scope">{e(pilot['scope'])}</p>
<ol class="pilot-steps">{pilot_steps}</ol>{cowork.validation(lang)}<p class="pilot-buyers">{e(pilot['buyers'])}</p>
<a class="contact-email" href="mailto:contact@flowmatic-os.com"><bdi>contact@flowmatic-os.com</bdi> {arrow()}</a></div>
<div class="contact-card">{meeting_options(lang)}
<h3>{e(contact['title'])}</h3><p>{e(contact['text'])}</p>
<form action="https://formspree.io/f/xojgorkl" method="post" data-contact-form data-sending="{e(contact['sending'])}" data-success="{e(contact['success'])}" data-failed="{e(contact['error'])}">
<input type="hidden" name="language" value="{lang}"><input type="hidden" name="_subject" value="Flowmatic pilot inquiry">
<div class="form-row"><div><label for="contact-name">{e(contact['company'])}</label><input id="contact-name" name="name" autocomplete="organization" maxlength="180" required></div>
<div><label for="contact-email">{e(contact['email'])}</label><input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" required></div></div>
<label for="contact-brief">{e(contact['message'])}</label><textarea id="contact-brief" name="brief" rows="4" maxlength="6000" required></textarea>
<div class="honeypot" aria-hidden="true"><label for="contact-website">Website</label><input id="contact-website" name="_gotcha" tabindex="-1" autocomplete="off"></div>
<button class="btn btn-primary" type="submit">{e(contact['submit'])}{arrow()}</button><p class="form-status" role="status" aria-live="polite"></p>
</form></div></div></div></section>
</main>
<footer><div class="wrap footer-inner"><p>{e(c['footer'])}</p><p><bdi>© 2026 Flowmatic</bdi></p></div></footer>
<dialog id="image-dialog" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title">{e(product['title'])}</h2><button type="button" id="dialog-close">{e(ui['close'])}<span aria-hidden="true">×</span></button></div><div class="dialog-image" dir="ltr"><img id="dialog-image" alt=""></div><p class="dialog-note" id="dialog-note"></p></dialog>
<script id="product-evidence" type="application/json">{json.dumps(evidence, ensure_ascii=False).replace('</', '<\\/')}</script>
</body></html>
'''
    (ROOT / lang / 'index.html').write_text(html, encoding='utf-8', newline='\n')


def main():
    for lang in COPY:
        build_home(lang)
        build_operations(ROOT, lang, RELEASE)
    (ROOT / 'index.html').write_text(f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="flowmatic-release" content="{RELEASE}"><meta http-equiv="refresh" content="0;url=/ko/"><link rel="canonical" href="https://flowmatic-os.com/ko/"><title>Flowmatic Factory OS</title></head><body><a href="/ko/">Flowmatic Factory OS · 한국어</a> · <a href="/en/">English</a> · <a href="/ar/">العربية</a></body></html>\n''', encoding='utf-8', newline='\n')
    (ROOT / 'release.json').write_text(json.dumps({
        'release': RELEASE, 'scope': 'compact-actual-product-home',
        'base_release': '2026.12.18-r1-cowork',
        'locales': list(COPY), 'content_date': '2026-12-28',
        'homepage_sections': ['hero', 'product', 'resources', 'contact'],
        'feature_ids': list(FEATURE_IDS),
        'operations': ['brief','tasks','improve'], 'cowork_examples': ['supply', 'capacity', 'prevention', 'contribution'], 'film_seconds': 123, 'workflow_example': 'repeat-order', 'function_map': '/workflow-map/',
    }, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    print('PASS: compact product homepages generated for KO / EN / AR.')


if __name__ == '__main__':
    main()
