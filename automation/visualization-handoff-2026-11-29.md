# 2026-11-29 妙蛙草網站交接

- 依建設者最近焦點 #0002，合計接入五篇已審快照。新接入為主系列取得和配招，兩篇均固定於 guides blob e3cf02f2db539cda5dd0597492e157d39490144e。
- #0010 綠毛蟲舊圖依同日審核發現橫線，候選版撤下展示索引保留原檔。#0012–#0021 維持上一輪復原材料與原始下載分支，等對應圖片決策及驗收。
- Work 雲端 Chromium 啟動時找不到 /usr/lib/chromium/chromium（exit 127），瀏覽器尚未開頁。今日不再重試，正式 main、Cloudflare 發布及登入畫面均未更新或驗收。
- 下一輪以既有 GitHub Actions Chromium 優先驗收，檢查 #0002 基本資料、GO 和主系列兩篇、#0010 佔位及既有功能。經測試及發布條件確認後接入 main。

## 15:43 使用者畫面回饋與後續修正

- 使用者貼出手機正式頁：#0002 妙蛙草有官方圖，但身高／體重／特性／種族值和 GO 仍顯示待核對；與 main 尚無 #0002 已審快照相符，不能把測試分支成果誤稱已上線。
- 同版本已審資料為五篇，見 `reviews/2026-11-29.md` 與 `data/guides.json` blob `e3cf02f2db539cda5dd0597492e157d39490144e`。`data/display-index.json` blob `f90246ea4ba4b6251c403242959cacb87c22c7b0` 只收錄這五篇，#0010 有瑕疵的圖片已從候選索引排除。
- 修正 `app.js`：主系列 `availability.version_groups` 現可顯示 19 組取得方式，moveset 才走配招渲染；避免之前已審資料在網站被略過。程式 blob `bf2303011e6fb81cab7d137d2c6d78e8633f94a5`，提交 `145d54a02bab7ebc767c04990a5c80e79f1b6c83`。
- 更新 `tests/visualization-content-002.test.cjs` 檢查五篇、版本切換、19 組前置、GO、編號配對、XSS 字串與 #0001 不回歸；`node --check app.js` 與 `node --test` 共 8/8 通過。測試 blob `f0de40636141fbcf4bbfaf1f7a5c0fe0ea82861a`，提交 `7a5de2cd9210e543b55c11c58ca384019473703e`。
- 以上是 Work 雲端執行器邏輯測試，**不是**瀏覽器、Cloudflare 或正式 Visit 驗收。11 月 29 日先前唯一完整瀏覽器嘗試在 `/usr/lib/chromium/chromium` 缺檔、exit 127 時即失敗；依當日一次規則不再執行第二次。待下個可驗收日期用既有免費 Actions Chromium 對同版做桌面／手機驗收，合格後才逐項發布並核對部署；#0002 圖片已在 main 顯示，不需重複接入。

## 16:02 逐項驗收、正式發布與保護核對

- 使用者取消每日一次網站測試上限；僅重試修正後的新版本，不重跑無變更失敗版。視覺化排程仍為台灣每天 21:30，其他排程未動。
- 實際 GitHub Actions Chromium 驗收：測試分支版本 `4ea1217bc81e853b71491c5f832d0cf6a24848cb`，[run 46240409598](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/46240409598) 成功。桌面 1440×900、手機 390×844，驗證 #0002 基本值（1 m、13 kg、405）、五篇已審快照、GO 兩篇、主系列取得 19 組與配招兩篇、圖片解碼、搜尋、18 屬性篩選、收藏、測驗、XSS 與錯配 fail-closed、#0010 瑕疵圖退回佔位。Logic tests fail 0。
- 只將 `app.js`（blob `f4566282e83d579db22f1f0d58bcb03107ccd007`）、`data/display-index.json`（blob `f90246ea4ba4b6251c403242959cacb87c22c7b0`）、`index.html`（blob `ef853affb47c0433b4b89d17485c882d82cdb84c`）整合到 main：[commit 52c7a4a](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/52c7a4a41d8a54aab2926f0908f5b6b3b9d33786)。寫後重新讀回 main HEAD 與三檔 blob SHA 一致。沒有覆蓋 `data/pokemon.json`、`data/guides.json`、既有資料 workflow 或生圖／審核檔。
- Cloudflare GitHub App 對同一 main SHA 的 `Workers Builds: pokemon-universe-pokedex` check `141276678620` 顯示 completed/success；Build ID `5c1bfeae-66a8-42e3-a12e-346554e86e5d`，Version ID `cc939764-325f-4e20-b187-2e14cf570fc2`。[建置紀錄](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/runs/141276678620)。
- 本輪 Work 雲端瀏覽器開正式網址，被導到「Sign in ・ Cloudflare Access」且只提供 Cloudflare 身分登入。此為正式根路徑未登入保護仍生效的實測；未登入未親眼見新版 Visit 畫面或直接素材 URL，不能將 GitHub/Build 成功冒充畫面驗證。待授權登入後核對正式畫面。
- #0002 官方圖原已在 main；本輪沒有新增圖片。#0010 的已撤回圖僅從展示索引移除，原素材與審核紀錄保留。未審攻略與圖片未接入。
- 後續：正式登入後確認 #0002 詳情的基本資料、主系列版本切換、GO 兩篇與圖片；審核 AI 分開驗收網站功能發布與 #0002 完整度。主系列各版本仍有未核細節，由建設 AI 的獨立資料流程補；不因網站技術驗收阻止內容流程。
