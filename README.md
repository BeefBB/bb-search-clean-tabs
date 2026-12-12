# BB 乾淨搜尋選項

Edge / Chrome Manifest V3 擴充功能:\
改動 Bing 搜尋結果下方分頁.

## 安裝

1. 在 Microsoft Edge 開啟 `edge://extensions/`
2. 啟用 "開發人員模式"
3. 點 "載入解壓縮", 選取 `extensions` 資料夾
4. 重新整理 Bing 搜尋結果頁

## 檔案

- `manifest.json`: 只在 Bing 網站載入擴充功能
- `content.css`: 使用已知的 Bing 導覽列 ID 直接隱藏常見分頁
- `content.js`: 依照分頁文字補足其他項目, 將指定分頁移出 "更多" 並處理動態更新
- `popup.html` / `popup.css` / `popup.js`: 工具列設定面板
- `settings.js`: 面板和搜尋結果頁共用的預設設定
