<p align="center">
  <img src="icons/icon128.png" width="112" height="112" alt="ASMR.one Work Filter icon">
</p>

<h1 align="center">ASMR.one Work Filter v2.5.3</h1>

<p align="center">
  <strong>保留 v2.4.0 的过滤基础，新增五语言界面、长期保存的多播放列表和更安全的页面过滤。</strong><br>
  Chrome / Edge · Manifest V3 · MIT License
</p>

<p align="center">
  <a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">多语言主页</a> · <a href="README.zh-TW.md">繁體中文說明</a>
  · <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest">最新版本</a>
  · <a href="LICENSE">MIT License</a>
</p>

简体中文 / English / 日本語 / 한국어 / 繁體中文：参见 [繁體中文說明](README.zh-TW.md)。

## v2.5.3

- **单一通用安装包**：内置繁体中文、简体中文、英语、日语和韩语，不再需要下载五种不同语言的安装包。
- **语言自动检测与手动切换**：默认读取 Chrome / Edge 浏览器语言；也可以在扩展弹窗中选择固定语言，偏好会同步保存。
- **多播放列表长期保存**：可用“＋”添加多个自定义播放列表，单独移除不需要的列表；扩展重启后仍保存在本机浏览器配置中。
- **合并过滤来源**：所有已保存的自定义播放列表会合并读取，不再由新列表覆盖旧列表。
- **页面范围保护**：自动隐藏只在 `/works` 作品列表运行；作品详情、收藏、个人进度和播放列表页面不会隐藏整个页面或作品卡片。
- **评分后自动更新**：检测到评分/进度写入成功后立即刷新名单，并有一分钟缓存更新周期作为补充。
- **显示层修正**：CSS 与 v2.4.0 的隐藏标记保持一致。

## 保留的原有功能

Rated、想听（Marked）、Listening、Listened、Replay、Postponed 独立开关；一键显示/隐藏同源版本；自定义屏蔽歌单；手动导出账号记录；账号与歌单并行读取；本地缓存与顶部加载进度。

## 安装

1. 下载一个通用 ZIP 并解压。
2. 打开 chrome://extensions/ 或 edge://extensions/。
3. 开启开发者模式，选择“加载已解压的扩展程序”。
4. 选择解压后直接包含 manifest.json 的文件夹。
5. 登录 ASMR.one 并刷新页面。

## 多个自定义播放列表

在扩展弹窗的播放列表区域输入 ASMR.one 播放列表链接或 ID，点击“＋ 添加”。每个列表都可以单独移除；所有已保存列表合并为一个过滤来源。列表配置保存在 `chrome.storage.local`，并会自动迁移旧版本中的单个播放列表设置。

自动过滤仅在 `/works` 运行。作品详情页及收藏、个人进度、播放列表管理页保持原样，避免误隐藏页面容器。

## 一键发布

Chrome Web Store 的首次上架、OAuth 授权和一键发布配置详见 [Chrome Web Store 发布配置指南](docs/chrome-web-store-setup.md)。

- **GitHub Release**：合并到 main 后，在 Actions 中运行“Build and publish the universal extension”，即可构建并创建 Release；也可以推送 vX.Y.Z 标签触发。
- **Chrome Web Store**：首次上架必须先在 Developer Dashboard 手动创建并上传初始版本。之后可在 GitHub 仓库配置 CWS_CLIENT_ID、CWS_CLIENT_SECRET、CWS_REFRESH_TOKEN、CWS_PUBLISHER_ID、CWS_EXTENSION_ID 等 Actions secrets，再使用同一工作流上传并提交审核。
- Web Store 上传成功不等于审核通过或已经上架。审核状态仍以 Chrome Web Store Dashboard 为准。

## 构建与验证

本地运行 python build.py。构建会检查 Manifest JSON、五语言消息文件、JavaScript 语法、v2.4 隐藏属性与 CSS 一致性、必需文件及 ZIP CRC。静态检查不等于真实 ASMR.one 登录账号的端到端测试。

## 隐私

扩展使用当前 ASMR.one 登录会话读取账号记录，不会请求或保存密码。播放列表配置保存在浏览器本地的 chrome.storage.local；过滤设置和语言偏好保存在 chrome.storage.sync。向播放列表导出数据仍是需要用户手动确认的写入操作。

**AI 协助声明：** 代码、文档和翻译在 AI 工具协助下完成，并由项目维护者审核与发布。
