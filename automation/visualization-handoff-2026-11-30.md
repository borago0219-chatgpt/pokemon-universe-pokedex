# PokéVerse 視覺化交接｜2026-11-30（台灣）

## 網站目前與本輪結果

- 今日建設者 `automation/progress.json.daily_focus` 是 **#0003 妙蛙花**，日期 2026-11-30；主流程未跳號。建設分支 `work/builder-main-rescue-20261126` HEAD `a963d525e684c1ee554bdd34e3dc22873406933f`、`data/guides.json` blob `d9dac9793c4cdcacefed6ec03351e50f723d18f5` 有 #0003 五個 key：`3:main:profile`、`3:main-series:availability`、`3:main-series:moveset`、`3:pokemon-go:capture`、`3:pokemon-go:moveset`。五篇均仍為 `needs_review`，截至本輪讀到的 `reviews/` 尚無對此固定版本的獨立內容通過決策。因此 **本輪未把 #0003 草稿接進正式網站**，也不聲稱已補齊資料。
- 已審的 **#0002 妙蛙草五篇**（基本資料、主系列取得與配招、GO 取得與招式用途）已在正式 `data/display-index.json` 的 `reviewed_guides`／`guide_snapshots`，對應固定審核紀錄；本輪核對五 key 存在、按 national_id 配對，沒有新的 #0002 版本待接入。主系列版本和 GO 已由先前 [Chromium 驗收](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/46240409598) 對同版通過。本輪沒有重複修改或假稱新發布。
- 本輪先核對 main `91e947f8c9ac1c7913e9692cd1fefdd2cfd2f8dc` 保留 #0012–#0021 圖片及 #0002 指南；其後以 [cf13a9b](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/cf13a9b671d120f4470ddb3fbc22fb72bb5a4f58) 發布卡片的「✓ 已審指南 5 篇」標示。正式 main 只改 `app.js`、`style.css`、`index.html`，以固定審核 fingerprint 計數；#0003 待審指南沒有標章。Workers Builds check completed/success，建置 ID `80a4ada8-a680-40f1-bb65-96218275c65d`。未登入首頁 HEAD 為 302 至 Cloudflare Access；本輪沒有登入後正式 Visit 畫面證據。

## 官方圖接線（獨立於 #0003 攻略研究）

- 21:00 下載分支 `work/reference-artwork` HEAD `754f75bbd13c7951bddc325ad394ca8a2d78964d` 新增 #0032–#0041 十張 PNG 與同名 metadata。本輪逐筆核對 national_id、檔案路徑、來源 `PokeAPI/sprites/official-artwork/{id}.png`、metadata 的 `source_git_blob_sha` 與 Git 原檔 blob 一致；固定來源與權利人紀錄保留，這不等於圖片品質或第三方展示授權。
- [安全測試分支提交 ff6afe9](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/ff6afe968163438d72bfc3faf1a404b49ae3fa7d) 實際加入 #0032–#0041 的 20 個圖片／metadata 檔，更新 `data/display-index.json` 將這十張標為 `pending_quality_review`；加上先前 #0022–#0031，總計 20 張待審，不會被前端載入或展示。修改的另外兩檔是測試分支的 `tests/visualization-artwork-012-021.test.cjs` 與 `.github/workflows/visual-browser-tests.yml`；沒有修改 main、`data/pokemon.json`、`data/guides.json`、下載／審核資料或既有資料更新 workflow。
- [GitHub Actions Chromium run 46430119694](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/46430119694) 對固定提交 `ff6afe968163438d72bfc3faf1a404b49ae3fa7d` completed/success；Node 檢查 #0022–#0041 的圖片、尺寸、SHA、metadata 與待審決策，桌面／手機瀏覽器實際解碼新圖並確認待審圖片沒有出現在卡片。測試分支只有 browser check，未見 Cloudflare preview build；維持既有非正式分支不建置設定。
- #0010 綠毛蟲舊圖依固定 SHA 審核未過，繼續不展示。#0022–#0041 仍需獨立審核每張固定 SHA 品質；通過後才可逐張啟用、對顯示版本再跑桌面／手機測試，符合條件才整合 main。權利共通條件式評估沿用 `official-reference-20261128`，不把專案批准冒稱權利人授權。

## 瀏覽器、保護及交接

- Work 雲端執行器可操作 GitHub 與本地程式，但本輪嘗試啟動雲端電腦的 `/usr/bin/chromium`，因 `/usr/lib/chromium/chromium` 不存在而 exit 127；沒有本輪登入後正式 Visit 親眼畫面。已使用上述免費 GitHub Actions 真實 Chromium 完成測試分支桌面／手機驗收，不能把它冒稱正式頁已登入畫面。
- 本輪未登入 HEAD 對正式首頁、#0003 圖片直連與尚未發布的 #0032 路徑均回 302 至 Cloudflare Access；不曾關閉或繞過保護。正式版仍只顯示先前已審 #0002 內容與已發布圖片；#0003 新指南及 #0022–#0041 圖片不在正式展示索引。
- 給 22:00 審核 AI：先按 #0003 固定版本指南 blob `d9dac9793c4cdcacefed6ec03351e50f723d18f5` 逐 key 審內容；圖片按下載進度對 #0022–#0031 固定 SHA 逐張審核，#0032–#0041 已安全備好但未核准，不要將 PNG 可解碼當成品質通過。網站發布與角色內容完整度分開判。
- 本輪已發布一項無受限素材的獨立介面改進；停止進一步內容／圖片發布的原因：截至交接時 #0003 無獨立內容通過決策、#0022–#0041 無逐圖品質通過決策。下一輪先讀最新 reviews、daily_focus 和同 SHA，再逐項發布符合條件的內容或圖片。

## 介面功能逐項發布證據

- [測試分支提交 53d0373](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/53d0373704eecbc6df0f4276bfd1ff665791d5aa) 在 #0002 卡片顯示固定審核通過的指南數量，#0003 待審不會顯示。`app.js` 的計數沿用 `approvedReview()` 的 key、national_id 與內容 fingerprint；CSS 是獨立標章，`index.html` 更新快取版本。待審圖片與草稿仍留在測試分支。
- [GitHub Actions Chromium run 46431589476](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/46431589476) completed/success；包括桌面 1440px、手機 390px，檢查 #0002 有「已審指南 5 篇」、#0003 無已審標章、搜索與詳情、待審圖片不顯示，Node 23 項通過。相同三個前端 blob 隨後合入 main；讀回 SHA 相符。工作雲端 `/usr/bin/chromium` 的執行器仍缺實際 binary，因此未親自以登入狀態檢視正式 Visit。
