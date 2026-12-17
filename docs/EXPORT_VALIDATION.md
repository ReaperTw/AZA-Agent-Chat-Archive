# 匯出一致性驗收

本文件定義三來源驗收與正文／metadata 比較規則。[`../AGENTS.md`](../AGENTS.md) 要求相關變更依此驗收。三來源均須獨立取得，分別確認目前分支與完整歷史；各平台依匯出契約評分。不得把模擬資料或舊證據重播宣稱為登入實測。

開始驗收前，先用[變更與回歸檢查清單](CHANGE_CHECKLIST.md)選出本次須查的情境；驗收結果依清單的交付格式記錄。

## 掃描不完整時的下載（Gemini 1.5.6，其餘 1.5.5）

執行 `node tests/check-export-delivery.js`。以 Node 模擬 DOM，呼叫 Gemini 的 `showCombinedResults`，舊版在歷史未完整時拋出 `ReferenceError: result is not defined`。修正後驗證歷史未完整、僅 API、僅頁面、正文不同及相同時均可按下載並取得單份 Markdown Blob。兩側皆失敗時不顯示整合下載。未使用登入中的瀏覽器，未驗證實際落盤。

## 四站單一正文匯出（Gemini 1.5.5，其餘 1.5.4）

整合檔只存頁面訊息，沒有頁面訊息才依 API 順序輸出。舊版附錄規則僅適用於歷史檔案。以合成資料驗證缺漏、重複回合、程式碼、元件及單一來源。另用 30 萬字元的差異版本確認短正文不會隨另一份回答增長。未操作瀏覽器，未驗證即時三來源。

## Gemini 1.5.4 未驗證元件

`node scripts/build-userscripts.js --check` 會自動執行下列兩項回歸測試。以舊報告重播第 2、4 則，兩則正文均相符，待確認附錄為空。

執行 `node tests/check-gemini-api.js` 與 `node tests/check-export-delivery.js`。以合成資料檢查獨立成行的未知元件標記。其餘正文相符時，附錄只收標記，報告另列來源位置。元件內文或後續段落缺字仍須列為正文差異，保留完整 API 版本。程式碼範例不得被當成元件。本次未操作瀏覽器，未重新驗證即時三來源。

## Gemini 1.5.3 商品卡

本機 6 則比對報告的第 2、4 則共含 15 個商品卡標記。重播時從頁面匯出移除列首清單符號與粗體標記以重建可見文字，兩則均由衝突變為相符，整合正文保留頁面 Markdown，待確認附錄為空。單獨 API 匯出保留原始標記。執行 `node tests/check-gemini-api.js` 與整合、快照測試。未操作瀏覽器，未重新驗證即時三來源。

## Gemini 1.5.2 回合擷取與正文

- 1.5.1 登入介面重現兩組問題。14 則中兩筆含圖片與收合的說明標記。108 則重測分別有 28、39 筆差異，後一次本機報告有 152 處 API 引用緊接標點、頁面在相同位置換行。原頁抽查 52 個單獨標點 span，實際與前文同一行。只在含引用的段落處理相鄰標點，不全面刪除換行與符號。
- 頁面純十六進位回合識別碼只在目前 API 能對應時補前綴。未覆蓋所有回合時分段掃描，依相鄰訊息插入晚到內容。共用配對器在沒有共同 ID 時優先考慮前一個提問，避免漏輪後配到別題的同字回答。ChatGPT 保留既有多 ID 核對。
- 回歸使用 `tests/check-gemini-scan.html`、`tests/check-gemini-dom.html`、`tests/check-export-delivery.html` 與 Node Gemini、整合和配對測試。合成、報告重播與登入介面檢查分開，沒有獨立完整 DOM 的樣本不列為三來源驗收。

## 四站 1.5.1 選單與部分歷史

- 原本的停止按鈕會蓋住匯出選項。執行 `node tests/check-manual-stop.js` 和隔離 Brave 的 `tests/check-export-delivery.html`，確認四站 16 個操作在 320 × 360 視窗內原位切換，鍵盤焦點、取消、巢狀收集與復原通過。四站下載 Blob、來源失敗提示與附錄，以及三站 DOM fixture 通過。
- Gemini 畫面停在頂端且掛載數少於 API 時，延長等待後往下收集。用 54 回合預期值、40 回合合成頁面測試，保留 80 則頁面訊息並回報歷史未確認。若始終無法穩定到頂，仍回報失敗。
- 以上為本機合成測試。未使用私人重播或登入中的三來源，未確認真實對話的完整性。

## 四站 1.5.0 綜合匯出

- 影響範圍為四站 COM、比對報告與下載對話框。Claude 的 DOM 另保留可辨識的使用者清單編號，Grok 捲動合併排除不同 ID 的重複文字。獨立三來源驗收標準維持不變。
- 正式正文依頁面順序。ChatGPT 沿用多 ID 契約，單一純文字 API 訊息以頁面全文開頭且有額外尾段時提示可能截斷。其餘三站使用唯一 ID，Gemini 回合 ID 另加角色。沒有共同識別欄位時按角色、順序與可見文字配對並標示推定。雙方都有 ID 卻不符、重複或順序矛盾時保留未配對內容。超過 1,600 萬個比較格且無法逐項直接對應時，只配對有序唯一 ID。
- 測試基準為兩回合重複回答造成誤配。舊版將四則整合為六則。新版保留四則正文，兩個不同的回答版本另列附錄。另測 14 則中有 2 則正文差異、跨輪缺漏、來源失敗、分支不明與截斷。執行 `node tests/check-page-first.js`、下方 Node 回歸與 `node scripts/build-userscripts.js --check`。
- 隔離 Brave 合成測試通過四站 `tests/check-export-delivery.html` 的選單、版號、下載 Blob、檔名、警告與附錄，以及 ChatGPT、Claude、Gemini 的 DOM fixture。這次未取得即時登入三來源或私人樣本重播，未確認真實頁面的共同 ID 覆蓋率、引用或進度完整性。

## ChatGPT 1.4.9+ 結構核對

ChatGPT 1.4.9 起採頁面優先契約：API 證據保存目前父鏈的訊息 ID／角色／順序與完整性；正常擷取保存 DOM 正文及來源 ID；獨立完整 DOM 另行取得正文。核對 API／正常擷取的訊息結構，以及正常擷取／獨立 DOM 的角色、順序、文字。後者只允許換行編碼、NBSP 與首尾空白正規化；附件提示與引用 metadata 分開。API 正文一致性固定為未驗證。

ChatGPT 1.4.10 允許頁面明確列出多個來源 ID 時，以連續、同角色、各自唯一且沒有重複配對的 API 訊息核對同一 DOM 段落，並逐項保存 API 補充資料。不同角色、非連續 ID、重複 ID 與未知內容仍保留警告。前置進度只在助理 `commentary` 且 `is_thinking_preamble_message === true` 時排除；不要求同 exchange 的完整 final。未標記 commentary、字串 `"true"`、正式 final 均不刪除。

ID 全部對上只代表訊息結構核對完成，不代表同一 ID 內的文字逐字相同、沒有截斷，或未知元件已完整擷取。無法提供 ID、重複 ID、角色／順序異常、分支／歷史不明均明確警告；時間戳缺失提示不單獨判為歷史缺漏。未配對 API 訊息另列核對報告，標示原 API 索引與角色，不自動混入正文。疑似漏抓與分支差異尚未證實時，不冒稱已補齊。

API 失敗時仍可保存 DOM 正文，核對標為未完成。DOM 失敗時僅用 API 匯出並註明來源；兩側均失敗不提供空白整合檔。收集期間換對話仍停止核對。DOM 不主動展開思考區，並略過已識別展開區，以及沒有原生訊息 ID 的 tertiary 處理摘要。原生 `hidden` 容器中的訊息不屬於可見正文，即使具有訊息 ID 也須排除；同一群組拆出的片段同樣適用。只是在視窗外的正常訊息仍保留。單獨 API 匯出仍保存來源文字與上述保守篩選結果；可另存 API／DOM 原文。

## Claude、Gemini、Grok 與舊版 ChatGPT 三方正文診斷

1. 等待生成結束，確認同一對話與目前選取分支。逐段載入全部頁面歷史，獨立擷取並核對 DOM；不可拿匯出器解析結果當 DOM 證據。掛載節點數或訊息數相等不足以證明完整。只有已知完整歷史、目前分支，且獨立 DOM 擷取完成，才能標記 `complete: true`。
2. 比較正文訊息的角色、順序與文字。只允許換行編碼、NBSP 與正文首尾空白正規化；不可丟棄未知文字、合併訊息或放寬正規化。圖片本體忽略；來源引用及已證明的工具／工具前進度可另行標註，未證明的內容仍屬正文並照常比較。正文差異是正文差異；純引用或進度 metadata 差異不得稱為缺少正式答案。
3. 在版本庫外保存私人 JSON 證據。`conversation`、`branch` 在各模式應一致且去識別；每個 capture 有 `complete` 與獨立的 `messages` 正文：

   ```json
   {
     "provider": "claude",
     "api": {
       "conversation": "private-chat-A",
       "branch": "selected-branch-A",
       "complete": true,
       "messages": [{ "role": "user", "text": "Example" }],
       "references": [{ "messageIndex": 1, "label": "Source", "url": "https://example.test" }],
       "process": [{ "messageIndex": 1, "text": "Searching…", "evidence": "Observed in the UI before the answer." }]
     },
     "normal": { "conversation": "private-chat-A", "branch": "selected-branch-A", "complete": true, "messages": [{ "role": "user", "text": "Example" }] },
     "dom": { "conversation": "private-chat-A", "branch": "selected-branch-A", "complete": true, "messages": [{ "role": "user", "text": "Example" }] }
   }
   ```

   `references` 與 `process` 是可選 capture 欄位；缺少或 `null` 表示未驗證，`[]` 表示已檢查且沒有項目。`messageIndex` 以該 capture 的正文 `messages` 為準，從 1 起算。引用須保留標籤與 URL；進度須有非空 `evidence`，說明實際觀察到的 UI／協定證據。不得只因文字不是 final channel 就把它歸為 `process`；未證明的工具進度／前置文字不得移出正文。
4. 執行 `node tests/check-export-parity.js <私人證據.json>`（在專案根目錄）；也可用 `-` 從 stdin 輸入。四家都提供 `api`、`normal`、`dom` 三份獨立 capture。報告分別列出 `body`、`references`、`process` 的 `match`／`different`／`unverified`，並標示 `bodyPassed`。結束碼 0 表示已驗證正文一致，1 表示正文訊息角色／順序／文字有差異，2 表示證據不完整或無效。exit 0 不代表引用、進度或全部欄位都一致；metadata 有差異或未驗證仍須如實呈現。報告不得輸出正文、URL 或私人識別資料。
5. 分別記錄歷史、文字解析、分支確認及 DOM 證據狀態。比較器只檢查所提供證據，不能自行證明擷取獨立或完整；來源不明、缺登入或未完成 DOM 擷取均為未驗證。

比較器回歸：`node tests/check-export-parity-test.js`（專案根目錄）。模擬資料與 parser 測試不能替代登入實測。

## 已知驗收證據

ChatGPT 1.4.10：parser／整合回歸通過；22 篇皆已產生修正版匯出，全部 22 篇現已完成即時頁面核對，待確認 0。最後 7 篇也已相對先前獨立 DOM 驗證。此為訊息結構核對，不代表 API／DOM 逐字相同；不可擴大宣稱未涵蓋的內容或 metadata 已驗證。

ChatGPT 1.4.12：一篇新樣本的額外 DOM 訊息位於原生 `hidden` 容器，API 同 ID 有明確前置進度標記。讀取即時 API／DOM 後，在 Chromium 的獨立 HTMLDocument 重播：DOM 由 5 則降為 4 則，API 4 則、待確認 0，四則可見訊息 ID 全部保留。原生 DOM fixture 通過隱藏訊息／群組片段排除、視窗外訊息保留及原有正文回歸。介面標題節點已改為 `AZA-Agent-Chat-Archive / ChatGPT`；未在使用者工作頁重載新版，也未驗證實際畫面排版。

ChatGPT 1.4.19：向上載入改為與 Gemini 相同的 800ms 間隔、連續四次穩定確認與 80 次上限；向下維持 250ms。`node tests/check-chatgpt-scroll.js` 通過，涵蓋每頁延遲 2.2 秒、歷史插入後視窗位移、一般／反向容器，以及持續載入不得回報成功。此為虛擬時鐘回歸；隔離 agent-browser 啟動因找不到 Chrome 失敗，未完成登入對話三來源或實際頁面驗收。

ChatGPT 1.4.20：向上改為每步半個視窗，不直接跳到最舊邊界；步數上限隨初始捲動距離估算，最高 5000 次。沿用延遲歷史回歸並新增每步位移限制，涵蓋一般／反向容器；未完成即時頁面三來源驗收。

ChatGPT 1.4.21：依要求還原 500ms 等待、連續兩次穩定及 40 次固定上限，僅保留向上半個視窗的步進；向下不變。延遲歷史 fixture 使用實際載入提示的模擬，未顯示載入提示的延遲不再由加長穩定窗口涵蓋。未完成即時頁面三來源驗收。

ChatGPT 1.4.22：即時頁面（scrollHeight 6633、視窗 722）。`findScrollContainer()` 選中的是正確的可見 `thread-scroll-container`，頁面另有多個先前對話留下的隱藏容器，其 scrollHeight 為 0，不會被選中。在一個連續切換多個對話後的工作階段裡，單純設定 `scrollTop` 往上捲，連續兩輪都在約 1940～2300 被拉回底部 5911；不送合成 `scroll` 事件也一樣，真實滾輪則不會。改成每次程式捲動前先送出同方向的 `WheelEvent` 後，同一頁從 5911 逐步捲到 0。之後在重新載入頁面、單次切換對話、連續切換 7 個對話三種情況下，單純設定 `scrollTop` 都能捲到 0，未能重現拉回底部。因此 wheel 事件只是緩解措施，觸發條件與根因仍未確認。stick-to-bottom 回歸在舊碼會失敗，新碼通過。即時驗證是在頁面注入相同邏輯，不是已安裝的腳本；未完成需要載入舊訊息的長對話與三來源驗收。

ChatGPT 1.4.23／Claude 1.4.16／Gemini 1.4.22／Grok 1.4.16：四家都加入手動停止。執行期間顯示「⏹ 停止」，按下後在下一次等待結束時丟出停止錯誤；綜合匯出的 DOM 階段會把停止錯誤再丟出，不產生只有 API 的結果，也不產生檔案。ChatGPT 向上不再固定 40 輪：保留 5000 輪安全上限，未到頂端且位置與內容連續 10 次不變就回報無法確認頂端。`node tests/check-manual-stop.js` 通過，涵蓋共用按鈕、巢狀執行、可停止的等待、begin／end 成對及綜合匯出再丟出；`check-chatgpt-scroll.js` 新增卡住容器會放棄的回歸。停止按鈕未在即時頁面點擊驗證。

ChatGPT 1.4.24：只上傳檔案、未輸入文字的使用者訊息，API `parts` 為空字串，檔案只在 `metadata.attachments`；舊版 API 解析因此略過該訊息，綜合匯出出現「API 13／頁面 14」與一筆 `dom-unmatched`。現改為把非圖片附件記成 `> [附件：檔名]` 並加入附件提示；已有圖片 part 的圖片附件不重複標記。即時登入對話以新解析器重跑真實 API：14 則，附件訊息位置與頁面 #11 一致；`check-chatgpt-api.js` 新增純附件、文字加附件及圖片不重複三項回歸。尚未以安裝後的 1.4.24 重跑完整綜合匯出。


Gemini 1.4.8：四篇獨立 API／正常匯出／DOM 樣本，正文訊息數分別為 98／4／90／118，正文差異為 0；引用與進度 metadata 尚未獨立驗證。這不是所有 Gemini 對話的完整性保證。Claude、Grok 不在本次登入對話驗收範圍。

Gemini 1.4.10：修正已識別的尾端 `ElicitationsGroup` 追問元件。即時頁面只在最新回答顯示追問；綜合正文保留該元件的提示與全部按鈕標籤，不輸出隱藏的點擊 query 或原始標記；舊回答不把未顯示的追問混入正文。單獨 API 仍保留原文，未知元件及程式碼範例不套用此轉換。新增兩回合登入樣本的 API／正常／獨立 DOM 正文皆為 4 則，兩筆差異降為 0；歷史已讀盡、回合 ID 與目前選取回答均確認。引用及處理進度 metadata 未獨立驗證。

Gemini 1.4.11：另一篇 11 回合即時登入樣本，API／正常／獨立 DOM 皆為 22 則，五筆正文差異降為 0；歷史已讀盡、回合 ID 與目前回答分支均已確認。支援較舊回答仍可見的單一 `FollowUp` 標籤，排除其隱藏 query；修正斜體內嵌粗體的解析。僅在 API 有已識別的 YouTube 型別與實際連結映射時，將尾端影片資源代號改存附件，真實連結保留；未映射文字不忽略，程式碼及未知元件不套用轉換。實際整合下載檔與 Blob 一致，影片連結及追問文字保留；引用、進度 metadata 未獨立驗證。

Gemini 1.4.12：修正商品網格的兩側擷取。API 依字串商品 ID 對應已識別的商品資料，只輸出網格選取的名稱、價格、商家與連結；缺資料或對應不唯一時保留原標記並警告。DOM 商品資訊雖以 `aria-hidden` 避免朗讀重複，仍實際顯示，須在通用輔助內容排除前擷取；不輸出「在新視窗中開啟」控制文字，也不放寬其他隱藏內容規則。即時登入樣本 API／正常／獨立 DOM 均為 20 則、正文差異由 1 降至 0；8 張商品卡片文字、價格、商家與原連結保留，歷史讀盡、回合 ID 及目前回答分支確認。實際下載與整合內容一致；引用及處理進度 metadata 未獨立驗證。合成回歸涵蓋商品順序、大整數 ID、缺欄位／歧義與程式碼字面內容，Chromium DOM 檢查另涵蓋可見商品、操作文字排除及快取警告保留。

Gemini 1.4.13：依實測同時辨識網頁與檔案引用的來源欄位；僅有來源證據的引用標記移出正文，未知標記保留。行內數學不接受分隔符內緣空白，避免普通價格中的美元符號被誤判並吞掉空格。新增檔案引用與相同貨幣文字不應產生差異的回歸；登入樣本 API／正常／獨立 DOM 均為 28 則，四筆誤報降為 0。引用及處理進度 metadata 未完整獨立驗證；不代表所有 Gemini 格式均已支援，也未變更為 DOM 優先契約。

Gemini 1.4.14：離散作業即時樣本重現兩筆差異，1.4.8 比較器對目前資料也會失敗。修正使用者行文字擷取：只移除具體辨識的模板外層空白節點，不再依字串首尾空格刪字，因此保留純空白行及原始縮排。移除區塊引用中把中文粗體強制當成字面星號的舊特判；跳脫星號仍保留。原站 API／正常／獨立 DOM 各 118 則、正文差異降為 0，回合 ID／目前分支／歷史讀盡均確認；20 則已確認純圖片訊息保留位置，圖片本體未嵌入。引用與處理進度 metadata 未獨立驗證。既有 API／整合回歸通過，新增 `tests/check-gemini-dom.html` 以實際 DOM 驗證 7 種純空白、縮排、模板包裝與清單行情境。

Gemini 1.4.21：以本機已存綜合檔及報告中的三組 API／DOM 差異文字重播（訊息索引 1／2／16），衝突由 3 降至 0，重播綜合正文不含 `ElicitationsGroup` 原始標記；私人文字僅在記憶體處理，未另存。兩組 Model 文字在移除舊回答未顯示的已識別介面元件後即相符；User 另有行緣空白差異。此為舊檔雙版本重播，不是重新取得 18 則完整 API／正常匯出／獨立 DOM，也未重新確認即時歷史、分支及 metadata。DOM 合成 fixture 在隔離無頭 Brave 驗證粗體、清單、DOM-only 匯出、程式碼空白與可見追問標籤；未完成登入頁面三來源驗收。

Gemini 1.4.23：以指定對話的即時 API、已掛載的 12 個頁面回合與原站文字排版規則，在隔離 Brave 重播新舊版。兩側各 24 則；唯一衝突是第一則 User 漏掉 5 行原生編號項目，恢復後 24 則相符、0 筆衝突，其他行未改動。正常匯出的瀏覽器回歸確認編號與正文出現在 Markdown，改動編號仍會回報衝突。未重跑使用者瀏覽器裡已安裝的版本，也未完成獨立完整 DOM 三方驗收；引用及進度未獨立驗證。

Claude 1.4.14：使用本機下載的雙版本匯出與比對報告診斷。正文在排除已識別的引用清單與操作按鈕後相符；3 個直／彎撇號差異全部位於來源標籤，不改動正文標點的比較規則。API 僅將末尾 `Sources:` 加純連結清單另列引用；DOM 依標題、清單、逐項連結與尾端無其他正文的結構證據分離，來源文字及連結仍保留，無法證明的區塊不排除。DOM 不匯出助理訊息內的按鈕／button-role 操作文字，正文中的同名文字保留。Claude parser／整合回歸與隔離 Brave 的 `tests/check-claude-dom.html` 通過，涵蓋引用 metadata、真實標點差異、未識別區塊與程式碼空白。報告正文及 16 個來源連結在重建 DOM 重播後衝突由 1 降至 0，原 API 匯出文字完整保留；此為重播與合成 DOM 驗證，不是獨立完整 DOM 或即時三來源驗收。relay 無法連線，隔離登入頁停在 Cloudflare 驗證。

Claude 1.4.15：Haiku 新下載報告的正文在分離來源清單後，兩側均為 2,147 字元，唯一差異是字內 `'`（U+0027）與 `’`（U+2019）。修正 API Markdown 一般文字 token 的頁面排版投影，只轉換兩側為字母的直撇號；不對 DOM 或整份字串做標點折疊，程式碼、跳脫 token、使用者文字及非字內撇號維持字面語義，原 API 匯出文字不改寫。新增縮寫、所有格、粗體／連結、真實文字差異、使用者文字及行內／圍欄程式碼回歸；Claude parser／整合檢查與隔離 Brave DOM fixture 通過。Haiku 下載報告的 2 則訊息與 5 個來源連結在重建 DOM 重播後衝突由 1 降至 0；沒有重新取得即時 API／正常匯出／獨立完整 DOM，不宣稱即時三來源驗收完成。

Claude 1.4.17：即時登入樣本只有 User #1 誤報：API 保留 Markdown 編號和段落縮排，Claude 頁面將其渲染成 `<ol>`，`innerText` 不包含 CSS 產生的編號。綜合比較改在雙側均辨識到純文字數字清單時核對實際編號和文字，保留 API Markdown；編號、文字、字間空白及未知可見內容的差異仍照常回報。真實樣本 API／正常／獨立 DOM 各 8 則，衝突由 1 降至 0；獨立 DOM 掃到兩端且回合識別與目前分支相符，`check-export-parity.js` exit 0。最終版另通過 Claude Node 回歸、隔離 Brave DOM fixture，以及擷取正文與頁面結構的本機重播。引用和進度未獨立驗證；未更新登入瀏覽器裡已安裝的腳本。

## 回歸與瀏覽器驗證

在專案根目錄執行對應回歸：`node tests/check-chatgpt-api.js`、`node tests/check-integrated-export.js`、`node tests/check-gemini-api.js`、`node tests/check-claude-export.js`、`node tests/check-claude-combined.js`、`node tests/check-grok-api.js`、`node tests/check-grok-combined.js`。這些合成資料檢查不證明真實頁面完整。

ChatGPT DOM fixture：在根目錄啟動 `python -m http.server 18763 --bind 127.0.0.1`，用隔離瀏覽器開啟 `http://127.0.0.1:18763/tests/check-chatgpt-dom.html`，觀察實際 PASS／FAIL；不可只讀原始碼宣稱通過。

本次 COM 命名變更已執行四站的實際下載 callback／Blob 檢查：綜合檔均為 `_COM.md`，API／DOM 標記維持原格式，整合正文未被額外加上來源標頭。此檢查使用合成資料與下載介面替身；隔離瀏覽器啟動失敗，未驗證真實 UI 或作業系統下載。

真實對話、token、cookie、原始回應及完整請求標頭留在私人暫存，不加入版本庫。測試使用專用背景分頁，不改動使用者工作分頁；使用者取消偵錯連線時立即停止。隔離細節依 [AGENTS.md](../AGENTS.md)。
