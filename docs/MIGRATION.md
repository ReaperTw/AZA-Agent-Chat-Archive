# 舊對話檔轉換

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
