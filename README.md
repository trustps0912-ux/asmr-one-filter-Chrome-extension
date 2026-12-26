# ASMR.one Work Filter v2.4.0

<p align="center">
  <strong>按需隐藏已评分、已收听或已搁置的 ASMR.one 作品。</strong><br>
  Chrome / Edge · Manifest V3 · 免费开源
</p>

<p align="center">
  <a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">🌐 多语言主页</a>
  ·
  <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest">最新版本</a>
  ·
  <a href="LICENSE">MIT License</a>
</p>

## v2.4.0 更新

- 将 **Rated、Listening、Listened、Replay、Postponed** 拆分为五个独立开关，可按需组合。
- 重新加入 **RJ/VJ/BJ 同源版本联动隐藏**，作为独立选项，默认关闭。
- 修复 RJ 编号与普通作品 ID 混用的问题。精确作品 ID 和同源编号分别匹配，避免仅因相同 RJ 号而误隐藏。
- Marked 不再作为自动读取的独立进度状态；通过用户指定的专用屏蔽歌单处理，并提供单独开关。
- 设置弹窗改为深紫色主题和圆角控件；主页预览、四语言说明和发布说明同步更新。

## 功能

- 账号记录过滤：Rated、Listening、Listened、Replay、Postponed 独立控制。
- RJ/VJ/BJ 联动：可选隐藏与已选作品具有相同来源编号的其他版本。默认关闭，不影响精确作品 ID 过滤。
- 自定义屏蔽歌单：单独控制是否隐藏歌单内作品。Marked 作品可手动添加到专用歌单。
- 快速读取：账号记录与歌单并行读取，最多 4 个 API 请求同时执行，并发读取分页。
- 加载进度：读取时在 ASMR.one 页面顶部显示进度，最终过滤完成后从 DOM 中移除，不留下空白或占位。
- 本地隐私：设置和缓存存储在浏览器本地，不索取或保存 ASMR.one 密码。

## 下载

| 语言 | 安装包 |
|---|---|
| 简体中文 | [下载 ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.0-zh-CN.zip) |
| English | [Download ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.0-en.zip) |
| 日本語 | [ZIP をダウンロード](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.0-ja.zip) |
| 한국어 | [ZIP 다운로드](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.0-ko.zip) |

## 安装

1. 下载对应语言 ZIP 并解压。
2. 打开 `chrome://extensions/`（Chrome）或 `edge://extensions/`（Edge）。
3. 开启开发者模式，选择“加载已解压的扩展程序”。
4. 选择解压后直接包含 `manifest.json` 的文件夹。
5. 登录 ASMR.one 并打开 Works 作品列表。

## Marked 备用方案

Marked 不再自动作为一类进度记录读取。可在 ASMR.one 创建专用屏蔽歌单，将需要屏蔽的 Marked 作品手动加入该歌单，在扩展设置中填写链接或 ID，并单独勾选“隐藏屏蔽歌单中的作品”。“导出评分/全部进度到歌单”是手动写入操作，会将 Rated、Marked、Listening、Listened、Replay、Postponed 记录导出到所选歌单；请使用专用空歌单并在执行前确认目标。

## 筛选说明

- 作品 ID 匹配只使用账号记录或所选歌单中该作品的 ID。
- RJ/VJ/BJ 编号是独立的来源匹配条件，只有勾选同源联动时才会生效。
- 各状态开关只控制该状态的过滤集合；关闭后会立即重新扫描页面。

## 验证与限制

构建会检查 JavaScript 语法、Manifest JSON、必需文件和 ZIP 完整性。这些静态检查不等同于使用每一种真实账号和大型歌单进行端到端测试。ASMR.one API 或页面结构变化可能需要后续维护。

## 版本历史

- **v2.4.0**：增加独立状态过滤、可选 RJ 联动修复、独立歌单开关及深紫色圆角设置界面。
- **v2.3.3**：优化账号记录和歌单分页并发读取，增加网页顶部实时加载进度。
- **v2.3.2**：移除当时不稳定的同源版本联动，改为作品 ID 匹配。
- **v2.3.1**：修复 Manifest JSON 打包问题，并改为 ZIP 根目录直接包含扩展文件。

## 开发

源代码位于 `src/`，四种语言弹窗位于 `locales/`。运行 `python build.py` 可构建并验证四种语言的 ZIP。

**AI 协助声明：** 代码整理、文档及部分翻译在 AI 工具协助下完成，由项目维护者审核、整合与发布。
