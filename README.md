# AZA-Agent-Chat-Archive

將 ChatGPT、Gemini、Grok、Claude 與本機 AI Agent 的可見對話，匯出為方便保存、搜尋的 Markdown。這是單篇對話匯出工具，不是帳號完整備份，也不能還原成可繼續執行的工作階段。

## 網頁對話匯出器

### 安裝

1. 安裝瀏覽器擴充套件 [Tampermonkey](https://www.tampermonkey.net/)。
2. 點選下方適用的腳本並在 Tampermonkey 確認安裝。
3. 重新載入對話頁面。

| 網站 | 安裝連結 |
| --- | --- |
| ChatGPT | [安裝 GYC - ChatGPT](https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-chatgpt.user.js) |
| Gemini | [安裝 GYC - Gemini](https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-gemini.user.js) |
| Grok | [安裝 GYC - Grok](https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-grok.user.js) |
| Claude | [安裝 GYC - Claude](https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-claude.user.js) |

### 使用

1. 開啟要保存的對話，點擊頁面右下角的站點圖示。
2. 選擇匯出方式：
   - **API**：讀取網站結構化資料；ChatGPT 僅支援個人對話，Grok 支援 grok.com 的一般對話與專案內已保存對話（`/project/…?chat=對話ID`）。
   - **DOM**（介面上的「正常匯出」）：捲動掃描頁面，不呼叫 API；群聊與 X 版 Grok 使用此方式。
   - **COM**（介面上的「綜合匯出」）：1.5.0 起四站都以頁面為正式正文。API 用於核對，未配對或有疑義的 API 內容留在文末待確認附錄。
   - **到頂端**：載入並回到對話頂端，不下載檔案。
3. 檢視來源數量與警告。平常只需下載 COM 的 Markdown；核對報告、API／DOM 副本需要時再另存。

ChatGPT 向上每次只移動半個視窗，逐段載入，不直接跳到頂端；等待與判定維持原本的 500ms 及連續兩次穩定；不設固定輪數，未到頂端且位置與內容連續 10 次不變才放棄。向下掃描維持 250ms。「到頂端」、正常與綜合匯出共用此設定。每次程式捲動前先送出同方向的 wheel 事件，避免 ChatGPT 把非使用者捲動拉回底部。

四家腳本在到頂端、正常匯出與綜合匯出期間，右下角都會顯示「⏹ 停止」。按下後，在下一次等待結束時中止，不產生檔案；綜合匯出也不會只交出 API 結果。

API／DOM／COM 日常檔名皆為 `{站碼}_{對話名稱}_{yyyyMMdd_HHmmss}.md`，例如 `GPT_對話名稱_20261101_181621.md`；站碼為 `GPT`／`CLD`／`GEM`／`Grok`，不標模式、不加批次序號或不完整尾碼。只有綜合對話框另存的偵錯副本與報告加 `_API`／`_DOM`／`_REPORT`（在 `.md` 前）。

API／DOM／COM 共用閱讀格式：檔頭只列對話時間範圍與網址；每則以 `# User N`／`# Model N` 一級標題分隔，可在 Obsidian 整則折疊；歷史缺漏、分支未確認或未輸出的未知內容以單行「不完整」標記。引用、附件及已證明可見的處理狀態各佔一行，雙來源補充資料合併去重；無網址的引用保留名稱。來源失敗、相對時間、結構核對及正文差異等資訊只進報告，不混入正文。

### 範圍與限制

- 匯出器在本機瀏覽器產生檔案，不會自行把對話上傳到其他服務；匯出內容仍受你選擇的下載位置及其同步設定影響。
- 附件本體不嵌入 Markdown；圖片通常只保留可取得的提示／佔位文字，不是圖片備份。
- 網站內部 API、頁面結構可能改版。未知內容、歷史不完整、分支不明或來源失敗會以警告呈現；訊息 ID／角色／順序對上，不等於正文逐字相同或未知元件完整。
- ChatGPT 核對 ID、角色、順序，另提示單則純文字疑似尾端截斷，未驗證逐字一致性。Claude、Gemini、Grok 優先用唯一 ID 配對，缺 ID 時依角色、順序和可見文字推定，再比較各站渲染後正文。

### 舊對話檔轉換

本機工具 `scripts/migrate-web-exports.js` 依 Markdown 內容辨識網頁匯出與本機 Skill 歸檔，不限四站檔名，也涵蓋任務資料夾的 `conversation.md`。先指定資料夾預覽，確認每檔驗證與摘要後才套用：

```sh
node scripts/migrate-web-exports.js "D:/Exports" --rename
node scripts/migrate-web-exports.js "D:/Exports" --apply --backup-dir "D:/Export-Backups/content"
node scripts/migrate-web-exports.js "D:/Exports" --apply --rename --backup-dir "D:/Export-Backups/rename"
```

- `--exclude 詞1,詞2` 比對相對路徑（含父資料夾）；`AUTO_BACKUP_` 開頭的檔案／資料夾一律排除。排除範圍不讀取、不轉換、不改名。
- 預設 dry-run；`--rename` 只把改名加入計畫，沒有 `--apply` 不會寫入。`--apply` 單獨使用只轉內容；加 `--rename` 才同時改名。
- 套用前備份原始位元組到指定資料夾，保留相對路徑；備份資料夾須在來源之外，既有備份不覆寫。請先關閉可能同時修改來源的程式。
- 套用改名需 Windows PowerShell，使用 [.NET `File.Move` 的不覆寫版本](https://learn.microsoft.com/en-us/dotnet/api/system.io.file.move)；其他平台僅支援 dry-run 與內容轉換，不退回會覆寫目標的改名方式。
- 目標已存在或多檔指向同一名稱時，整檔跳過；`(1)` 等重複檔只列報告，不刪除。catalog 與筆記中指向舊檔名的連結不會自動更新。
- 舊 User／USER 與 Model／MODEL／ASSISTANT／Assistant／ChatGPT／Grok／Perplexity 分隔轉為 `# User N`／`# Model N`，各自編號。只接受從 1 起連續的各角色編號或全域編號；不連續時整檔跳過。無編號 User 可轉換，未知分隔保留並列警告。
- 正文程式碼外的一級標題降為二級；移除網頁「來源網站」檔頭，Skill 的原有檔頭與歸檔註解保留。BOM、換行格式及程式碼字面內容保留；沒有可辨識對話分隔的普通筆記不轉換。
- 每檔回報轉換前／後分隔數、正文位元組比較，以及對預覽結果再轉一次的冪等性。正文比較兩側共用轉換器的中繼資料規則，排除生成檔頭、逐則時間及 Gemini 程式碼外引用等允許變更，再去掉分隔／標題井號；其餘正文、空白、BOM、換行與程式碼仍逐位元比較，少一個字也會失敗。
- 合成回歸：`node tests/check-web-export-migration.js`、`node tests/check-conversation-conversion.js`、`node tests/check-migration-selection.js`。真實資料的預覽報告留在私人暫存，不加入版本庫；未經明確核准不套用。

## 本機 Agent Skill

[AZA-Agent-Chat-Archive Skill](skills/AZA-Agent-Chat-Archive/) 可歸檔 Antigravity、Codex、Grok Build、Command Code、OMP、Claude Code 與 Hermes 的可見對話。將 skill 目錄安裝到 Agent 支援的 Skills 位置，再要求 Agent「使用 AZA-Agent-Chat-Archive 歸檔目前對話」。首次使用依提示設定輸出資料夾與命名方式。

各 Harness 的安裝位置、命令、支援邊界與保存規則，請依序參閱：

- [Antigravity](skills/AZA-Agent-Chat-Archive/harnesses/Antigravity.md)
- [Codex](skills/AZA-Agent-Chat-Archive/harnesses/Codex.md)
- [Grok Build](skills/AZA-Agent-Chat-Archive/harnesses/Grok.md)
- [Command Code](skills/AZA-Agent-Chat-Archive/harnesses/CommandCode.md)
- [OMP](skills/AZA-Agent-Chat-Archive/harnesses/Omp.md)
- [Claude Code](skills/AZA-Agent-Chat-Archive/harnesses/Claude.md)
- [Hermes](skills/AZA-Agent-Chat-Archive/harnesses/Hermes.md)

Skill 只匯出可見對話，不保存隱藏推理、工具活動或引用檔案；OMP 會將主對話及可取得的 subagent 對話保存為任務資料夾。它不是來源工作階段或完整檔案備份。

本機 Skill 與網頁端同樣使用 `# User N`／`# Model N`（各自編號），正文的非程式碼一級標題降為二級；原有歸檔註解及 Harness、來源資料夾等檔頭保留。合成驗證：`powershell -NoProfile -ExecutionPolicy Bypass -File skills/AZA-Agent-Chat-Archive/scripts/Test-AgentChatArchive.ps1` 與 `python skills/AZA-Agent-Chat-Archive/scripts/Export-HermesChat.py --self-test`，含列出、搬移後重新歸檔及 OMP bundle 流程。

## 開發與驗收

每次更新先用[變更與回歸檢查清單](docs/CHANGE_CHECKLIST.md)圈出影響範圍，交付前依同一份清單記錄驗證結果。

四站共用的輸出格式見[輸出規範](docs/OUTPUT_SPEC.md)。解析契約、三來源核對方式及已知驗證範圍，請見[匯出驗收規格](docs/EXPORT_VALIDATION.md)；修改本專案前先讀 [AGENTS.md](AGENTS.md)。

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
