<p align="center">
  <img src="icons/icon128.png" width="112" height="112" alt="ASMR.one Work Filter icon">
</p>

<h1 align="center">ASMR.one Work Filter v2.6.2</h1>

**问题反馈与建议（点击代码块右上角复制邮箱）：**

```text
trustps0912@gmail.com
```

<p align="center"><strong>正式发行版 · Chrome / Edge · Manifest V3</strong><br>MIT License</p>

<p align="center"><a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">官方网站</a> · <a href="https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=zh-CN">Chrome 网上应用店</a> · <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip">下载源码包</a> · <a href="LICENSE">许可证</a></p>

简体中文 · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

## 界面截图

<table>
  <tr>
    <td align="center"><strong>简体中文</strong><br><img src="docs/assets/screenshots/05_Simplified_Chinese.webp" width="460" alt="ASMR.one Work Filter 简体中文界面"></td>
    <td align="center"><strong>繁體中文</strong><br><img src="docs/assets/screenshots/04_Traditional_Chinese.webp" width="460" alt="ASMR.one Work Filter 繁體中文介面"></td>
  </tr>
  <tr>
    <td align="center"><strong>English</strong><br><img src="docs/assets/screenshots/03_English.webp" width="460" alt="ASMR.one Work Filter English interface"></td>
    <td align="center"><strong>日本語</strong><br><img src="docs/assets/screenshots/02_Japanese.webp" width="460" alt="ASMR.one Work Filter 日本語画面"></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>한국어</strong><br><img src="docs/assets/screenshots/01_Korean.webp" width="460" alt="ASMR.one Work Filter 한국어 화면"></td>
  </tr>
</table>

## 功能

- **账号记录过滤**：分别隐藏 Rated、想听（Marked）、Listening、Listened、Replay、Postponed 状态的作品。
- **两种过滤模式**：仅在刷新时过滤，或启用实时过滤。
- **实时增量过滤**：首次载入完整账号名单和自定义歌单；评分及想听标记成功变更后，只更新对应作品，不必重新读取整份名单。
- **刷新时强制更新**：重新载入普通 Works 页面时自动完整更新名单；也可以手动强制更新。
- **多个自定义播放列表**：可添加多个播放列表、分别移除，并长期保存在本机；所有已保存列表合并参与过滤。
- **浏览器快捷键**：在浏览器扩展快捷键设置中配置强制更新名单，以及一键显示/隐藏。
- **五种内置语言**：简体中文、繁体中文、英语、日语、韩语；自动检测浏览器语言，也可手动切换。
- **安全的页面范围**：自动隐藏只在普通 `/works` 列表执行，不影响作品详情、收藏和个人进度管理页面。
- **运行状态与导出**：查看名单读取及隐藏统计，可手动将账号记录导出到指定播放列表。

源码归档：[v2.6.2 完整源码包（含构建脚本、测试、官网与多语言文档）](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip)。

## 安装

1. 打开 [Chrome 网上应用店](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=zh-CN)，点击「添加至 Chrome」并确认安装。
2. 安装完成后，登录 ASMR.one 并刷新 Works 页面。

## 快捷键

默认建议组合为 `Alt + Shift + R`（强制更新名单）和 `Alt + Shift + H`（一键显示/隐藏）。可在浏览器的扩展程序快捷键页面修改。

## 隐私

扩展使用当前浏览器中已经登录的 ASMR.one 会话读取账号记录，不会要求或保存账号密码。过滤设置和缓存保存在浏览器本机；自定义播放列表配置也保存在本机。实时模式处理 ASMR.one 的评分与播放列表成员变更。向播放列表导出账号记录必须由用户主动操作。

## 正式发行

安装请前往 [Chrome 网上应用店](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=zh-CN)。GitHub Release 继续保留源码归档和备用手动安装文件。
