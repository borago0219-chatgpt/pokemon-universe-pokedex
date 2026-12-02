# PokéVerse 視覺化交接｜2026-12-02（台灣）

## 焦點與正式站現況

- 最新建設分支 `work/builder-main-rescue-20261126` HEAD `0e5a6e40903e7e667b1c6dba6e714585113d2710` 的 `daily_focus` 是 **#0004 小火龍**，2026-12-02；本輪未換號。五筆 key：`4:main:profile`、`4:main-series:availability`、`4:main-series:moveset`、`4:pokemon-go:capture`、`4:pokemon-go:moveset` 均仍為 `needs_review`。最新建設 guide blob `7f695c1217fbada6e305cc38303a80e327a47f3a`；其中可得性與 GO 取得於 12/2 補證。固定表 `reviews/004-fixed-scope-2026-11-30.md` blob `997ecd2e1582b1fa169b0e6046d95dfd055efd13`。截至本輪 21:43，建設分支 `reviews/` 最新內容結論仍為 11/30 的 #0003 報告，沒有 #0004 的逐 key 獨立通過決定，因此 **不把 #0004 草稿接入正式展示索引**。
- main HEAD `9b1f7cdf43f037b3a2f2ce57c25d2a84007a3833` 是 GitHub Actions 的 `data/pokemon.json` 更新；其前的 [#0003 五篇已審指南與 #0022–#0031 已審圖發布](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/9e3e2f0814797540de2568d6892271ef53576bca)、[「只看有圖」介面發布](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/a58d0c77df3ab67d202a196ea1581c7b653ba159)均仍在 main。#0004 官方參考圖已在 main，卡片／詳情可由已驗收的通用圖片索引讀取；#0004 的身高、體重、特性、種族值與攻略仍標待審，沒有假稱補齊。
- 本輪**沒有新已審內容可發布，正式 main 未由視覺化端改動**；不因圖片待審而隱藏已發布的 #0003 內容，也不以只有圖的更新冒稱 #0004 攻略完成。

## 新下載圖接線

- 下載分支 `work/reference-artwork` HEAD `dad538814ddd78759a1ac0d5305b74897a222650` 保存 #0052–#0061 PNG 與同名 metadata；`automation/reference-artwork-progress.json` 的 `next_national_id=62`。本輪逐張核對 national_id、路徑、來源 Git blob SHA 與 475×475 PNG，將原檔及 metadata 原 SHA 保存在 [非部署測試提交 f72ae5c](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/f72ae5c56352f49fd73720c453f72dff6de83c11)。展示索引將十張固定 SHA 全標 `pending_quality_review`，前端不顯示；沒有重下載或生圖。
- #0032–#0061 品質仍待個別固定 SHA 判定；既有 #0010 沒過且無替換 SHA。專案管理者從 #0002 起的私人圖鑑使用批准與第三方圖片著作權分列；共通 `official-reference-20261128` 條件式用途評估沿用，不冒稱權利人授權或 PokeAPI CC0 覆蓋圖片。下載分支公開，不能稱圖檔儲存私人。

## 測試、建置與畫面

- [GitHub Actions Chromium run 46893847198](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/46893847198) 對測試提交 `f72ae5c` **completed/success**。工作流程在桌面 1440px、手機 390px 核對搜尋、屬性篩選、只看有圖、詳情、版本／GO、已審圖顯示，以及 #0032–#0061 原圖可解碼但卡片不可見；本輪 Node loader／圖片 SHA／前端語法／diff 檢查也通過。測試分支該提交只有 browser check，沒有 Cloudflare 預覽部署；其待審圖不在 main。
- main 的 `a58d0c7`「只看有圖」與最新 `9b1f7cd` 資料更新之 Cloudflare Workers Builds 均查得 `completed/success`，build IDs 分別 `c8b7d12f-e0a9-49b1-a366-1ac3ea72e037`、`1b29b8eb-2b7f-46d9-b2d1-4693199cbe45`。前次 12/1 未登入首頁與已發圖片直連回 Cloudflare Access 302 的證據可沿用；本輪沒有改 Access 設定，**沒有登入後正式 Visit 畫面實測**。建置成功與實際畫面分開記錄。

## 給 22:00 品質審核 AI 與下一輪

- 按 #0004 固定表與最新 guide blob `7f695c1217fbada6e305cc38303a80e327a47f3a` 逐 key 審五篇，特別核對 12/2 新補兩 key；報告寫明每 key 通過／缺口及固定內容 SHA。若通過，視覺化下一輪按該固定版本同步已審 profile、主系列版本與 GO，不等待無關圖片。
- 圖片先核對 #0010 是否有新 SHA，再按順序審 #0032–#0041；#0042–#0061 已在測試分支待審，能解碼不代表品質通過。各圖的品質決定應鎖定 PNG blob SHA，與專案使用批准、第三方權利、網站技術驗收分列。
- 本輪用 Work 雲端的 Git/Node 與已授權 GitHub 連接保存成果，桌面／手機驗收由既有免費 GitHub Actions Chromium 執行；無本機使用。主要工作在等待 #0004 與下一批圖片的獨立品質決定，沒有啟動美編、便利功能或小遊戲。下一輪先讀最新 main、daily_focus、審核及圖片 SHA，再只發布通過條件的獨立項目。
