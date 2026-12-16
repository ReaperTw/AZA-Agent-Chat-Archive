# 開發與驗收

每次更新先用[變更與回歸檢查清單](CHANGE_CHECKLIST.md)圈出影響範圍，交付前依同一份清單記錄驗證結果。

四站共用的輸出格式見[輸出規範](OUTPUT_SPEC.md)。解析契約、三來源核對方式及已知驗證範圍，請見[匯出驗收規格](EXPORT_VALIDATION.md)；修改本專案前先讀 [AGENTS.md](../AGENTS.md)。

共用配對、渲染與整合對話框的來源是 `userscripts/shared/export-renderer.js`。修改來源後執行 `node scripts/build-userscripts.js`，將標記區段內嵌回四個單檔 userscript；不要手改產物的共用區段。`node scripts/build-userscripts.js --check` 檢查產物是否同步。

回歸：逐一執行 `tests/check-*.js`（`check-export-parity.js` 需私人證據，略過）。`check-render-snapshots.js` 以規範 fixture 逐字比較四站 × API／DOM／COM，並檢查不完整標記與補充資料去重；ticket 01 的重構前快照保留在該次 commit。`check-shared-renderer.js` 檢查共用區段同步及手改產物的偵測。DOM fixture 與即時登入三來源驗收另依驗收規格執行。

啟動驗收規格中的本機 HTTP server 後，可開啟 `tests/check-shared-dialog.html`，以純合成資料操作四站共用對話框、下載 callback 與 Gemini 差異分頁；此頁不讀取登入對話。

`tests/check-export-delivery.html` 在隔離 iframe 驗證四站真實選單排列、版本提示，以及 API／DOM 副本與單獨匯出的 Blob 正文逐字一致。下載介面以合成替身接收 Blob，不會下載真實對話；報告另驗來源取得狀態、引用／附件計數與資訊提示。`check-export-delivery.js` 鎖定完整差異不截短及未知 metadata 不冒稱為零。

`check-export-filenames.js` 鎖定四站 × 日常／API 副本／DOM 副本／報告的檔名；瀏覽器交付 fixture 也會核對真實 callback 產生的四種名稱。

Grok 1.4.8 修正專案對話網址的 `chat` 參數辨識，API／綜合匯出皆適用；沒有對話 ID 的專案首頁仍不支援 API。網址回歸及兩個實際匯出入口的合成 HTTP smoke 通過；未完成登入 API／DOM 三方驗收，隔離瀏覽器啟動失敗，未驗證實際畫面。

Grok 1.4.9 修正 API 比較正文誤吃單個 `~` 的問題，保留頁面原樣顯示的符號，雙 `~~` 刪除線仍按 Markdown 呈現。即時差異報告已確認 7 筆為此解析問題；另 2 筆僅 API 有的訊息仍待分支／DOM 完整性確認。回歸與合成 16／14 則比較 smoke 通過；偵錯連線中斷後未重連，未宣稱修正版已通過即時三方驗收。

Claude 1.4.6 統一工具選單由上到下的排列：到頂端、綜合匯出、API 匯出、正常匯出，與其他三站一致。

Claude 1.4.7 修正 DOM 掃描時較早訊息延遲載入而被追加到末尾的排序問題，改以快照中既有訊息的穩定識別碼定位插入；無識別碼時保留原有重疊比對。16 則訊息的延遲載入回歸由整合 19 則／6 筆差異恢復為 16 則／0 差異，並驗證局部快照插入、重複正文及較長版本保留。`node tests/check-claude-combined.js` 通過；隔離瀏覽器進入登入頁，未完成登入 API／正常匯出／獨立 DOM 三方驗收。

Gemini 1.4.21 修正 User 行緣空白／空行的假衝突；比較仍保留字間與程式碼空白差異。DOM 正文與純文字比較分離，正常／DOM-only 匯出保留粗體、清單及程式碼 Markdown。已識別 elicitation 接受額外屬性與屬性換序；API／COM 皆只輸出可見標籤，舊回答未顯示的群組略去，未知元件與程式碼範例保留。

Gemini 1.4.23 修正正常與綜合匯出漏掉使用者編號清單的問題。頁面匯出保留清單順序、編號與文字；編號或正文真的不同仍會回報差異。

Claude 1.4.14 修正來源清單標籤的排版差異誤報為正文衝突，以及 DOM 混入「建立文件」等操作按鈕的問題。只有末尾 `Sources:` 搭配純連結清單才分列為引用 metadata，原始來源清單仍保留於匯出；未識別文字、正文標點與程式碼空白仍照常比較。Claude parser／整合回歸與 `tests/check-claude-dom.html` 通過；下載報告的重建 DOM 重播由 1 筆衝突降至 0，保留 16 個來源連結。未完成即時登入三來源驗收。

Claude 1.4.15 補上 Haiku 樣本中助理正文的字內撇號排版：API Markdown 的一般文字依頁面將 `It's` 呈現為 `It’s` 後比較，不改寫匯出原文；程式碼、跳脫字元、使用者文字與其他標點仍保留字面差異。Claude 回歸及隔離瀏覽器 fixture 通過；Haiku 下載報告的兩則訊息經重建 DOM 重播由 1 筆衝突降至 0，5 個來源連結完整保留，非即時登入三方驗收。

Claude 1.4.17 修正使用者的 Markdown 編號清單被頁面排版後誤報為正文衝突。綜合匯出核對頁面的實際編號和文字，保留 API 原文；編號或文字真的不同時仍並列兩版。指定登入樣本 8 則訊息的衝突由 1 降至 0，獨立頁面擷取的正文也一致。
