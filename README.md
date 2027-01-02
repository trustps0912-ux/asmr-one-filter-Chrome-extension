# ASMR.one Work Filter v2.6.2

<p align="center"><img src="icons/icon128.png" width="112" alt="ASMR.one Work Filter"></p>

<p align="center"><strong>正式发行版 · Chrome / Edge · Manifest V3 · MIT</strong></p>

<p align="center">
  <a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">官方网站</a> ·
  <a href="https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=zh-CN">Chrome 网上应用店</a> ·
  <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip">v2.6.2 完整源码</a> ·
  <a href="LICENSE">MIT 许可证</a>
</p>

**反馈：** trustps0912@gmail.com

## 项目用途

过滤 ASMR.one 普通 Works 列表中已评分、已标记想听、收听进度及指定自定义播放列表中的作品，减少重复内容。自动隐藏仅作用于普通 `/works` 列表，不干扰作品详情、收藏和个人进度管理页面。

## v2.6.2 功能

- 独立过滤 Rated、Marked、Listening、Listened、Replay、Postponed 与自定义播放列表。
- 刷新时过滤或实时过滤，两种模式互斥。
- 实时模式首次读取完整账号记录和自定义播放列表；评分或 Marked 成功变更后，仅增量更新对应作品。
- 重新载入普通 Works 页面时完整更新名单；支持手动强制更新。
- 保存多个自定义播放列表，分别管理并合并参与过滤。
- 查看读取与隐藏状态；支持用户主动导出账号记录到指定播放列表。
- 简体中文、繁体中文、英语、日语、韩语；自动识别浏览器语言，也可手动切换。

## 安装与快捷键

从 [Chrome 网上应用店](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=zh-CN) 安装，登录 ASMR.one 后刷新 Works 页面。

快捷键建议值：`Alt + Shift + R` 强制更新名单；`Alt + Shift + H` 切换同来源 RJ/VJ/BJ 作品显示/隐藏。可在浏览器扩展快捷键设置中修改。

## 界面截图

| 简体中文 | 繁體中文 |
|---|---|
| ![简体中文](docs/assets/screenshots/05_Simplified_Chinese.png) | ![繁體中文](docs/assets/screenshots/04_Traditional_Chinese.png) |
| English | 日本語 |
| ![English](docs/assets/screenshots/03_English.png) | ![日本語](docs/assets/screenshots/02_Japanese.png) |

![한국어](docs/assets/screenshots/01_Korean.png)

## 隐私

扩展通过当前浏览器已登录的 ASMR.one 会话读取账号记录，不会索取或保存账号密码。过滤偏好、缓存和自定义播放列表配置保存在浏览器本机；实时模式处理 ASMR.one 评分及播放列表成员变更。导出操作仅在用户主动触发时执行。隐私政策见[官方网站](https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/)。

## 版本基准

**当前唯一开发与维护基准：v2.6.2。** 版本号以根目录 `manifest.json` 为准。不得从历史备份、旧文档、旧发行包或旧提交恢复/覆盖现行实现；除非用户明确指定版本回退。历史记录以 Git 历史和 Releases 为准，不在活动源码目录保留重复版本副本。

## 结构与路径说明（开发者 / AI）

```text
/
├── .github/workflows/   # GitHub Pages 与版本构建/发行工作流
├── _locales/            # Chrome/Edge 元数据语言，固定路径
├── archive/             # 非活动历史文件，不参与构建
├── docs/                # GitHub Pages、隐私政策、截图与站点资源
├── icons/               # 扩展图标，固定路径
├── src/                 # 运行时代码唯一源目录
├── tests/               # Node.js 自动化测试
├── manifest.json        # Manifest V3，版本 2.6.2
├── popup.html           # 扩展弹窗结构
├── popup.js             # 扩展弹窗逻辑
├── build.py             # 唯一官方构建与验证入口
├── LICENSE
├── README.md            # 唯一项目说明与 AI 维护规范
└── .gitignore
```

### 路径约束

- 根目录的 `manifest.json`、`popup.html`、`popup.js`、`build.py` 是现有打包接口的一部分，不移动。
- `src/` 是活动运行时代码唯一来源；禁止在其他位置创建第二份活动实现。
- `_locales/{en,ja,ko,zh_CN,zh_TW}/messages.json` 是扩展名称、描述及命令的浏览器元数据翻译；`src/i18n.js` 是运行时界面翻译，两者用途不同。
- `icons/`、`_locales/` 的名称和路径受 Manifest / 构建脚本依赖，保持不变。
- `docs/` 是 GitHub Pages 发布根目录；不要移动其中网页、隐私政策、截图或站点资源。
- `tests/*.test.cjs` 只放自动化测试。
- `archive/` 不参与构建，只供查阅，不可直接作为当前源码。
- 路径精简不得改变 Manifest 资源引用、构建输入、网页相对链接、隐私声明或发布工作流。

### AI / 贡献者工作规则

1. 每次开始先检查默认分支、工作区/提交状态、`manifest.json`、`build.py` 和相关测试；本 README 是唯一项目级说明来源，禁止另外创建 `AGENTS.md`、重复 README、CHANGELOG 或仅供 AI 阅读的说明文件。
2. v2.6.2 是当前基准。仅按明确需求进行最小修改，不凭旧对话、归档代码或旧发布包推断当前行为。
3. 未经明确要求，不改变版本号、权限、站点匹配范围、API 请求策略、缓存结构、实时过滤逻辑、播放列表读取流程或工作流。
4. 不为整理而重写、格式化或移动活动代码；不创建平行构建脚本，不手动编辑 `build/` 或 `dist/` 生成物。
5. 代码修改后在仓库根目录运行 `python3 build.py`。它会验证 Manifest、权限、资源、语言文件、JS 语法、隐藏标记、ZIP 完整性并运行测试。未通过不得称为构建成功或可发布。
6. 纯文档/归档调整后检查提交差异，确认没有运行时代码、Manifest、网站及发布配置的意外变化。
7. 所有旧版本按原文件路径和版本号归档；无法从 Git 标签、提交或文件内容可靠确认版本时，标注为未确认，禁止猜测版本。Git 历史与正式 Releases 是版本追溯依据。

## 当前版本变更摘要

v2.6.2 包含刷新过滤与实时过滤两种互斥模式、账号记录和多播放列表过滤、成功操作后的实时增量更新、普通 Works 页面刷新时完整同步、浏览器快捷键、五种语言，以及弹窗滚动/圆角与语言加载竞态修复。完整版本记录可查阅 [v2.6.2 Release](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/tag/v2.6.2)。

---

<p align="center">ASMR.one Work Filter · v2.6.2</p>
