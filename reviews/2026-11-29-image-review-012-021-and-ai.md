# PokéVerse 2026-11-29 圖片未結案批次審核

台灣日期：2026-11-29。這是使用者要求「目前所有未審的圖」的當下快照。官方下載分支 `work/reference-artwork` HEAD `99eb30f9e6869fae37c7b7758afd290441cc5077`，目前獨立下載進度只到 #0021、下一號 #0022；建設審核分支 `work/builder-main-rescue-20261126` 寫入前 HEAD `28620dbc33aca0c15bb048c23c2bd4400ee74ee5`。本次只作圖片品質判定，沒有研究其他角色攻略或改 daily_focus。依本次明確的全部未審請求，將十張官方新圖及五張未結案 AI 候選圖一併結案；這不改日後每輪優先複核、再至多五張的常規節奏。

## A. 官方下載新圖：#0012–#0021

檢查 `assets/reference/` 的實際 PNG、同名 metadata 與來源 PokeAPI/sprites `sprites/pokemon/other/official-artwork/{id}.png`。十張 Git blob 與 metadata 中的 `source_git_blob_sha`、來源倉庫對應原檔 blob 完全相同；PNG 標頭皆為 475×475 RGBA。已透過 Work 雲端瀏覽器逐張打開 GitHub 圖片頁實看角色、進化階段、畫質、四角簽名／亂字／浮水印及裁切，十張均無可見品質瑕疵。這是下載來源與視覺品質核對，不是官方直接授權證明。

| 編號 | `assets/reference/` 檔名 | 固定 Git blob SHA | 品質 | 實看依據 |
| --- | --- | --- | --- | --- |
| #0012 巴大蝶 | `012-butterfree-official.png` | `ea0dfeaf0332dfc840dfdd04815f712bdd080bd8` | **過** | 翅、紅眼與觸角完整；四角無可見簽名、亂字或裁切。 |
| #0013 獨角蟲 | `013-weedle-official.png` | `b3ffa323760b86d016930e2ccf8df90a22b59158` | **過** | 頭角、鼻與尾刺完整；四角無可見簽名、亂字或裁切。 |
| #0014 鐵殼蛹 | `014-kakuna-official.png` | `97d030488089dc845189d4f71618e4de435bb27f` | **過** | 金色蛹體與眼睛清楚；四角無可見簽名、亂字或裁切。 |
| #0015 大針蜂 | `015-beedrill-official.png` | `c37bd2e6379fa14432db518d05d6fc888970af42` | **過** | 雙針、翅與條紋完整；四角無可見簽名、亂字或裁切。 |
| #0016 波波 | `016-pidgey-official.png` | `1fcdebb60aa35131281e7bac5b02d2b423fb1ed2` | **過** | 鳥形、羽冠與尾部清楚；四角無可見簽名、亂字或裁切。 |
| #0017 比比鳥 | `017-pidgeotto-official.png` | `9c5e9bf5bcaa279a3f474c0fbbab328804928703` | **過** | 羽冠、展翅與尾羽完整；四角無可見簽名、亂字或裁切。 |
| #0018 大比鳥 | `018-pidgeot-official.png` | `e3ae6c0233e26f78243fa8c0d85c3b71e6eb6894` | **過** | 長羽冠與展翅完整；四角無可見簽名、亂字或裁切。 |
| #0019 小拉達 | `019-rattata-official.png` | `cbf1fb9bb7f9fc729a61c3248976dc6f7781dd51` | **過** | 紫色鼠形、耳與捲尾完整；四角無可見簽名、亂字或裁切。 |
| #0020 拉達 | `020-raticate-official.png` | `c7ae6f2cc9e335fe94b3fe68c3215f957fd991fa` | **過** | 門牙、耳與體型可辨；四角無可見簽名、亂字或裁切。 |
| #0021 烈雀 | `021-spearow-official.png` | `ace1270b12419b1d738fa02a9ea754f0d8ab289c` | **過** | 尖喙、羽冠與翅完整；四角無可見簽名、亂字或裁切。 |

**十張過、零張沒過。** 來源倉庫 [PokeAPI/sprites](https://github.com/PokeAPI/sprites) 的 `LICENCE.txt` 對實際圖片明載 Pokémon Company 著作權；圖檔相同、可下載和無水印都不等於網站展示授權。這十張目前僅在參考圖工作分支；網站接入、展示權利、Cloudflare 存取及正式發布仍各自核對，不把「品質過」寫成 rights_review=approved 或已發布。

## B. 另存的 AI 候選與歷史遺漏圖

逐張讀 main `assets/generated/` JPEG 與其 metadata、固定 Git blob，直接目視完整畫面及四角。JPEG 檔可解碼並顯示，檔案 1024×1024；AI 圖未因官方圖過關而自動取得網站接入資格，AI 生圖及重生仍暫停。

| 編號 | 檔名（`assets/generated/`） | 固定 Git blob SHA | 品質 | 實看依據 |
| --- | --- | --- | --- | --- |
| #0002 妙蛙草 | `002-ivysaur-meadow-02.jpg` | `2a7512fbaa56e4b4d534df66e664d9fe7dbd8e42` | **過** | 花苞、葉片及藍綠身體清楚，四角無可見簽名；取代舊候選的品質判定，不自動替換網站圖。 |
| #0003 妙蛙花 | `003-venusaur-clearing-02.jpg` | `51dc73330398200247c5b4a570a3395f5e8c51d4` | **過** | 巨大花冠、葉片、四足與背部花株可辨；本版本與先前被批評不像的舊圖分開判，四角無可見簽名。 |
| #0004 小火龍 | `004-charmander-waving-02.jpg` | `9e8dd78a4e9ed3b3d267f84f59b0ab353c2b21f3` | **過** | 橘色身體、尾焰和臉部可辨，四角無可見簽名；舊候選仍維持沒過。 |
| #0005 火恐龍 | `005-charmeleon-running-01.jpg` | `4b333452c1383829f0f0c8949d8711c3b2549441` | **過** | 紅色進化型、額角、利爪與尾焰完整，四角無可見簽名。 |
| #0025 皮卡丘（歷史候選） | `025-pikachu-leaping-01.jpg` | `f6fdbf4bf2b371909dd2eb9636f3e482c4c7cda5` | **沒過** | 左下角有明顯「GL27」樣式簽名字樣，標準尺寸即可重現；角色本身可辨，但不得視為乾淨成品。 |

**四張過、一張沒過。** #0025 缺陷重現：打開該 JPEG，以原尺寸看左下角，可見 `GL27` 樣文字；severity=medium，建議僅保留歷史候選並改找來源可追溯且四角乾淨的替代圖。此圖不屬目前 daily_focus，沒有要求建設者同日研究 #0025。#0002–#0004 的舊 AI 失敗 SHA 仍按 [既有審核](2026-11-28-image-batch-002-006.md) 維持沒過；新 SHA 的過關不追認舊檔，也不恢復 AI 生圖。

## 尚未結案與交接

- 既有官方 #0010 綠毛蟲 `assets/reference/010-caterpie-official.png`，blob `b9a9b71dc52ec35e2f79342a99b2b42cbf7d63e2`，按 [2026-11-29 審核](2026-11-29.md) **沒過**：頭後方直線延伸至透明背景，原來源同 SHA；目前未見新 SHA 替代。下載任務只需找可追溯的乾淨替代版並另存／更新 metadata；審核員只複核新 SHA，不要求 Leonardo 重生。
- 目前尚未下載 #0022 以後，屬「未下載／未審」，**不算品質沒過**。下批先複核 #0010 的新版本（若有），餘額依序從 #0022 起；官方下載任務本身每次最多十隻與常規審核每輪五張分別計數。本次全部清點不要求任務超額工作。
- #0001 同 SHA 圖片沿用使用者既有品質批准，不重審。沒有改圖片檔、metadata、automation、攻略、main 或其他排程。Github 暫時回傳 503 的一次頁面失敗，以 GitHub 連接直接讀取主分支二進位 JPEG 完成補看；這些 JPEG 沒有冒稱 Work 網站預覽已驗收。

**本次新判 15 張：品質過 14、沒過 1。** `candidate_image_verified` 僅指逐張固定 SHA 的上述品質結果；`rights_review` 對新官方／AI 圖不標已批准、`preview_verified` 不因本次看圖而變真、`publication_pending` 仍為 true。網站是否展示正確圖、功能測試及公開／私人部署不是本次圖片實看結論。
