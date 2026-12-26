# ASMR.one Work Filter

<p align="center">
  <strong>Hide works with rating or progress records in your ASMR.one account.</strong><br>
  Chrome / Edge · Manifest V3 · Free and open source
</p>

<p align="center">
  <a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">🌐 Open the multilingual homepage</a>
  ·
  <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest">Latest release</a>
  ·
  <a href="LICENSE">MIT License</a>
</p>

> 多语言主页会根据访客浏览器语言自动显示简体中文、English、日本語或한국어；顶部也可以随时手动切换。GitHub 的 README 页面不支持执行自动语言检测脚本，因此交互式主页由 GitHub Pages 提供。

## 语言 / Language

| 简体中文 | English | 日本語 | 한국어 |
|---|---|---|---|
| [打开中文主页](https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/?lang=zh-CN) | [English homepage](https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/?lang=en) | [日本語ホーム](https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/?lang=ja) | [한국어 홈](https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/?lang=ko) |

## 下载 / Downloads

| 语言 | 安装包 |
|---|---|
| 简体中文 | [下载 ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.2-zh-CN.zip) |
| English | [Download ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.2-en.zip) |
| 日本語 | [ZIP をダウンロード](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.2-ja.zip) |
| 한국어 | [ZIP 다운로드](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.2-ko.zip) |

## v2.4.2 补丁说明

- 以 v2.4.0 的完整筛选逻辑为基础，只增加收藏（`favourites`）、Marked 和播放列表（`playlists` / `/playlist/{id}`）页面的显示例外：进入这些页面会清除扩展隐藏标记并暂停过滤。
- v2.4.0 原有 RJ/VJ/BJ 选项保持不变，只控制作品卡片的界面隐藏，不修改账号记录、缓存数据或服务器作品信息；默认关闭。
- v2.4.1 已撤回，请勿安装；请使用 v2.4.2。

## 功能

- 按账号记录隐藏作品：Rated、Marked、Listening、Listened、Replay、Postponed。
- 优先使用本地缓存；账号记录与屏蔽歌单并行读取，并发分页以缩短等待。\n- 加载时在 ASMR.one 页面顶部显示进度，完成过滤后自动消失，不留下空白或占位。
- 隐藏 Quasar 网格单元，让剩余作品自然补位。
- 可使用专用屏蔽歌单作为 Marked 数据不完整时的备用过滤来源。
- 设置和缓存保存在浏览器本地；扩展不会索取或保存 ASMR.one 密码。

## 安装

1. 下载上方对应语言的 ZIP 并解压。
2. 打开 `chrome://extensions/`（Chrome）或 `edge://extensions/`（Edge）。
3. 开启开发者模式。
4. 点击“加载已解压的扩展程序”，选择解压后直接包含 `manifest.json` 的文件夹。
5. 登录 ASMR.one 并打开 Works 作品列表。

## Marked 备用歌单

如果网站返回的 Marked 记录不完整，可以创建一个专用屏蔽歌单，在扩展设置中填写歌单 URL 或 ID，然后点击“保存并读取歌单”。将账号评分或进度导入歌单属于写入操作，必须由用户手动触发；请使用专用空歌单并在执行前核对目标。

## 隐私与限制

扩展使用当前 ASMR.one 登录会话读取账号记录，不会要求或保存密码。播放列表导出不会在页面加载时自动执行。静态语法、Manifest JSON 和 ZIP 完整性检查不等于覆盖所有账号及网络环境的端到端验证；ASMR.one 的 API 或页面结构变化可能需要维护。

## 版本说明

- **v2.3.3**：账号记录和自定义屏蔽歌单并行读取；播放列表与账号记录分页按批次并发请求，并限制最多 4 个 API 请求同时执行。ASMR.one 页面顶部会显示实时加载进度，完成最终隐藏扫描后自动从页面移除，不占用布局空间。
- **v2.3.2**：移除失效的同源版本联动隐藏选项及其过滤逻辑；现在只按账号记录对应的作品 ID 过滤，评分/进度过滤、Marked 备用歌单和手动导出保持不变。
- **v2.3.1**：修复 v2.3.0 安装包中 `manifest.json` 末尾多出字面量反斜杠字符、导致浏览器报告 JSON 有多余字符的问题。现在会在打包前和 ZIP 内分别解析 Manifest，并将扩展文件直接放在 ZIP 根目录。
- **请勿安装 v2.3.0**：该版本安装包无效，现已安排从 Releases 中移除。

## 开发

源代码位于 `src/`，四种语言的弹窗资源位于 `locales/`。运行：

```bash
python build.py
```

构建脚本会验证 Manifest JSON、JavaScript 语法和四种 ZIP 的完整性。

---

**AI 协助声明：** 本项目的代码整理、说明文档及部分翻译在 AI 工具协助下完成；项目维护者负责审核、整合与发布。
