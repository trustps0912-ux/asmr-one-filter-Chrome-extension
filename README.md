<p align="center">
  <img src="icons/icon128.png" width="112" height="112" alt="ASMR.one Work Filter icon">
</p>

<h1 align="center">ASMR.one Work Filter v2.5.3</h1>

<p align="center">
  <strong>当前唯一正式发行版 · Chrome / Edge · Manifest V3</strong><br>
  MIT License
</p>

<p align="center">
  <a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">官方网站</a> ·
  <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/tag/v2.5.3">v2.5.3 正式发行版</a> ·
  <a href="LICENSE">许可证</a>
</p>

简体中文 · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

## 功能

- **账号记录过滤**：分别隐藏 Rated、想听（Marked）、Listening、Listened、Replay、Postponed 状态的作品。
- **一键显示/隐藏**：切换相同 RJ/VJ/BJ 来源版本的显示状态。
- **多个自定义播放列表**：可添加多个播放列表、分别移除，并长期保存在本机；所有已保存列表会合并参与过滤。
- **五种内置语言**：简体中文、繁体中文、英语、日语、韩语；自动检测浏览器语言，也可手动切换。
- **安全的页面范围**：自动隐藏只在普通 `/works` 列表执行，不影响作品详情、收藏和个人进度管理页面。
- **及时更新**：成功修改评分或进度后刷新过滤名单，并以一分钟缓存周期定期检查。
- **运行状态与导出**：显示名单读取及隐藏统计，可手动将账号记录导出到指定播放列表。

## 安装

1. 下载 [v2.5.3 通用 ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.5.3/asmrone-filter-v2.5.3-universal.zip) 并解压。
2. 打开 `chrome://extensions/` 或 `edge://extensions/`。
3. 开启开发者模式，选择「加载已解压的扩展程序」。
4. 选择解压后直接包含 `manifest.json` 的文件夹。
5. 登录 ASMR.one 并刷新页面。

## 隐私

扩展使用当前浏览器中已经登录的 ASMR.one 会话读取账号记录，不会要求或保存账号密码。过滤设置和缓存保存在浏览器本机；自定义播放列表配置保存在本机存储。向播放列表导出账号记录必须由用户主动操作。

## 正式发行

本仓库的公开产品说明、官网和正式下载入口统一对应 **v2.5.3**。此整理版以当前正式产品状态作为唯一公开发行基线，保留版本号、安装包内容与功能。后续版本只在确有新版本发行时再更新公开资料。
