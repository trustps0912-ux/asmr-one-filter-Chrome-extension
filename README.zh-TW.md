<p align="center"><img src="icons/icon128.png" width="112" height="112" alt="ASMR.one Work Filter icon"></p>

<h1 align="center">ASMR.one Work Filter v2.6.2</h1>

**問題回報與建議（點擊程式碼區塊的複製按鈕）：**

```text
trustps0912@gmail.com
```

<p align="center"><strong>正式發行版 · Chrome / Edge · Manifest V3</strong><br>MIT License</p>

<p align="center"><a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">官方網站</a> · <a href="https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=zh-TW">Chrome 線上應用程式商店</a> · <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip">下載原始碼包</a> · <a href="LICENSE">授權條款</a></p>

[简体中文](README.md) · 繁體中文 · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

## 介面截圖

<p align="center"><img src="docs/assets/screenshots/04_Traditional_Chinese.webp" width="900" alt="ASMR.one Work Filter 繁體中文介面"></p>

## 功能

- **帳號記錄篩選**：可分別隱藏 Rated、想聽（Marked）、Listening、Listened、Replay、Postponed 狀態的作品。
- **兩種篩選模式**：僅在重新整理頁面時篩選，或啟用即時篩選。
- **即時增量更新**：首次完整讀取帳號記錄與自訂播放清單；評分或想聽標記成功變更後，只更新對應作品，不必重新讀取整份名單。
- **重新整理時強制更新**：重新載入一般 Works 頁面時自動完整更新名單，也可手動強制更新。
- **多個自訂播放清單**：可新增多個清單、分別移除並長期保存在本機；所有已儲存清單合併參與篩選。
- **瀏覽器快速鍵**：可在瀏覽器擴充功能快速鍵設定中配置強制更新名單及一鍵顯示／隱藏。
- **內建五種語言**：繁體中文、簡體中文、英文、日文、韓文；自動偵測瀏覽器語言，也可手動切換。
- **安全的頁面範圍**：自動隱藏只在一般 `/works` 列表執行，不影響作品詳情、收藏及個人進度頁面。
- **狀態與匯出**：可查看讀取及隱藏統計，並手動將帳號記錄匯出至指定播放清單。

原始碼封存：[v2.6.2 完整原始碼包（含建置腳本、測試、官網與多語言文件）](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip)。

## 安裝

1. 開啟 [Chrome 線上應用程式商店](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=zh-TW)，點擊「加到 Chrome」並確認安裝。
2. 安裝完成後，登入 ASMR.one 並重新整理 Works 頁面。

## 快速鍵

預設建議組合為 `Alt + Shift + R`（強制更新名單）及 `Alt + Shift + H`（一鍵顯示／隱藏）。可在瀏覽器擴充功能快速鍵頁面修改。

## 隱私

擴充功能透過目前已登入的 ASMR.one 瀏覽器工作階段讀取帳號記錄，不會要求或儲存密碼。篩選設定、快取及自訂播放清單都保存在瀏覽器本機。即時模式會處理 ASMR.one 的評分及播放清單成員變更。匯出記錄至播放清單必須由使用者主動執行。

## 正式發行

安裝請前往 [Chrome 線上應用程式商店](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=zh-TW)。GitHub Release 仍保留原始碼封存與備用手動安裝檔案。
