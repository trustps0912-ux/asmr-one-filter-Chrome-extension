# ASMR.one Work Filter v2.5.0

<p align="center">
  <strong>保留 v2.4.0 的过滤基础，新增四语言内置界面和作品级一键屏蔽 / 放行。</strong><br>
  Chrome / Edge · Manifest V3 · MIT License
</p>

<p align="center">
  <a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">多语言主页</a>
  · <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest">最新版本</a>
  · <a href="LICENSE">MIT License</a>
</p>

## v2.5.0

- **单一通用安装包**：内置简体中文、英语、日语和韩语，不再需要下载四种不同语言的安装包。
- **语言自动检测与手动切换**：默认读取 Chrome / Edge 浏览器语言；也可以在扩展弹窗中选择固定语言，偏好会同步保存。
- **一键屏蔽 / 不屏蔽**：在收藏、个人进度、Marked、播放列表页面的作品卡片上显示操作按钮。
- **个人规则优先**：“一键不屏蔽”建立个人放行例外，可覆盖 Rated、Listening、RJ/VJ/BJ 等自动规则；“恢复自动规则”则撤销例外。
- **弹窗总开关**：可临时停用个人规则，不会清除规则，也不会改变原有自动过滤开关。
- **管理页面显示保护**：收藏、个人进度和播放列表页面完整显示作品，便于管理卡片操作；正常 Works 列表继续执行过滤。
- **显示层修正**：CSS 与 v2.4.0 的隐藏标记保持一致。

## 保留的原有功能

Rated、Listening、Listened、Replay、Postponed 独立开关；可选 RJ/VJ/BJ 同源卡片隐藏；自定义屏蔽歌单；手动导出账号记录；账号与歌单并行读取；本地缓存与顶部加载进度。

## 安装

1. 下载一个通用 ZIP 并解压。
2. 打开 chrome://extensions/ 或 edge://extensions/。
3. 开启开发者模式，选择“加载已解压的扩展程序”。
4. 选择解压后直接包含 manifest.json 的文件夹。
5. 登录 ASMR.one 并刷新页面。

## 一键屏蔽规则说明

个人屏蔽 / 放行规则保存在浏览器本地，并按当前登录账号隔离。放行规则优先于自动隐藏；关闭弹窗里的“启用个人屏蔽例外规则”后，手动屏蔽与手动放行暂时不生效，但规则不会被删除。清空规则按钮会删除当前账号的手动规则。

收藏、个人进度和播放列表管理页面不自动隐藏作品；卡片按钮仍可用。离开管理页面后，普通 Works 页面会依照原有筛选规则重新扫描。

## 一键发布

Chrome Web Store 的首次上架、OAuth 授权和一键发布配置详见 [Chrome Web Store 发布配置指南](docs/chrome-web-store-setup.md)。

- **GitHub Release**：合并到 main 后，在 Actions 中运行“Build and publish the universal extension”，即可构建并创建 Release；也可以推送 vX.Y.Z 标签触发。
- **Chrome Web Store**：首次上架必须先在 Developer Dashboard 手动创建并上传初始版本。之后可在 GitHub 仓库配置 CWS_CLIENT_ID、CWS_CLIENT_SECRET、CWS_REFRESH_TOKEN、CWS_PUBLISHER_ID、CWS_EXTENSION_ID 等 Actions secrets，再使用同一工作流上传并提交审核。
- Web Store 上传成功不等于审核通过或已经上架。审核状态仍以 Chrome Web Store Dashboard 为准。

## 构建与验证

本地运行 python build.py。构建会检查 Manifest JSON、四语言消息文件、JavaScript 语法、v2.4 隐藏属性与 CSS 一致性、必需文件及 ZIP CRC。静态检查不等于真实 ASMR.one 登录账号的端到端测试。

## 隐私

扩展使用当前 ASMR.one 登录会话读取账号记录，不会请求或保存密码。个人屏蔽规则保存在浏览器本地的 chrome.storage.local；设置和语言偏好保存在 chrome.storage.sync。向播放列表导出数据仍是需要用户手动确认的写入操作。

**AI 协助声明：** 代码、文档和翻译在 AI 工具协助下完成，并由项目维护者审核与发布。
