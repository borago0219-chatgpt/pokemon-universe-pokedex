# PokéVerse 視覺化交接｜2026-12-03（台灣）

## 今日焦點與內容接線

- 建設分支 `work/builder-main-rescue-20261126` HEAD `335a31b10eaf1ca5d9601b0d7ca985921a1f12f4` 的 `daily_focus` 是 **#0004 小火龍**，狀態 incomplete；今日延續同號，未研究 #0005。最新 `data/guides.json` blob `7f695c1217fbada6e305cc38303a80e327a47f3a`，五個 #0004 key 仍為 `needs_review`，與 12/2 版本未變。固定表 `reviews/004-fixed-scope-2026-11-30.md` blob `997ecd2e1582b1fa169b0e6046d95dfd055efd13`。截至本輪 21:34，分支 `reviews/` 最新逐 key 內容報告仍為 11/30 的 #0003，沒有 #0004 的獨立判定。因此本輪沒有可安全接入的 #0004 新攻略；不能讓 #0004 卡片冒稱身高、體重、種族值、版本或 GO 已審過。
- main 已有 #0004 名稱、火屬性與固定官方參考圖 `assets/reference/004-charmander-official.png` blob `6b91d79a29d140e3227afb5a9a1a77ba412b362c`；#0003 五篇已審內容及其來源、查核／審核日期仍由已發布展示索引顯示。#0004 新五篇未混入索引；`data/pokemon.json` 由 GitHub Actions 專管，本輪未改。

## 今日正式網站功能

- 昨日非部署測試分支 [`26c6524`](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/26c652477ed74bee292c50f6dc9ccf8174c1eb06) 新增「✓ 只看已審攻略」篩選，只以固定 fingerprint 的 `reviewed_guides` 計數；#0004 草稿排除，與搜尋／收藏／只看有圖可組合。對應 [GitHub Actions Chromium 桌面及手機測試](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/46895189666) `completed/success`。今日從最新 main 基底只發布 `app.js`、`index.html`、`style.css`：[main `91f4271`](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/91f427143db1100a8671c2e9c643d8c6fc6b7c50)；`data/display-index.json`、待審圖片與測試 workflow 均未隨之進 main。
- Cloudflare Workers Builds 對 `91f4271` 的 check **completed/success**，build ID `c231c308-f7d0-4224-9160-b4ad1c57d7ff`。本輪 Work 雲端未登入檢查首頁，最後轉到 Cloudflare Access 登入頁；未關閉或繞過保護。直接圖片網址本輪連線逾時，沿用 12/1 同設定下 #0022／#0031 直連導向 Access 的既有證據，但**本輪未驗證直接圖網址**。沒有登入後的正式 Visit 畫面實測；GitHub 合併、Cloudflare 建置、未登入 Access 和畫面結果分列，不能說已親眼看到新按鈕。

## 官方參考圖

- 下載分支 `work/reference-artwork` HEAD `65ae302a4be323db9db4651ed1ac0f276efb143e` 已保存 #0062–#0071 十張 PNG 與同名 metadata；進度 `next_national_id=72`。本輪逐張比對 national_id、原始來源 Git blob SHA、路徑、PNG 標頭與 475×475 尺寸，將原圖／metadata 原 SHA 和展示索引 `pending_quality_review` 保存於 [非部署測試提交 `4aab265`](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/4aab265bfea6e4211f75f6654bcc168e422002b8)；沒有重下載或 AI 生圖。
- [GitHub Actions Chromium run 47116434677](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/47116434677) `completed/success`：桌面 1440px、手機 390px 驗證卡片、搜尋／篩選、詳情、版本與 GO，並驗證 #0032–#0071 待審 PNG 可解碼但卡片不可見。測試分支只有 browser check、沒有 Cloudflare 預覽部署。#0010 舊圖沒過且無新 SHA；#0032–#0071 均維持品質待審，不因解碼成功就判過或接入 main。
- 官方圖權利人、來源及 `official-reference-20261128` 條件式使用依據與專案管理者的私人使用批准分列；內部批准不冒稱權利人授權。下載／測試分支在公開 GitHub，不能稱圖片儲存私人。

## 22:00 獨立審核接力與下一輪

- 優先依 #0004 固定表、最新 guide blob `7f695c1217fbada6e305cc38303a80e327a47f3a` 逐 key 判定五篇。此前兩日審核分支未產生 #0004 報告；請把本次判定與固定 SHA 寫入有效非 main `reviews/`，或具體記錄無法執行的環境／權限原因。視覺化接到已審固定版本後，優先同步基本資料、19 組版本取得／配招及 GO；不等圖片或美編。
- 官方圖先看 #0010 是否有真正新 SHA，再依序審 #0032–#0041，逐張鎖定 PNG blob SHA。#0042–#0071 已安全備好但尚未逐張品質通過；不跳批判過。
- 本輪使用 Work 雲端 Git／Node 及已授權 GitHub 連接；必要桌面／手機畫面由既有免費 Actions Chromium 測試。主要內容發布因獨立審核尚缺而等待；等待時只完成已測的便利篩選發布與新圖安全備料，沒有修改其他排程、攻略正文或 Actions 專管基本資料。下一輪先讀最新 main、daily_focus、固定審核和圖片 SHA，再逐項發布。
