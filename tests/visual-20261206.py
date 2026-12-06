import json
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
os.chdir(root)
index = json.loads(Path('data/display-index.json').read_text())
reviews = [r for r in index['reviewed_guides'] if r['national_id'] == 5 and r['decision'] == 'passed']
snapshots = [g for g in index['guide_snapshots'] if g['national_id'] == 5]
assert len(reviews) == len(snapshots) == 5
assert len({g['key'] for g in snapshots}) == 5
assert not any(r['national_id'] == 6 for r in index['reviewed_guides'])

server = ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_address[1]}/'

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    for mode, viewport in [('desktop', {'width': 1366, 'height': 900}), ('mobile', {'width': 390, 'height': 844})]:
        page = browser.new_page(viewport=viewport)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url, wait_until='networkidle')
        page.locator('.poke[data-id="5"]').click()
        page.locator('#detail').wait_for(state='visible')
        text = page.locator('#detailbody').inner_text()
        assert '火恐龍' in text and '1.1' in text and '19' in text
        assert '2026-12-05' in text and '資料來源' in text
        image = page.locator('#detailbody img').first
        assert image.evaluate('(el) => el.complete && el.naturalWidth > 0')
        page.locator('#game-select').select_option('main-series')
        assert page.locator('#guide-content .approved-guide').count() == 2
        assert '資料查核' in page.locator('#guide-content').inner_text()
        page.locator('#game-select').select_option('pokemon-go')
        assert page.locator('#guide-content .approved-guide').count() == 2
        assert '內容審核：過' in page.locator('#guide-content').inner_text()
        page.locator('#close').click()
        page.locator('.poke[data-id="6"]').click()
        page.locator('#game-select').select_option('main-series')
        assert page.locator('#guide-content .approved-guide').count() == 0
        page.locator('#close').click()
        card = page.locator('.poke[data-id="10"]')
        assert '圖片品質待複核' in card.inner_text()
        assert card.locator('img').count() == 0
        card.click()
        assert '筆直綠線' in page.locator('#detailbody .artwork-hold').inner_text()
        assert page.locator('#detailbody .detail-artwork').count() == 0
        page.locator('#close').click()
        page.locator('#q').fill('火恐龍')
        assert page.locator('.poke').count() == 1
        page.locator('#q').fill('')
        page.locator('#type').select_option('fire')
        assert page.locator('.poke[data-id="5"]').count() == 1
        assert not errors, errors
        print(f'{mode}: #0005 profile/art/main-series/GO/source/date, #0006 isolation, #0010 image hold, search/filter passed')
        page.close()
    browser.close()
server.shutdown()
