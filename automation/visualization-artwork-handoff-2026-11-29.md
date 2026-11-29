# 2026-11-29 圖片接線交接：#0012–#0021

- 本輪網站主內容焦點沿用建設分支 `automation/progress.json.daily_focus.national_id=2`；此為使用者另行授權的跨編號**圖片接線**，沒有研究或修改其他編號攻略。
- main `52c7a4a41d8a54aab2926f0908f5b6b3b9d33786` 已顯示 #0002–#0009、#0011 的官方參考圖；#0010 原圖依 `reviews/2026-11-29.md` 有橫線，仍排除索引。
- 從下載分支 `work/reference-artwork` 移入 #0012–#0021 共十組已保存的原始 PNG 與同名 JSON metadata，未重新下載或生成。檔案、大小、Git blob SHA、編號和來源逐檔匹配；雲端執行器用圖像檢視十張，沒有以此取代獨立品質審核。
- 安全測試分支 `work/visual-bulbasaur-art-release-20261125` 的 `data/display-index.json` 已為十圖建立編號、實際路徑、PNG/metadata SHA、來源和現有權利評估的索引項，但 `display_decision=pending_quality_review`、`project_approval.quality=pending`、`browser_acceptance.status=pending`。目前 app.js 必須同時看到 `approved_reference_context` 與品質 `approved` 才載入，故 **#0012–#0021 尚不會顯示**，不冒稱已正式上線。
- 候選索引提交 `e31cda0b051339c2af55cea365e48c646d40f6a5`；包含新增十組素材、展示索引及擴充既有免費 Chromium workflow 的 SHA/PNG/瀏覽器解碼檢查，沒有改 main 或資料更新工作流程。測試連結：https://github.com/borago0219-chatgpt/pokemon-universe-pokedex/actions/runs/46253305302 （以實際結果為準）；本機以 Work 雲端執行器 `node --test tests/visualization-artwork-012-021.test.cjs` 2/2 通過。
- `reviews/2026-11-29.md` 已指明下一批獨立品質複核為 #0012–#0016；請審核者針對固定 PNG SHA 逐張記錄過／沒過及具體缺陷，#0010 替代圖有新 SHA 時另審。#0017–#0021 留下一批，不提前假定過關。已核的共通權利評估可沿用，若來源／用途／曝光實質不同再評。
- 品質決策到位後，視覺化角色只對通過的固定圖片改 `display_decision` 和品質欄，沿用既有來源／權利／專案用途紀錄，再用免費 Chromium 跑卡片、詳情、測驗圖片解碼和桌面／手機；通過後只整合必要素材與索引到 main，核對 Cloudflare check 和私人 Access。被拒圖只保留候選，不隨發布。
