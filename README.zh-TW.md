# ASMR.one Work Filter v2.5.1

以 v2.4.0 篩選核心為基礎的 Chrome / Edge Manifest V3 擴充功能。

## 主要功能

- 內建繁體中文、簡體中文、英文、日文與韓文，全部整合在同一個安裝包。
- 預設自動偵測瀏覽器語言；也可以在擴充功能彈出視窗手動切換。
- 可新增多個自訂播放清單，並分別移除；所有清單會合併參與篩選，重新啟動瀏覽器後仍會保留。
- 自動隱藏只在一般 `/works` 作品列表執行，不會影響作品詳情、收藏、個人進度或播放清單管理頁面。
- 偵測到評分或進度更新成功時會立即重新整理篩選名單，並以一分鐘快取週期作為補充。
- 保留 Rated、Listening、Listened、Replay、Postponed 獨立篩選，以及可選的 RJ/VJ/BJ 同編號版本比對。

## 安裝

1. 下載通用 ZIP 並解壓縮。
2. 開啟 `chrome://extensions/` 或 `edge://extensions/`。
3. 開啟「開發人員模式」，選擇「載入未封裝項目」。
4. 選取解壓後直接包含 `manifest.json` 的資料夾。
5. 登入 ASMR.one 並重新整理頁面。

## 多個自訂播放清單

在擴充功能彈出視窗的播放清單區域輸入 ASMR.one 播放清單 URL 或 ID，按下「＋ 新增」。每個清單都可以分別移除；已新增的所有清單會一起參與篩選，設定保存在瀏覽器本機。舊版單一播放清單設定也會自動遷移。

## 發行與 Chrome Web Store

GitHub Release 可透過 GitHub Actions 工作流程建立。Chrome Web Store 首次上架仍須先在 Developer Dashboard 手動建立項目、上傳初始版本並完成商店資料與隱私權設定；之後才能使用工作流程自動上傳。

## 隱私

擴充功能使用目前 ASMR.one 登入工作階段讀取帳號記錄，不會要求或儲存密碼。播放清單設定保存在 `chrome.storage.local`；篩選設定與語言偏好保存在 `chrome.storage.sync`。匯出記錄至播放清單需要使用者手動確認。

MIT License。
