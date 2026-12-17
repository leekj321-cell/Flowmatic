"""Localized, deterministic teaching examples. No personal data, plant writes or booking."""
from html import escape
from pathlib import Path
from functools import lru_cache
from json import dumps

@lru_cache
def copy(lang):
    result = {}
    for line in Path(__file__).with_suffix('.txt').read_text(encoding='utf-8').splitlines():
        if not line or line.startswith('#'):
            continue
        key, *values = line.split('|')
        assert key not in result and len(values) == 3 and all(values), key
        result[key] = values[('ko', 'en', 'ar').index(lang)]
    return result

def controls(label, choices, field, default):
    buttons = ''.join(f'<button type="button" data-{field}="{v}" aria-pressed="{str(v == default).lower()}"><bdi>{escape(s)}</bdi></button>' for v,s in choices)
    return f'<div class="cw-pick"><span>{label}</span><div role="group" aria-label="{label}" data-options="{field}">{buttons}</div></div>'

def supply(lang):
    t=copy(lang)
    days=t['days'].split('/')
    numbers=controls(t['hold'], [(n, f'{n:,}') for n in (12000,18000,24000)], 'qty',18000)
    start=controls(t['start'],list(enumerate(days[:3])), 'start',1)
    slots=''.join(f'<div class="cw-slot" data-kind="{kind}"><span>{days[day]}</span><i></i><bdi>{v}</bdi></div>'
                  for day,kind,v in [(1,'work','6,000'),(2,'work','6,000'),(3,'extra','6,000'),(5,'empty','0')])
    tracks=''.join(f'<track kind="captions" srclang="{key}" label="{name}" src="/media/cowork/{key}.vtt"{" default" if key==lang else ""}>'
                   for key,name in [('ko','한국어'),('en','English'),('ar','العربية')])
    data=dumps({key:t[key] for key in ('days','zero','one','two','short','extra','surplus','deficit','neutral','passcell','failcell','passteam','failteam','cunit','tunit')},ensure_ascii=False).replace('<',r'\u003c')
    return f'''<div id="cw-supply" class="cw-supply">
<div class="cw-plan"><h3>{t["title"]}</h3><p>{t["story"]}</p>
<div class="cw-options">{numbers}{start}</div>
<div class="cw-shifts" aria-label="{t['calendar']}" role="group">{slots}</div>
<div class="cw-answer" aria-live="polite" aria-atomic="true"><strong>{t['one']}</strong><small>{t['calendar']}</small></div>
<details class="cw-explain"><summary>{t['guide']}</summary><p>{t['rule']}</p></details></div>
<figure class="cw-reel"><div><span>{t['film']}</span><bdi>02:03</bdi></div>
<video id="cw-film" controls playsinline preload="none" poster="/media/cowork/hold.jpg" width="1080" height="1080" aria-label="{t['film']}">
<source src="/media/cowork/just-in-time.mp4" type="video/mp4">{tracks}<a href="/media/cowork/just-in-time.mp4">{t['film']}</a></video>
<figcaption>{t["limit"]}</figcaption></figure></div><script type="application/json" id="cw-copy">{data}</script>'''

def capacity(lang):
    t=copy(lang)
    def row(kind,options,initial,unit,spare):
        chooser=controls(t[kind+'label'],[(v,f'{v} {t[unit]}') for v in options],kind,initial)
        return f'''<article><h4>{t[kind]}</h4><p>{t[kind+'text']}</p>{chooser}
<div class="cw-balance" id="cw-{kind}-result" aria-live="polite" aria-atomic="true"><bdi>+{spare} {t[unit]}</bdi>
<strong>{t['surplus']}</strong><span>{t['pass'+kind]}</span></div></article>'''
    return f'''<div id="cw-capacity" class="cw-capacity"><h3>{t["caphead"]}</h3><p>{t["caplead"]}</p>
<div class="cw-pair">{row('cell',(15,16,17,30),15,'cunit',10)}{row('team',(620,500),620,'tunit',81.7)}</div>
<p class="cw-bound">{t["caution"]}</p></div>'''

def validation(lang):
    t=copy(lang)
    return f'''<details class="cw-terms"><summary>{t['more']}</summary><p>{t['samples']}</p><p>{t['out']}</p>
<h3>{t['four']}</h3><p>{t['target']}</p></details>'''

def program(lang):
    t=copy(lang)
    return f'''<div class="cw-history" id="company"><span>{t['misk']}</span><strong>{t['grad']}</strong><time datetime="2026-12">{t['stamp']}</time></div>'''
