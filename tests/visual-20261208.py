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
manifest = json.loads(Path('data/display-supplements.json').read_text())
supplements = [json.loads(Path(path).read_text()) for path in manifest['files']]


def collect(field):
    return [item for supplement in supplements for item in supplement.get(field, [])]


index = {
    **base,
    'entries': base.get('entries', []) + collect('entries'),
    'reviewed_guides': base.get('reviewed_guides', []) + collect('reviewed_guides'),
    'guide_snapshots': base.get('guide_snapshots', []) + collect('guide_snapshots'),
    'artworks': base.get('artworks', []) + collect('artworks'),
}

reviews = [r for r in index['reviewed_guides'] if r['national_id'] == 7 and r['decision'] == 'passed']
snapshots = [g for g in index['guide_snapshots'] if g['national_id'] == 7]
assert len(reviews) == len(snapshots) == 5
assert {g['key'] for g in snapshots} == {
    '7:main:profile',
    '7:main-series:availability',
    '7:main-series:moveset',
    '7:pokemon-go:capture',
    '7:pokemon-go:moveset',
}
wartortle_reviews = [r for r in index['reviewed_guides'] if r['national_id'] == 8 and r['decision'] == 'passed']
wartortle_snapshots = [g for g in index['guide_snapshots'] if g['national_id'] == 8]
assert len(wartortle_reviews) == len(wartortle_snapshots) == 3
assert {g['key'] for g in wartortle_snapshots} == {
    '8:main:profile',
    '8:main-series:availability',
    '8:pokemon-go:capture',
}
assert not any(g['topic'] == 'moveset' for g in wartortle_snapshots)

artworks = [a for a in index['artworks'] if 62 <= a['national_id'] <= 71]
assert [a['national_id'] for a in artworks] == list(range(62, 72))
for artwork in artworks:
    with Image.open(artwork['asset']) as image:
        image.load()
        assert image.size == (475, 475)

new_artworks = [a for a in index['artworks'] if 72 <= a['national_id'] <= 81]
assert [a['national_id'] for a in new_artworks] == list(range(72, 82))
for artwork in new_artworks:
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

        page.locator('.poke[data-id="7"]').click()
        page.locator('#detail').wait_for(state='visible')
        detail = page.locator('#detailbody').inner_text()
        assert '傑尼龜' in detail and '0.5' in detail and '9' in detail
        assert '2026-12-09' in detail and '資料來源' in detail
        assert '#0006' in page.locator('#detail-prev').inner_text()
        assert '#0008' in page.locator('#detail-next').inner_text()
        page.locator('#detail-next').click()
        assert '卡咪龜' in page.locator('#detail-title').inner_text()
        assert page.locator('#detail-next').evaluate('(element) => document.activeElement === element')
        page.locator('#detail-prev').click()
        assert '傑尼龜' in page.locator('#detail-title').inner_text()
        assert page.locator('#detail-prev').evaluate('(element) => document.activeElement === element')
        page.locator('#game-select').select_option('main-series')
        assert page.locator('#guide-content .approved-guide').count() == 2
        assert 'G19' in page.locator('#guide-content').inner_text()
        page.locator('#game-select').select_option('pokemon-go')
        assert page.locator('#guide-content .approved-guide').count() == 2
        assert '內容審核：過' in page.locator('#guide-content').inner_text()
        page.locator('#close').click()

        page.locator('.poke[data-id="8"]').click()
        wartortle_detail = page.locator('#detailbody').inner_text()
        assert '卡咪龜' in wartortle_detail and '1 m' in wartortle_detail and '22.5 kg' in wartortle_detail
        assert '2026-12-10' in wartortle_detail and '資料來源' in wartortle_detail
        page.locator('#game-select').select_option('main-series')
        assert page.locator('#guide-content .approved-guide').count() == 1
        assert '版本總覽' in page.locator('#guide-content').inner_text()
        assert '推薦配招' not in page.locator('#guide-content').inner_text()
        page.locator('#game-select').select_option('pokemon-go')
        assert page.locator('#guide-content .approved-guide').count() == 1
        assert '捕捉與取得' in page.locator('#guide-content').inner_text()
        assert '推薦配招' not in page.locator('#guide-content').inner_text()
        page.locator('#close').click()

        for national_id in range(62, 72):
            card_image = page.locator(f'.poke[data-id="{national_id}"] img')
            card_image.scroll_into_view_if_needed()
            assert card_image.evaluate('(el) => el.decode().then(() => el.naturalWidth > 0)')

        for national_id in (62, 71):
            page.locator(f'.poke[data-id="{national_id}"]').click()
            detail_image = page.locator('#detailbody .detail-artwork')
            assert detail_image.evaluate('(el) => el.complete && el.naturalWidth > 0')
            assert '官方角色參考圖' in page.locator('#detailbody').inner_text()
            page.locator('#close').click()

        for national_id in range(72, 82):
            card_image = page.locator(f'.poke[data-id="{national_id}"] img')
            card_image.scroll_into_view_if_needed()
            assert card_image.evaluate('(el) => el.decode().then(() => el.naturalWidth > 0)')

        for national_id in (72, 81):
            page.locator(f'.poke[data-id="{national_id}"]').click()
            detail_image = page.locator('#detailbody .detail-artwork')
            assert detail_image.evaluate('(el) => el.complete && el.naturalWidth > 0')
            assert '官方角色參考圖' in page.locator('#detailbody').inner_text()
            page.locator('#close').click()

        hold = page.locator('.poke[data-id="10"]')
        assert '圖片品質待複核' in hold.inner_text()
        assert hold.locator('img').count() == 0

        page.locator('#q').fill('傑尼龜')
        assert page.locator('.poke').count() == 1
        page.locator('#q').fill('')
        page.locator('#type').select_option('water')
        assert page.locator('.poke[data-id="7"]').count() == 1
        assert not errors, errors
        print(f'{mode}: #0007 reviewed content; adjacent entry navigation; #0008 three passed guides with two movesets isolated; #0062-#0081 art; #0010 hold; search/filter passed')
        page.close()
    browser.close()
server.shutdown()
