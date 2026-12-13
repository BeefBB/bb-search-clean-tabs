# BB 乾淨搜尋選項

在 Edge / Chrome 自訂 Bing 和 Google 搜尋結果頁的分頁, 使用 Manifest V3

# 下載

### 到 Releases 下載最新版

- [bb-search-clean-tabs.zip](https://github.com/BeefBB/bb-search-clean-tabs/releases)

# 安裝

1. 解壓縮 `bb-search-clean-tabs.zip`, 放到一個不會移動到的地方
2. 在 Edge 開啟 `edge://extensions/`, 或在 Chrome 開啟 `chrome://extensions/`
3. 啟用 "開發人員模式"
4. 點 "載入解壓縮", 選取 `extensions` 資料夾
5. 重新整理 Bing 或 Google 搜尋結果頁

# 設定

Bing 和 Google 共用一套設定. 點工具列的擴充功能圖示調整後, 重新整理搜尋結果頁即可套用

- **隱藏** 會隱藏分頁, 包含 "更多" 內的項目
- **顯示** 會保留分頁原本的位置
- **外移** 會將分頁從 "更多" 移到主列, 已經在主列的分頁維持原位

# 檔案

- `manifest.json` 依網站載入對應的腳本, 支援 Bing 和 Google (`google.com` / `google.com.tw`) 搜尋
- `settings.js` 定義分頁名稱, 可用選項, 預設值
- `content.js` / `content.css` 套用顯示與外移規則, 監聽頁面更新
- `bing.js` / `google.js` 辨識各網站的主列與 "更多" 選單
- `popup.html` / `popup.css` / `popup.js` 依分頁定義產生工具列設定面板

# 隱私權政策

[隱私權政策](PRIVACY.md)
