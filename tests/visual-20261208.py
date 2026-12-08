import json
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
os.chdir(root)
base = json.loads(Path('data/display-index.json').read_text())
supplement = json.loads(Path('data/display-supplement-20261208.json').read_text())
index = {
    **base,
    'entries': base.get('entries', []) + supplement.get('entries', []),
    'reviewed_guides': base.get('reviewed_guides', []) + supplement.get('reviewed_guides', []),
    'guide_snapshots': base.get('guide_snapshots', []) + supplement.get('guide_snapshots', []),
    'artworks': base.get('artworks', []) + supplement.get('artworks', []),
}

reviews = [r for r in index['reviewed_guides'] if r['national_id'] == 6 and r['decision'] == 'passed']
snapshots = [g for g in index['guide_snapshots'] if g['national_id'] == 6]
assert len(reviews) == len(snapshots) == 5
assert len({g['key'] for g in snapshots}) == 5
assert not any(r['national_id'] == 7 for r in index['reviewed_guides'])

artworks = [a for a in index['artworks'] if 42 <= a['national_id'] <= 61]
assert [a['national_id'] for a in artworks] == list(range(42, 62))
for artwork in artworks:
    with Image.open(artwork['asset']) as image:
        image.load()
        assert image.size == (475, 475)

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

        page.locator('.poke[data-id="6"]').click()
        page.locator('#detail').wait_for(state='visible')
        detail = page.locator('#detailbody').inner_text()
        assert '噴火龍' in detail and '1.7' in detail and '90.5' in detail
        assert '2026-12-07' in detail and '資料來源' in detail
        image = page.locator('#detailbody img').first
        assert image.evaluate('(el) => el.complete && el.naturalWidth > 0')
        page.locator('#game-select').select_option('main-series')
        assert page.locator('#guide-content .approved-guide').count() == 2
        assert 'G19' in page.locator('#guide-content').inner_text()
        page.locator('#game-select').select_option('pokemon-go')
        assert page.locator('#guide-content .approved-guide').count() == 2
        assert '內容審核：過' in page.locator('#guide-content').inner_text()
        page.locator('#close').click()

        page.locator('.poke[data-id="7"]').click()
        page.locator('#game-select').select_option('main-series')
        assert page.locator('#guide-content .approved-guide').count() == 0
        page.locator('#close').click()

        for national_id in range(42, 62):
            card_image = page.locator(f'.poke[data-id="{national_id}"] img')
            card_image.scroll_into_view_if_needed()
            assert card_image.evaluate('(el) => el.decode().then(() => el.naturalWidth > 0)')

        for national_id in (42, 61):
            page.locator(f'.poke[data-id="{national_id}"]').click()
            detail_image = page.locator('#detailbody .detail-artwork')
            assert detail_image.evaluate('(el) => el.complete && el.naturalWidth > 0')
            assert '官方角色參考圖' in page.locator('#detailbody').inner_text()
            page.locator('#close').click()

        hold = page.locator('.poke[data-id="10"]')
        assert '圖片品質待複核' in hold.inner_text()
        assert hold.locator('img').count() == 0

        page.locator('#q').fill('噴火龍')
        assert page.locator('.poke').count() == 1
        page.locator('#q').fill('')
        page.locator('#type').select_option('fire')
        assert page.locator('.poke[data-id="6"]').count() == 1
        assert not errors, errors
        print(f'{mode}: #0006 reviewed profile/main-series/GO/source/date; #0007 isolated; #0042-#0061 art; #0010 hold; search/filter passed')
        page.close()
    browser.close()
server.shutdown()
