"""Create the three single-page briefs with the same reviewed data and canonical CI."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from html import escape
import hashlib,json,os,tempfile
ROOT=Path(__file__).resolve().parents[1]
MEDIA=ROOT/'media'
DATE='20261218'
CSS="""
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{padding:0;margin:0;color:#101820;background:white;font:15px/1.5 Arial,'Malgun Gothic',sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{width:210mm;height:296.8mm;padding:11.88mm 8.4mm 8.2mm;display:flex;flex-direction:column}
header,footer,.line,.lead,.evidence{display:flex;align-items:center;justify-content:space-between;gap:14px}
header,.lead,footer{direction:ltr}
header{color:#425168;font-size:13px;font-weight:700;letter-spacing:1px}
header img{display:block;width:52mm;height:auto}
h1,h2,p{margin:0}h1{font-size:32px;line-height:1.18;letter-spacing:-.045em;margin:22px 0 9px}h2{font-size:20px;letter-spacing:-.035em;line-height:1.3}
p{color:#33465e}
main{display:flex;flex-direction:column;flex:1;justify-content:space-evenly;min-height:max-content}
section{border-top:1.6px solid #b7c6d7;padding-top:14px;margin-top:12px}
.line{margin-bottom:10px;justify-content:flex-start} .line b, a{color:#125dc7}
.line>span{margin-inline-start:auto;font-size:12px;color:#1754a0;font-weight:bold}
.grid{display:grid;grid-template-columns:36% 1fr;gap:18px;align-items:center}
.grid img{width:100%;height:151px;display:block;object-fit:contain;background:#f3f6fa}
.metric{display:grid;gap:9px;align-items:center;grid-template-columns:1fr auto 79px;padding:10px 0}
.metric+.metric{border-top:1px solid #d7e0ec}
.metric span{font-size:13px;font-weight:600}.metric bdi{font-size:14px}.metric strong{direction:ltr;text-align:right;font-size:20px;line-height:1.25;color:#105bc3}
small{display:block;color:#4c617b;margin-top:9px;font-size:12.8px;line-height:1.45}
table{table-layout:fixed;width:100%;border-collapse:collapse;margin-top:10px;text-align:center;font-size:13px;font-variant-numeric:tabular-nums}
th,td{padding:5px 2px;border-bottom:1px solid #e1e6eb} th:first-child{width:19%;text-align:start}
thead th{color:#38516b;font-weight:500}td{color:#c8d0dc}td.on{background:#e8f2ff;color:#0e53b4;font-weight:700}td.extra{background:#fff0eb;color:#ac321d;font-weight:700}
.evidence{padding-block:12px;font-size:13px;justify-content:flex-start} .evidence b{color:#125dc7;white-space:nowrap}
aside{background:#edf4fc;padding:15px 18px;margin-bottom:16px;border-inline-start:4px solid #1264d8}
aside p{font-size:14px;line-height:1.55}aside .line{margin-bottom:6px}
aside .line span{font-size:17px;font-weight:bold;color:#124e99}
footer{border-top:1.5px solid #101820;padding-top:12px;font-size:13px}
footer a{font-weight:600;text-decoration:none}.link{text-decoration:underline;text-underline-offset:3px}
html[lang=ko] body{word-break:keep-all}html[lang=ko] h1{font-size:30px}
html[lang=ar] body{font-family:Arial,Tahoma,sans-serif;font-size:16px}html[lang=ar] h1,html[lang=ar] h2{letter-spacing:0}html[lang=ar] th{font-size:14px}
"""
def source(lang):
    col=['ko','en','ar'].index(lang)
    t={}
    for line in (ROOT/'content/overview.txt').read_text(encoding='utf8').splitlines():
        k,*v=line.split('|')
        assert len(v)==3 and k not in t
        t[k]=escape(v[col])
    logo='ko-horizontal.png' if lang=='ko' else 'global-horizontal.svg'
    labels=t['metrics'].split('/')
    values=['115,200 → 138,596','446.0 → 390.5','47,700 → 33,980']
    metrics=''.join(f'<div class="metric"><span>{label}</span><bdi dir="ltr">{num}</bdi><strong>{pct}</strong></div>' for label,num,pct in zip(labels,values,['+20.3%','−12.4%','−28.8%'],strict=True))
    first,*names=t['shift'].split('/')
    titles=''.join(f'<th>{day}</th>' for day in [first]+t['days'].split('/'))
    rows=[]
    for i,name in enumerate(names):
        cells=[]
        for j in range(5):
            used=i<=j<i+3
            color='extra' if j>2 else 'on'
            cells.append(f'<td class="{color if used else ""}">{"6,000" if used else "–"}</td>')
        rows.append(f'<tr><th>{name}</th>{"".join(cells)}</tr>')
    return f"""<!doctype html><html lang="{lang}" dir="{'rtl' if lang=='ar' else 'ltr'}"><head><meta charset="utf-8"><title>Flowmatic Factory OS · {t['heading']}</title><style>{CSS}</style></head><body>
    <header><img alt="Flowmatic" src="{(ROOT/'assets/branding/canonical'/('flowmatic-ci-'+logo)).as_uri()}"><span>FACTORY OS　/　12.2026</span></header>
    <div><h1>{t['heading']}</h1><p>{t['sub']}</p></div><main>
    <section><div class="line"><b>01</b><h2>{t['line']}</h2><span>{t['model']}</span></div>
    <div class="grid"><img src="{(MEDIA/'product-20261201/logistics.jpg').as_uri()}" alt="Flowmatic"><div>{metrics}</div></div><small>{t['metricnote']}</small></section>
    <section><div class="line"><b>02</b><h2>{t['scene']}</h2><span>Co-work</span></div>
    <p>{t['story']}</p><table><thead><tr>{titles}</tr></thead><tbody>{''.join(rows)}</tbody></table><small>{t['conditions']}</small></section>
    <div class="evidence"><b>{t['status']}</b><p>{t['who']}</p></div></main>
    <aside><div class="line"><h2>{t['pilot']}</h2><span>{t['weeks']}　<bdi dir="ltr">US$10,000</bdi></span></div><p>{t['pilotbody']}</p></aside>
    <footer><a href="mailto:contact@flowmatic-os.com">contact@flowmatic-os.com</a><a href="https://flowmatic-os.com/{lang}/">flowmatic-os.com/{lang}/</a><a class="link" href="https://flowmatic-os.com/{lang}/#co-work">{t['more']} ↗</a></footer></body></html>"""

def build():
    prov=MEDIA/'product-20261201/provenance.json'
    record=json.loads(prov.read_text(encoding='utf8'))
    def register(key,file,**opts):
        b=file.read_bytes()
        record['sources'][key]=dict(path=file.relative_to(ROOT).as_posix(),sha256=hashlib.sha256(b).hexdigest(),bytes=len(b),**opts)
    (MEDIA/'briefs').mkdir(exist_ok=True)
    with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
        browser=pw.chromium.launch(headless=True,executable_path=os.environ.get("CHROMIUM_PATH"))
        page=browser.new_page()
        for lang in ['ko','en','ar']:
            src=Path(tmp)/(lang+'.html')
            src.write_text(source(lang),encoding='utf8')
            page.goto(src.as_uri())
            page.emulate_media(media='print')
            sizes=page.evaluate('''async()=>{await document.fonts.ready; await Promise.all([...document.images].map(x=>x.decode()));const b=document.body,f=document.querySelector('footer'); return [b.scrollWidth,b.clientWidth,b.scrollHeight,b.clientHeight,f.getBoundingClientRect().bottom]}''')
            print(lang,sizes,flush=True)
            assert sizes[0]<=sizes[1] and sizes[2]<=sizes[3]+1 and sizes[-1]<1112, sizes
            dest=MEDIA/'briefs'/f'Flowmatic_Overview_{lang.upper()}_{DATE}.pdf'
            page.pdf(path=str(dest),print_background=True,prefer_css_page_size=True,tagged=True)
            register('overview_'+lang,dest,pages=1,language=lang)
        browser.close()
    register('cowork_film', MEDIA/'cowork/just-in-time.mp4', duration_seconds=123, width=1080, height=1080, source_sha256='b05e305616aac96401754c37ffd4c9b9cf3012a12210fd3834dd0c9fa817da54',description='Fictional allocation and delivery example. Separate from the recorded product tour.')
    for lang in ['ko','en','ar']:
        register('cowork_captions_'+lang,MEDIA/'cowork'/(lang+'.vtt'),language=lang)
    record['overview_update']='2026-12-18'
    prov.write_text(json.dumps(record,indent=2,ensure_ascii=False)+'\n',encoding='utf8',newline='\n')
if __name__=='__main__':build()
