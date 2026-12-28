"""Release QA for the December 2026 product-focused homepages.

This replaces the superseded four-screen scroll assumptions with the owner's
compact feature-navigation requirements. Existing proof assets and routes remain
integrity-checked. Contact behavior is intercepted; no real request is submitted.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

from bs4 import BeautifulSoup
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'qa-artifacts'
LOCALES = ('ko', 'en', 'ar')
FEATURES = ('process', 'nc', 'fixture', 'logistics', 'scada', 'quality')
CONTACT = 'https://formspree.io/f/xojgorkl'
VIEWPORTS = ((1440, 900), (390, 844), (360, 800), (844, 390))
REPORT = {'checks': [], 'page_metrics': [], 'limits': [
    'Chromium viewport regression; no claim of physical-device or Safari certification.',
    'Arabic layout and equivalent page structure checked; native-speaker proofreading not claimed.',
    'Contact submissions are intercepted; no real lead or email is sent.',
]}


def check(name, ok, detail=None):
    REPORT['checks'].append({'name': name, 'pass': bool(ok), 'detail': detail})
    if not ok:
        print('FAIL:', name, detail, flush=True)


def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def local_target(value):
    return ROOT / unquote(urlparse(value).path).lstrip('/')


def check_legacy_evidence():
    """Keep the image/PDF integrity gates that are independent of home layout."""
    for folder in ('product-20261018', 'product-20261020', 'product-20261102'):
        path = ROOT / 'media' / folder / 'provenance.json'
        record = json.loads(path.read_text(encoding='utf-8'))
        for asset in record['assets']:
            evidence = path.parent / asset['file']
            check(f'preserved evidence: {folder}/{asset["file"]}',
                  evidence.is_file() and digest(evidence) == asset['sha256'])
        if folder != 'product-20261018':
            check(f'{folder}: independent cases retain physical-effect boundary',
                  record['cases_independent'] and not record['physical_effect_validated'])
    for current, previous in (
        ('plan-comparison-excerpt.png', 'plan-comparison.png'),
        ('step-work-standard.pdf', 'synthetic-work-standard.pdf'),
        ('work-standard-overview.png', 'work-standard-overview.png'),
    ):
        check(f'legacy evidence URL remains corrected: {previous}',
              digest(ROOT / 'media/product-20261102' / current) ==
              digest(ROOT / 'media/product-20261020' / previous))


def check_current_evidence():
    provenance_path = ROOT / 'media/product-20261201/provenance.json'
    check('current evidence provenance exists', provenance_path.is_file())
    if not provenance_path.is_file():
        return
    provenance = json.loads(provenance_path.read_text(encoding='utf-8'))
    for source_id, source in provenance['sources'].items():
        path = ROOT / source['path']
        check('current source integrity: ' + source_id,
              path.is_file() and path.stat().st_size == source['bytes'] and
              digest(path) == source['sha256'])
        if path.suffix == '.pdf':
            check('current brochure is PDF: ' + source_id,
                  path.read_bytes().startswith(b'%PDF-'))
    captures = {item['id']: item for item in provenance['captures']}
    check('all feature captures are recorded', set(FEATURES) <= set(captures))
    for feature_id, capture in captures.items():
        path = ROOT / capture['path']
        check('feature capture integrity: ' + feature_id,
              path.is_file() and digest(path) == capture['sha256'] and
              path.stat().st_size == capture['bytes'])
        with Image.open(path) as image:
            check('feature capture dimensions: ' + feature_id,
                  image.size == (capture['width'], capture['height']))
        source = provenance['sources'][capture['source_id']]
        check('capture timestamp within source film: ' + feature_id,
              0 <= capture['timestamp_seconds'] < source['duration_seconds'])


def static_checks():
    release = json.loads((ROOT / 'release.json').read_text(encoding='utf-8'))['release']
    REPORT['release'] = release
    check_legacy_evidence()
    check_current_evidence()
    # Synthetic Workforce 1.0.2 run on 2026-12-14, raw draft capture.
    check('original task card screenshot matches the reviewed demo',
          digest(ROOT / 'media/workforce/card-draft.jpg') ==
          'a5bbe934dc9eaf0933b3ca758842ad50ef0dcf038d094c4659e66727eec486e3')
    css = (ROOT / 'flowmatic-home.css').read_text(encoding='utf-8')
    check('reduced-motion preference declared', 'prefers-reduced-motion' in css)
    script = (ROOT / 'investor-home.js').read_text(encoding='utf-8')
    check('no wheel or touch scroll interception', not re.search(
        r'addEventListener\s*\(\s*[\'"](?:wheel|mousewheel|touchmove)[\'"]', script))
    for lang in LOCALES:
        raw = (ROOT / lang / 'index.html').read_text(encoding='utf-8')
        doc = BeautifulSoup(raw, 'html.parser')
        text = doc.get_text(' ', strip=True)
        check(f'{lang}: matching release marker',
              doc.select_one('meta[name="flowmatic-release"]').get('content') == release)
        check(f'{lang}: locale and direction', doc.html.get('lang') == lang and
              doc.html.get('dir') == ('rtl' if lang == 'ar' else 'ltr'))
        check(f'{lang}: title identifies Factory OS', 'Factory OS' in doc.title.text)
        check(f'{lang}: one H1', len(doc.select('h1')) == 1)
        check(f'{lang}: four compact primary sections',
              [node.get('id') for node in doc.select('main > section')] ==
              ['hero', 'product', 'resources', 'contact'])
        check(f'{lang}: retired slogans absent', not re.search(
            r'imagination|Zero\s+to\s+One|상상이\s*현실', text, re.I))
        check(f'{lang}: no private employer or internal labels', not re.search(
            r'Samkee|삼기|STC(?:-lite)?|Blueprint R2|L3–L6 CORE|CORE / OPTIONAL|INFERRED|Safety Contract', text, re.I))
        film = doc.select_one('#hero video#product-film[controls][playsinline][poster]')
        check(f'{lang}: actual film with explicit playback', film is not None and
              not film.has_attr('autoplay') and film.get('preload') == 'none')
        if film:
            sources = [n.get('src', '') for n in film.select('source')]
            if film.get('src'):
                sources.append(film['src'])
            expected = ('Flowmatic_Product_Tour_KO_20261201_Master.mp4' if lang == 'ko'
                        else 'Flowmatic_V28_Quality_Restored_EN_20261126.mp4')
            check(f'{lang}: current localized film', any(s.endswith(expected) for s in sources))
            if lang == 'ko':
                check('ko: no duplicate default caption over burned-in text',
                      not film.select('track[default]'))
        demo = doc.select_one('#product #team-tasks')
        check(f'{lang}: Co-work branding and original bookmark',
              demo is not None and 'Co-work' in demo.get_text(' ', strip=True) and
              'Workforce' not in text and demo.select_one('#workforce.anchor-alias') is not None and
              doc.select_one('a[href="#team-tasks"]') is not None)
        check(f'{lang}: task card demonstration and deep links', demo is not None and
              len(demo.select('[data-wf-step]')) == 3 and
              [i.text for i in demo.select('#wf-card-2 .wf-val')] == ['80%', '20%', '0%'] and
              len(demo.select('.wf-actions a')) == 3 and
              '100 → 120' not in demo.get_text() and
              demo.select_one('a[href$="#team-tasks"]') and
              doc.select_one('#workflow a[href$="#capacity"]'))
        check(f'{lang}: same recheck effort before and after reassignment',
              [row.get('data-person-minutes') for row in doc.select('#wf-gap li')]
              == ['360', '360', '120'])
        flow = doc.select_one('#product #workflow')
        check(f'{lang}: workflow navigation and location',
              doc.select_one('nav a[href="#workflow"]') and flow is not None and
              flow.find_previous(attrs={'role': 'tabpanel'}) is not None)
        if flow:
            map_link = flow.select_one('a[hreflang]')
            target = {'ko': 'ko', 'en': 'en', 'ar': 'en&from=ar'}[lang]
            check(f'{lang}: full map and pilot links', map_link is not None and
                  map_link['href'] == '/workflow-map/?lang=' + target and
                  flow.select_one('a[href="#contact"]') is not None)
            check(f'{lang}: three relevant film chapters',
                  [int(n['data-video-time']) for n in flow.select('[data-video-time]')] == [22, 74, 99])
        tabs = doc.select('[role=tab][data-feature]')
        check(f'{lang}: six feature controls', [t['data-feature'] for t in tabs] == list(FEATURES))
        panels = doc.select('[role=tabpanel]')
        check(f'{lang}: feature panels have persistent semantic content',
              len(panels) == 6 and all(p.select_one('h3') and p.select_one('img[alt]') for p in panels))
        for tab in tabs:
            feature_id = tab['data-feature']
            panel = doc.find(id='panel-' + feature_id)
            check(f'{lang}: tab-panel association {feature_id}', panel is not None and
                  tab.get('id') == 'tab-' + feature_id and
                  tab.get('aria-controls') == panel.get('id') and
                  panel.get('aria-labelledby') == tab.get('id'))
        check(f'{lang}: NC and CT routes accessible', all(
            doc.select_one(f'a[href="/{lang}/{route}/"]') for route in ('nc', 'ct')))
        logo = doc.select_one('.brand img')
        check(f'{lang}: correct canonical CI', logo is not None and logo['src'] ==
              '/assets/branding/canonical/' + ('flowmatic-ci-ko-horizontal.png'
                                             if lang == 'ko' else 'flowmatic-ci-global-horizontal.svg'))
        check(f'{lang}: language switcher preserves all locales',
              {node['href'] for node in doc.select('[data-lang-link]')} ==
              {'/ko/', '/en/', '/ar/'})
        schedule = doc.select_one('#meetings a.meeting-choice')
        check(f'{lang}: meeting button and localized Google schedule',
              doc.select_one('#hero a[href="#meetings"]') is not None and schedule is not None and
              schedule['href'].startswith('https://calendar.google.com/calendar/appointments/schedules/') and
              schedule['href'].endswith('?hl=' + lang))
        request = doc.select_one('#voov form[data-meeting-request]')
        check(f'{lang}: VooV request and email alternative', request is not None and
              request.get('action') == CONTACT and request.get('method') == 'post' and
              request.select_one('input[name=platform][value="VooV Meeting"]') is not None and
              request.select_one('input[name=preferred_time_and_zone][required]') is not None and
              request.select_one('a[href^="mailto:contact@flowmatic-os.com?"]') is not None)
        form = doc.select_one('form[data-contact-form]')
        check(f'{lang}: preserved contact endpoint and inputs', form is not None and
              form.get('action') == CONTACT and all(doc.find(id='contact-' + key)
                                                   for key in ('name', 'email', 'brief')))
        missing = []
        for tag in doc.select('[src], [poster], a[href], link[rel=stylesheet], track[src]'):
            value = tag.get('src') or tag.get('poster') or tag.get('href', '')
            if value.startswith('#') and not doc.find(id=value[1:]):
                missing.append(value)
            if value.startswith('/') and not local_target(value).exists():
                missing.append(value)
        check(f'{lang}: referenced local assets and anchors resolve', not missing, missing)
        for route in ('nc', 'ct', 'platform', 'work-standard'):
            check(f'{lang}: preserved {route} page', (ROOT / lang / route / 'index.html').is_file())
    root_doc = BeautifulSoup((ROOT / 'index.html').read_text(encoding='utf-8'), 'html.parser')
    check('root locale redirect preserved', '/ko/' in root_doc.select_one('meta[http-equiv=refresh]')['content'])


def serve(directory=ROOT):
    class Handler(SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(directory), **kwargs)

        def end_headers(self):
            self.send_header('Accept-Ranges', 'bytes')
            super().end_headers()

        def send_head(self):
            self.remaining = None
            requested = self.headers.get('Range')
            path = Path(self.translate_path(self.path))
            if not requested or not path.is_file():
                return super().send_head()
            size = path.stat().st_size
            match = re.fullmatch(r'bytes=(\d*)-(\d*)', requested)
            try:
                if not match or not any(match.groups()):
                    raise ValueError('Unsupported byte range')
                first, last = match.groups()
                if first:
                    start = int(first)
                    end = min(int(last), size - 1) if last else size - 1
                else:
                    start, end = max(0, size - int(last)), size - 1
                if start < 0 or start >= size or end < start:
                    raise ValueError('Unsatisfiable byte range')
            except ValueError:
                self.send_response(416)
                self.send_header('Content-Range', f'bytes */{size}')
                self.send_header('Content-Length', '0')
                self.end_headers()
                return None
            stream = path.open('rb')
            stream.seek(start)
            self.remaining = end - start + 1
            self.send_response(206)
            self.send_header('Content-Type', self.guess_type(str(path)))
            self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
            self.send_header('Content-Length', str(self.remaining))
            self.send_header('Last-Modified', self.date_time_string(path.stat().st_mtime))
            self.end_headers()
            return stream

        def copyfile(self, source, output):
            try:
                if self.remaining is None:
                    return super().copyfile(source, output)
                while self.remaining:
                    block = source.read(min(65536, self.remaining))
                    if not block:
                        break
                    output.write(block)
                    self.remaining -= len(block)
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                # Browsers cancel preceding video ranges after a new seek.
                pass

        def log_message(self, *args):
            pass
    server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f'http://127.0.0.1:{server.server_address[1]}'


def selected_feature(page):
    return page.locator('[role=tab][aria-selected=true]').get_attribute('data-feature')


def decode_images(locator):
    locator.evaluate_all('(images)=>Promise.all(images.map(img=>img.decode()))')


def capture_baseline(browser, base, commit):
    """Render the reviewed base revision without changing the candidate tree."""
    paths = ['flowmatic-home.css', 'investor-home.js', 'product-cases.css']
    paths += [lang + '/index.html' for lang in LOCALES]
    data = {path: subprocess.check_output(['git', 'show', commit + ':' + path], cwd=ROOT)
            for path in paths}
    context = browser.new_context(service_workers='block')
    page = context.new_page()
    def baseline_route(route):
        path = urlparse(route.request.url).path.lstrip('/')
        if path.endswith('/'):
            path += 'index.html'
        if path in data:
            kind = ('text/html' if path.endswith('.html') else
                    'text/css' if path.endswith('.css') else 'application/javascript')
            route.fulfill(body=data[path], content_type=kind)
        else:
            route.continue_()
    page.route('**/*', baseline_route)
    records = []
    for lang in LOCALES:
        for width, height in VIEWPORTS:
            print(f'BROWSER baseline {lang} {width}x{height}', flush=True)
            page.set_viewport_size({'width': width, 'height': height})
            page.goto(base.rstrip('/') + '/' + lang + '/', wait_until='networkidle')
            page.wait_for_timeout(120)
            metrics = page.evaluate('({height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth})')
            metrics.update(lang=lang, viewport=[width, height])
            records.append(metrics)
            if width in (1440, 390):
                page.screenshot(path=str(OUT / f'baseline-{lang}-{width}.png'), full_page=True)
    context.close()
    (OUT / 'baseline.json').write_text(json.dumps({'commit': commit, 'baseline': records}, indent=2), encoding='utf-8')
    return records


def browser_checks(base, baseline_commit=''):
    from playwright.sync_api import sync_playwright
    errors, http_errors = [], []
    baseline_path = OUT / 'baseline.json'
    baseline = json.loads(baseline_path.read_text(encoding='utf-8')).get('baseline', []) if baseline_path.exists() else []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, executable_path=os.environ.get('CHROMIUM_PATH'))
        if baseline_commit:
            baseline = capture_baseline(browser, base, baseline_commit)
        context = browser.new_context(service_workers='block')
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('response', lambda response: http_errors.append([response.status, response.url])
                if response.status >= 400 and 'formspree.io' not in response.url else None)
        for lang in LOCALES:
            print('BROWSER candidate ' + lang, flush=True)
            page.goto(base.rstrip('/') + '/' + lang + '/', wait_until='networkidle')
            check(f'{lang}: served release matches candidate',
                  page.locator('meta[name=flowmatic-release]').get_attribute('content') == REPORT['release'])
            check(f'{lang}: video initially paused', page.locator('#product-film').evaluate('(video)=>video.paused'))
            for width, height in VIEWPORTS:
                page.set_viewport_size({'width': width, 'height': height})
                page.evaluate('scrollTo({top:0,behavior:"instant"})')
                page.wait_for_timeout(120)
                metrics = page.evaluate('({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight})')
                metrics.update(lang=lang, viewport=[width, height])
                REPORT['page_metrics'].append(metrics)
                check(f'{lang} {width}×{height}: no horizontal overflow', metrics['scrollWidth'] <= width + 1, metrics)
                old = next((m for m in baseline if m['lang'] == lang and m['viewport'] == [width, height]), None)
                if old:
                    metrics['previous_height'] = old['height']
                    metrics['height_reduction_pct'] = round((1 - metrics['height'] / old['height']) * 100, 1)
                    check(f'{lang} {width}: homepage scroll reduced', metrics['height'] < old['height'], metrics)
                print('PAGE_METRICS ' + json.dumps(metrics), flush=True)
                check(f'{lang} {width}: full CI remains readable', page.locator('.brand img').bounding_box()['width'] >= 219)
                if page.locator('#menu-toggle').is_visible():
                    page.locator('#menu-toggle').click()
                    check(f'{lang} {width}: menu opens', page.locator('#navigation').is_visible())
                    check(f'{lang} {width}: language choices visible', page.locator('[data-lang-link]:visible').count() == 3)
                    page.keyboard.press('Escape')
                    check(f'{lang} {width}: menu closes by keyboard', not page.locator('#navigation').is_visible())
                for feature in FEATURES:
                    page.locator(f'[role=tab][data-feature={feature}]').click()
                    panel = page.locator('#panel-' + feature)
                    check(f'{lang} {width}: selected feature {feature}',
                          selected_feature(page) == feature and panel.is_visible() and
                          page.locator('[role=tabpanel]:visible').count() == 1)
                    decode_images(panel.locator('img'))
                    check(f'{lang} {width}: feature image decoded {feature}',
                          panel.locator('img').evaluate_all('(imgs)=>imgs.every(img=>img.naturalWidth>0)'))
                    check(f'{lang} {width}: feature content stays within page {feature}',
                          panel.evaluate('(panel)=>{const r=panel.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&panel.scrollWidth<=panel.clientWidth+1}'))
                    if lang == 'ko' and width in (1440, 390):
                        panel.screenshot(path=str(OUT / f'{lang}-feature-{feature}-{width}.png'))
                page.locator('[role=tab][data-feature=process]').click()
                page.evaluate('scrollTo({top:0,behavior:"instant"})')
                if width in (1440, 390):
                    page.screenshot(path=str(OUT / f'{lang}-home-{width}.png'), full_page=True)
            page.set_viewport_size({'width': 390, 'height': 844})
            tab = page.locator('[role=tab][data-feature=process]')
            tab.focus(); page.keyboard.press('End')
            check(f'{lang}: keyboard End selects last tab', selected_feature(page) == 'quality')
            page.keyboard.press('Home')
            check(f'{lang}: keyboard Home selects first tab', selected_feature(page) == 'process')
            page.keyboard.press('ArrowRight')
            check(f'{lang}: directional keyboard respects locale',
                  selected_feature(page) == ('quality' if lang == 'ar' else 'nc'))
            current = selected_feature(page)
            page.evaluate('scrollTo({top:document.body.scrollHeight,behavior:"instant"})')
            page.wait_for_timeout(100)
            check(f'{lang}: native scroll does not change feature', selected_feature(page) == current)
            opener = page.locator(f'#panel-{current} [data-open-shot]')
            opener.click()
            check(f'{lang}: image enlargement works', page.locator('#image-dialog').is_visible())
            decode_images(page.locator('#dialog-image'))
            page.keyboard.press('Escape')
            check(f'{lang}: image dialog restores focus', not page.locator('#image-dialog').is_visible() and
                  opener.evaluate('(element)=>element===document.activeElement'))
            page.emulate_media(reduced_motion='reduce')
            check(f'{lang}: reduced-motion scroll behavior', page.evaluate(
                'getComputedStyle(document.documentElement).scrollBehavior') == 'auto')
            check(f'{lang}: delivery scenario and caption language', page.locator('#cw-supply').is_visible()
                  and page.locator('#cw-film track[default]').get_attribute('srclang')==lang)
            cw_data=json.loads(page.locator('#cw-copy').text_content())
            scope_summary=page.locator('.order-boundary').inner_text()
            check(f'{lang}: distinguish annual effort estimates', all(p in scope_summary for p in ('75.7%', '70.1%', '60%','L3','L5')))
            for tick, expected_keys in enumerate((('zero','zero','short'),('zero','one','short'),('one','two','short'))):
                page.locator(f'[data-start="{tick}"]').click()
                for n,expected_key in zip((12000,18000,24000), expected_keys):
                    page.locator(f'[data-qty="{n}"]').click()
                    planned_overtime = {12000:[0,0,1],18000:[0,1,2],24000:[0,1,2]}[n][tick]
                    expected_short = cw_data['extra'].split('/')[planned_overtime] + ' · ' + cw_data['short']
                    check(f'{lang}: overtime {tick}, on hold {n}',
                          page.locator('.cw-answer').get_attribute('data-overtime')==str(planned_overtime) and
                          page.locator('.cw-slot[data-kind="extra"]').count()==planned_overtime and
                          (n != 24000 or page.locator('.cw-answer strong').inner_text() == expected_short))
                    check(f'{lang}: first slot {tick}, on hold {n}',
                          page.locator('.cw-answer').get_attribute('data-state')==expected_key and
                          sum(int(x.replace(',','')) for x in page.locator('.cw-slot bdi').all_text_contents())==n)
            page.locator('[data-wf-case="3"]').click()
            for field, values in [('cell',[(15,'+10'),(16,'0'),(17,'-10'),(30,'-140')]),('team',[(620,'+81.7'),(500,'-38.3')])]:
                for n,expected_balance in values:
                    page.locator(f'[data-{field}="{n}"]').click()
                    check(f'{lang}: {field} at {n}',page.locator(f'#cw-{field}-result bdi').inner_text().split()[0]==expected_balance)
            page.locator('button[data-cell="16"]').click()
            result=page.locator('#cw-cell-result')
            check(f'{lang}: equality permits changeover with no spare time',
                  result.get_attribute('data-state')=='neutral' and result.locator('span').inner_text()==cw_data['passcell'])
            page.locator('[data-wf-case="0"]').click()
            check(f'{lang}: system gap preserves the reassignment comparison',
                  page.locator('#wf-gap').is_visible() and page.locator('#wf-assignment').is_hidden()
                  and page.locator('#wf-gap li strong bdi').all_text_contents() == ['6', '6', '2'])
            page.locator('[data-wf-case="1"]').click()
            for phase, expected in enumerate((['75% → 125%', '50% → 75%'],
                                              ['37.5% → 87.5%', '50% → 75%'],
                                              ['80%', '20%', '0%'])):
                page.locator(f'[data-wf-step="{phase}"]').click()
                check(f'{lang}: workload and credit phase {phase}',
                      page.locator('.wf-view:visible .wf-val').all_text_contents() == expected)
            page.locator('[data-wf-case="0"]').click()
            check(f'{lang}: examples switch without losing review state',
                  page.locator('#wf-gap').is_visible() and
                  page.locator('#wf-assignment').is_hidden() and
                  page.locator('#team-tasks').get_attribute('data-stage') == '2')
            def order_totals():
                return [int(re.search(r'\d+', item).group()) for item in
                        page.locator('#workflow .order-totals bdi').all_text_contents()]
            def share_saved():
                return float(page.locator('#order-hours').get_attribute('data-saved'))

            scenarios = json.loads(page.locator('#order-strings').text_content())['savings']
            for stage, totals, level in [(0, [4, 4], 1), (1, [1, 4], 2), (2, [0, 4], 5)]:
                page.locator(f'[data-order-step="{stage}"]').click()
                check(f'{lang}: order step {stage}', order_totals() == totals)
                check(f'{lang}: labor from automation at L{level}',
                      share_saved() == scenarios['mixed'][level-1])
            full = share_saved()
            share = page.locator('#workflow .order-share')
            share.click()
            check(f'{lang}: residual duties can move without additional savings',
                  order_totals() == [0, 1] and share_saved() == full)
            share.click()
            check(f'{lang}: four teams can keep the same labor savings',
                  order_totals() == [0, 4] and share_saved() == full)
            exception = page.locator('#workflow input[type=checkbox]')
            exception.check()
            check(f'{lang}: automated handoffs can keep four teams', order_totals() == [0, 4]
                  and share_saved() == scenarios['volatile'][-1] and share.is_disabled())
            exception.uncheck()
            check(f'{lang}: order scenario reset', order_totals() == [0, 4] and share_saved() == full)
            page.emulate_media(reduced_motion='no-preference')
            for fragment, expected in (('feature-fixture', 'fixture'), ('step-logistics', 'logistics')):
                page.goto(base.rstrip('/') + f'/{lang}/#{fragment}', wait_until='networkidle')
                check(f'{lang}: direct feature link {fragment}', selected_feature(page) == expected)
            for success in (True, False):
                calls = []
                def intercept(route):
                    calls.append(route.request.method)
                    route.fulfill(status=200 if success else 500, content_type='application/json',
                                  body='{"ok":true}' if success else '{"error":"QA rejection"}')
                page.route(CONTACT, intercept)
                page.locator('#contact-name').fill('Website QA')
                page.locator('#contact-email').fill('qa@example.invalid')
                page.locator('#contact-brief').fill('Intercepted test, never sent.')
                page.locator('[data-contact-form] button[type=submit]').click()
                page.wait_for_function('!document.querySelector("[data-contact-form] button[type=submit]").disabled')
                expected = page.locator('[data-contact-form]').get_attribute('data-success' if success else 'data-failed')
                check(f'{lang}: intercepted form {"success" if success else "failure"}',
                      calls == ['POST'] and page.locator('.form-status').inner_text() == expected)
                if not success:
                    check(f'{lang}: failed form preserves visitor input',
                          page.locator('#contact-email').input_value() == 'qa@example.invalid')
                calls.clear()
                meeting = page.locator('[data-meeting-request]')
                if not meeting.is_visible():
                    page.locator('#voov summary').click()
                page.locator('#meeting-name').fill('Website QA')
                page.locator('#meeting-email').fill('qa@example.invalid')
                page.locator('#meeting-time').fill('Monday 21:30 KST')
                meeting.locator('button[type=submit]').click()
                page.wait_for_function('!document.querySelector("[data-meeting-request] button[type=submit]").disabled')
                expected = meeting.get_attribute('data-success' if success else 'data-failed')
                check(f'{lang}: intercepted VooV request {"success" if success else "failure"}',
                      calls == ['POST'] and meeting.locator('[role=status]').inner_text() == expected and
                      page.locator('#meeting-time').input_value() == ('' if success else 'Monday 21:30 KST'))
                page.unroute(CONTACT, intercept)
            # Verify real media seeking once per locale, including the Korean master.
            movie = page.locator('#product-film source').get_attribute('src')
            partial = context.request.get(base.rstrip('/') + movie, headers={'Range': 'bytes=1024-2047'})
            with local_target(movie).open('rb') as source:
                source.seek(1024)
                expected_bytes = source.read(1024)
            check(f'{lang}: video byte ranges served correctly',
                  partial.status == 206 and partial.body() == expected_bytes and
                  partial.headers.get('content-range', '').startswith('bytes 1024-2047/'))
            page.locator('.video-chapters summary').click()
            chapter = page.locator('.video-chapters [data-video-time]').nth(1)
            start = float(chapter.get_attribute('data-video-time'))
            chapter.click()
            page.wait_for_function('(start)=>{const v=document.querySelector("#product-film");return v.readyState>=2&&Math.abs(v.currentTime-start)<4}', arg=start, timeout=30000)
            check(f'{lang}: film chapter seeks and plays', page.locator('#product-film').evaluate('(v)=>!v.paused'))
            page.locator('#product-film').evaluate('(video)=>video.pause()')
        # Preserve public proof delivery, without requiring unchanged detail-page layout.
        for lang in LOCALES:
            for route in ('nc', 'ct', 'platform', 'work-standard'):
                response = context.request.get(base.rstrip('/') + f'/{lang}/{route}/')
                check(f'{lang}: {route} proof route served', response.ok and '<html' in response.text().lower())
            page.emulate_media(reduced_motion='reduce')
            page.set_viewport_size({'width': 360, 'height': 800})
            page.goto(base.rstrip('/') + '/' + lang + '/operations/#tasks', wait_until='load')
            check(f'{lang}: operations route starts with blocked overload',
                  page.locator('#accept').is_disabled() and
                  page.locator('#credit .member strong').all_text_contents() == ['80%', '20%', '0%'])
            page.locator('#move').click()
            check(f'{lang}: later date available', page.locator('#accept').is_enabled())
            page.locator('[data-proof="0"]').click()
            check(f'{lang}: pending work is not reassigned',
                  page.locator('#credit .member strong').all_text_contents() == ['35%', '20%', '0%'])
            page.locator('.casenav [href="#sample"]').click()
            page.locator('[data-time="2"]').wait_for()
            check(f'{lang}: overlapping slot cannot be confirmed', page.locator('#accept').is_disabled())
            page.locator('[data-time="2"]').select_option('4')
            check(f'{lang}: coordinator resolves conflict', page.locator('#accept').is_enabled())
            page.locator('[data-pane="brief"]').click()
            page.locator('[data-situation="3"]').click()
            check(f'{lang}: stale record requires count', page.locator('#count').is_visible())
            page.locator('#apply').click()
            check(f'{lang}: stock forecast uses recount', '124' in page.locator('.banner p').inner_text())
            page.locator('[data-pane="improve"]').click()
            def recheck_hours():
                return page.locator('#totals .measure strong bdi, #totals .note bdi').all_text_contents()
            page.locator('#jump-impact').click()
            check(f'{lang}: phone shortcut focuses the effort comparison',
                  page.locator('#impact-title').evaluate('(element)=>document.activeElement===element && element.getBoundingClientRect().top<innerHeight'))
            page.locator('[data-fix="1"]').wait_for()
            check(f'{lang}: cause correction matches the homepage comparison',
                  recheck_hours() == ['6', '2', '-4'])
            def savings():
                return page.locator('#credits strong bdi').all_text_contents()
            check(f'{lang}: implementation time and balanced credit', savings() == ['180', '108', '72'])
            for outcome in (1, 2):
                page.locator(f'[data-review="{outcome}"]').click()
                check(f'{lang}: no award for review status {outcome}', savings() == ['180', '0', '0'])
            page.locator('[data-review="0"]').click()
            page.locator('#cost').press('End')
            check(f'{lang}: effort exceeding savings blocks credit', savings() == ['-60', '0', '0'])
            page.locator('#cost').press('Home')
            check(f'{lang}: no implementation labor', savings() == ['240', '144', '96'])
            page.locator('#reset').click()
            check(f'{lang}: review and expense reset', savings() == ['180', '108', '72'])
            page.locator('[data-fix="0"]').click()
            check(f'{lang}: no credit from transferring work', savings() == ['0', '0', '0']
                  and page.locator('#cost').is_disabled())
            check(f'{lang}: changing the owner alone saves no work',
                  recheck_hours() == ['6', '6', '0'] and page.locator('#range2').is_disabled()
                  and page.locator('#range3').is_disabled())
            page.locator('#range0').press('Home')
            check(f'{lang}: linked rechecks remain equal at zero',
                  page.locator('#range2').input_value() == '0' and recheck_hours() == ['0', '0', '0'])
            page.locator('[data-fix="1"]').click()
            check(f'{lang}: independent change can increase the total',
                  recheck_hours() == ['0', '2', '+2'] and page.locator('#range2').is_enabled()
                  and savings() == ['-180', '0', '0'])
            page.locator('#reset').click()
            check(f'{lang}: original recheck assumptions restored', recheck_hours() == ['6', '2', '-4'])
            page.locator('.casenav [href="#erp"]').click()
            page.locator('[data-kind="1"]').click()
            check(f'{lang}: second example uses independent assumptions',
                  recheck_hours() == ['7.5', '2.5', '-5'] and savings() == ['240', '144', '96'])
            check(f'{lang}: assembly-specific evidence and responsive sizing',
                  '1.35' in page.locator('.trace').inner_text() and
                  page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'))
        # Derive the homepage data from the same labor ledger as the expandable map.
        page.emulate_media(reduced_motion='reduce')
        page.set_viewport_size({'width': 390, 'height': 844})
        page.goto(base.rstrip('/') + '/workflow-map/?lang=ko', wait_until='domcontentloaded')
        page.locator('#org-title').wait_for()
        for profile, expected_rates in scenarios.items():
            rates = page.evaluate("""profile => [1,2,3,4,5].map(level => {
              const model = compare(level, pathMode(level), profile)
              const path = groupModel(lanePaths[0], model, level)
              return Number(path.gain.toFixed(1))
            })""", profile)
            check(f'{profile}: homepage and map labor rates agree', rates == expected_rates, rates)
        for level, expected_rate in enumerate(scenarios['mixed'], start=1):
            page.locator(f'#levels [data-level="{level}"]').click()
            check(f'L{level}: selected order path uses the same rate',
                  float(page.locator('#org-hours').get_attribute('data-saving')) == expected_rate)
        for fragment in ('workforce', 'team-tasks'):
            page.goto(base.rstrip('/') + '/workflow-map/?lang=ko#' + fragment, wait_until='domcontentloaded')
            page.locator('#team-tasks[open]').wait_for()
            check(f'{fragment}: mapped tasks open and link back to Co-work',
                  'Co-work' in page.locator('#wf-caption').inner_text() and
                  '시스템의 빈틈은 사람의 일이 된다' in page.locator('#wf-prompt').inner_text() and
                  page.locator('#wf-replay').get_attribute('href') == '/ko/#team-tasks')
        for idx, node in enumerate(('raw', 'inspect', 'wip')):
            page.locator(f'[data-wf-path="{idx}"]').click()
            check(f'operations example {idx} highlights the correct task',
                  page.locator('#org-nodes .wf-owner').get_attribute('data-org-pick') == 'node:'+node)
        page.goto(base.rstrip('/') + '/workflow-map/?lang=ko&view=capacity#capacity', wait_until='domcontentloaded')
        stats = page.locator('#cp-stats strong')
        check('same-machine capacity comparison starts at L5',
              stats.all_text_contents() == ['68.4%', '16.6%', '20.0%'])
        page.locator('[data-cp-level="1"]').click()
        check('capacity uses L1 as baseline', stats.all_text_contents() == ['0.0%'] * 3)
        provenance = json.loads((ROOT / 'media/product-20261201/provenance.json').read_text(encoding='utf-8'))
        for key in ('overview_ko', 'overview_en', 'overview_ar'):
            source = provenance['sources'][key]
            response = context.request.get(base.rstrip('/') + '/' + source['path'])
            check('served brochure matches reviewed file: ' + key,
                  response.ok and response.body().startswith(b'%PDF-') and
                  hashlib.sha256(response.body()).hexdigest() == source['sha256'])
        nojs = browser.new_context(java_script_enabled=False, viewport={'width': 390, 'height': 844})
        fallback = nojs.new_page()
        for lang in LOCALES:
            fallback.goto(base.rstrip('/') + '/' + lang + '/', wait_until='domcontentloaded')
            check(f'{lang}: order scenario readable without JavaScript',
                  fallback.locator('#workflow .order-summary').is_visible())
            check(f'{lang}: task evidence available without JavaScript',
                  fallback.locator('#wf-gap').is_visible() and
                  fallback.locator('#wf-card-2 p').is_visible() and
                  fallback.locator('.wf-view:visible').count() == 3 and
                  fallback.locator('#wf-card-2 .wf-val').all_text_contents() == ['80%', '20%', '0%'])
            check(f'{lang}: six feature panels available without JavaScript',
                  fallback.locator('[role=tabpanel]:visible').count() == 6)
            check(f'{lang}: locale navigation without JavaScript',
                  fallback.locator('[data-lang-link]:visible').count() == 3)
        browser.close()
    check('no browser JavaScript errors', not errors, errors)
    check('no relevant HTTP errors', not http_errors, http_errors)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--browser', action='store_true')
    parser.add_argument('--base', default='')
    parser.add_argument('--baseline-commit', default='', help='Git revision used for same-browser before/after scroll measurements')
    args = parser.parse_args()
    OUT.mkdir(exist_ok=True)
    server = None
    try:
        static_checks()
        if args.browser:
            if args.base:
                base = args.base
            else:
                server, base = serve()
            browser_checks(base, args.baseline_commit)
    except Exception as exc:
        check('QA execution completed', False, f'{type(exc).__name__}: {exc}')
        raise
    finally:
        if server:
            server.shutdown()
        (OUT / 'factory-os-qa.json').write_text(json.dumps(REPORT, ensure_ascii=False, indent=2), encoding='utf-8')
    failures = [entry for entry in REPORT['checks'] if not entry['pass']]
    print(f'Factory OS QA: {len(REPORT["checks"]) - len(failures)}/{len(REPORT["checks"])} passed')
    return int(bool(failures))


if __name__ == '__main__':
    raise SystemExit(main())
