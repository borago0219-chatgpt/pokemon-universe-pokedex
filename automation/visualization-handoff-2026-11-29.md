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
