# PokéVerse 視覺化交接：2026-12-15 — #0009 水箭龜

## 本輪環境與焦點

- 台灣日期：2026-12-15。
- 實際環境：Work GitHub 連接備援＋既有 GitHub Actions Chromium＋Work 雲端瀏覽器。
- Git HTTPS 讀取失敗：`SSL certificate problem: self-signed certificate in certificate chain`；未關閉 TLS 驗證，改用已授權 GitHub 連接。
- 建設分支 `work/builder-main-rescue-20261126` 的 `automation/progress.json` blob `418871b8a28c8ab08b622445139f58c9062cbbf4` 仍鎖定 #0009 水箭龜，date=2026-12-13、status=incomplete；2026-12-15 20:00 任務沒有新的進度寫入，不自行換號。
- 最新獨立審核：`reviews/2026-12-14.md` blob `4010535fde3870b9fd1c351fca795417743df2fd`，提交 `e42302723a513317f6eb6660d2ee91fc793d1ae2`。
- 指南固定版本：`data/guides.json` blob `6739220ce3218b7acd0fa3356ea6557826a9f4ca`。
- 主要工作有可執行項目，因此未啟動美編、便利功能或小遊戲。

## 已接入並發布的已審內容

新增 `data/display-supplement-20261214.json`，固定四篇審核通過的 #0009 快照：

1. `9:main:profile`，fingerprint `5ea96d98:1566`
2. `9:main-series:availability`，fingerprint `6d6c2089:7528`
3. `9:pokemon-go:capture`，fingerprint `22ec3980:2164`
4. `9:pokemon-go:moveset`，fingerprint `00a232bb:2112`

網站現在可依既有通用系統展示：

- 水箭龜中文名稱、身高 1.6 m、體重 85.5 kg、特性、種族值與進化路線。
- G01–G19／44 個版本條目的主要取得方式。
- Pokémon GO 25+100 糖進化、普通／超級團體戰、Max 資格、服裝與歷史／現況邊界。
- GO 一般與限定招式、PvE／PvP 用途及來源。
- 來源連結、資料查核日 2026-12-12、審核日 2026-12-14、內容審核通過標記。

未接入 `9:main-series:moveset`。審核 M1 指出 G04/G05 誤寫第 3 代衝浪會打隊友；正確應為第 3 代只打兩名對手、第 4 代起才包含相鄰隊友。該篇維持隔離，等待建設者最小修正與重新審核，不影響上述四篇發布。

## 已接入並發布的圖片

依 2026-12-14 審核的固定 SHA，接入官方參考圖與同名 metadata：

| 編號 | 圖片 blob SHA | metadata blob SHA |
| --- | --- | --- |
| #0092 鬼斯 | `4f94a649a01a404aadbe3a708b79b6c21f017954` | `d8cbd7017fb1dc15cfabc7e446481736a95e7bd0` |
| #0093 鬼斯通 | `b42c56542042c4557af8d5ad49ed284647e39ee8` | `354d690da691357bd8ab3c7fb969320c72beff0e` |
| #0094 耿鬼 | `91ed467ffb7544ecea1e621547236f7ce9f9da9b` | `04c893f85e27845f025cc9d6cbbce81209a27d6d` |
| #0095 大岩蛇 | `f6d6b9a2e9bec460af7d725a6db236b8382298fb` | `cdaf34657cf3f294b388ab210c8acb781582ce9f` |
| #0096 催眠貘 | `7c43969e3b6ed0612b3d2c26546d67c526f5b8b5` | `a3634ba3f309636496fe6f92e2b035bbda990ebc` |
| #0097 引夢貘人 | `44bbfa3b5a6a73a96e1bb684b1c58915da4d8479` | `f6e19041e90ff6e60f377f6ae733139e39a745e9` |
| #0098 大鉗蟹 | `113f028823aad2df5b2fac10daf26516aa4960e3` | `8c6c019c3c31fd922a26dc9fc3630c6ff57e88c1` |
| #0099 巨鉗蟹 | `29ac4395d32da37b2ebc1eb0dadafe023b43c31e` | `99eeda209a7e5ad02ab2dcaabbba87f628cde47f` |
| #0100 霹靂電球 | `6c16bf1ec27aaea226338449a0bb80122a8f471c` | `78296481bee89a367cdd88faca4bf202382d5813` |
| #0101 頑皮雷彈 | `6ee73d8232064ca465eef4dc3a17c44325ef88d8` | `a5da215ae0144989d906d068ecd619e3c14ab669` |

權利標示沿用 `official-reference-20261128`：有條件風險／情境參考用途、非商業圖鑑脈絡、保留來源與 ©Pokémon 等權利標示、Access 不放寬；專案內部批准不冒稱第三方授權。#0010 原瑕疵圖固定 SHA `b9a9b71dc52ec35e2f79342a99b2b42cbf7d63e2` 仍維持隔離，未被本批覆蓋。#0102 之後尚未有本輪可沿用的品質決定，未接入。

## 測試、發布與正式站狀態

- 候選提交：`1d75a797b7459e90fed0c5210796648048f69bff`
- GitHub Actions：Visual browser checks run [49551534371](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/49551534371)，conclusion=success。
- 驗收範圍：Chromium 桌機 1366×900、手機 390×844；#0009 中文名、基本資料、版本、GO、來源日期、四篇通過／一篇隔離；#0092–#0101 圖片檔與卡片／詳情解碼；#0010 hold；搜尋與屬性篩選；無 pageerror。
- 正式 main 提交：[6891f61b14547062bdaac7d147db3ff892eb5f19](https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/commit/6891f61b14547062bdaac7d147db3ff892eb5f19)
- 正式提交只含顯示補充索引與 #0092–#0101 圖片／metadata；測試檔及 workflow 未合併 main。
- Cloudflare check：GitHub 連接截至交接時尚未回傳此提交的 check/status，故建置狀態標記「未由本輪工具確認」，不是失敗。
- Work 雲端瀏覽器實際開啟正式網址後被導向 Cloudflare Access「Log in to pokemon-universe-pokedex」頁，確認未登入者仍受保護；未登入後台，故本輪沒有冒稱已看到正式站登入後新畫面。

## 給 22:00 品質審核 AI

1. 沿用四篇固定 fingerprint 與 12/14 審核，不重審沒有實質改變的內容。
2. 只重核建設者若修正的 `9:main-series:moveset` M1 句子與來源；未修前保持隔離。
3. 可讀 run 49551534371 與 main 6891f61b，分開判定內容、技術測試、Cloudflare check 與登入後正式畫面。
4. 圖片下一批從 #0102–#0111；#0092–#0101 已接入，不重複下載或重審相同 SHA。
5. #0009 尚未整隻完成，不能因四篇已發布就推進 #0010。
