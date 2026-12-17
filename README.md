# AZA-Agent-Chat-Archive

把目前的 AI 對話存成 Markdown（`.md`），方便離線閱讀、搜尋與整理。每次匯出一篇對話。

## 安裝網頁版

先安裝 [Tampermonkey](https://www.tampermonkey.net/)，再點選要用的腳本，確認安裝後重新整理對話頁面。

| 網站 | 安裝腳本 |
| --- | --- |
| ChatGPT | [安裝 GYC - ChatGPT](https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-chatgpt.user.js) |
| Claude | [安裝 GYC - Claude](https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-claude.user.js) |
| Gemini | [安裝 GYC - Gemini](https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-gemini.user.js) |
| Grok | [安裝 GYC - Grok](https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-grok.user.js) |

## 儲存對話

打開要保存的對話，等回答完成後，點右下角的站點圖示，選 **綜合匯出**。確認結果後按 **下載整合 Markdown**。

| 操作 | 用途 |
| --- | --- |
| 到頂端 | 載入較早的訊息，回到對話開頭。 |
| 綜合匯出 | 每則只存一份，優先採用頁面正文。沒有頁面訊息時改用 API。差異可另下載報告。 |
| API 匯出 | 直接讀取網站提供的對話資料，適合不方便捲動的長對話。 |
| 正常匯出 | 捲動讀取頁面。API 無法使用、ChatGPT 群聊或 X 版 Grok 可選這項。 |

執行中，原本的選項會變成 **停止**。點一下即可取消，不會產生檔案。看到「核對不完整」時，請先查看原因，尤其要確認最早的訊息是否已載入。

檔案由瀏覽器在本機產生。圖片和附件本體不會嵌入檔案，請另行保存。匯出檔只供閱讀，無法還原成可繼續執行的工作階段。

## 本機 Agent

[下載與安裝說明](skills/AZA-Agent-Chat-Archive/) · 支援 Antigravity、Codex、Grok Build、Command Code、OMP、Claude Code 和 Hermes。

將 `AZA-Agent-Chat-Archive` 資料夾放進 Agent 的 Skills 目錄，再請它「使用 AZA-Agent-Chat-Archive 歸檔目前對話」。首次使用依提示設定儲存位置與檔名。

[轉換舊版對話檔](docs/MIGRATION.md)
