# 仓库结构与 AI 维护规范

本文件是本仓库所有 AI 编程助手的长期维护规则。开始修改前必须先阅读本文件，并以当前仓库中的实际文件为准。

## 固定文件树

```text
.
├── .github/
│   └── workflows/             # GitHub Actions 工作流
├── _locales/                  # Chrome/Edge 扩展元数据翻译（固定目录名）
│   ├── en/messages.json
│   ├── ja/messages.json
│   ├── ko/messages.json
│   ├── zh_CN/messages.json
│   └── zh_TW/messages.json
├── archive/
│   └── legacy-content-parts/  # 不参与构建的历史 content.js 分段备份
├── docs/                      # GitHub Pages 网站、隐私政策及公开文档
│   ├── assets/
│   ├── index.html
│   ├── privacy*.html
│   ├── sitemap.xml
│   └── chrome-web-store-setup.md
├── icons/                     # 扩展原始图标
├── src/                       # 扩展运行时代码的唯一源目录
│   ├── background.js
│   ├── content.js
│   ├── filter.css
│   ├── i18n.js
│   ├── page-bridge.js
│   ├── page-routes.js
│   ├── playlist-config.js
│   ├── popup.css
│   ├── progress-filters.js
│   └── realtime-review.js
├── tests/                     # Node.js 自动化测试
├── AGENTS.md                  # 本文件：AI 必须遵守的结构和维护规则
├── CHANGELOG.md               # 版本变更记录
├── LICENSE                    # MIT 许可证
├── README.md                  # 简体中文项目主页
├── README.en.md               # 英文项目主页
├── README.ja.md               # 日文项目主页
├── README.ko.md               # 韩文项目主页
├── README.zh-TW.md            # 繁体中文项目主页
├── build.py                   # 唯一官方构建入口
├── manifest.json              # Chrome/Edge Manifest V3（必须留在根目录）
├── popup.html                 # 扩展弹窗 HTML（必须留在根目录）
├── popup.js                   # 扩展弹窗逻辑（必须留在根目录）
└── .gitignore
```

## 路径职责与不可移动项

1. **根目录是扩展打包接口的一部分。** `manifest.json`、`popup.html`、`popup.js`、`build.py` 必须留在根目录。不要把它们移动到 `src/`、`config/` 或其他新目录。
2. **`src/` 是运行时代码的唯一维护位置。** 修改扩展逻辑时，优先且只修改这里的对应源文件；不要在根目录再创建第二份同名实现。
3. **`_locales/` 与 `src/i18n.js` 不是重复目录。** `_locales/{locale}/messages.json` 提供浏览器扩展名称、描述和命令等 Chrome/Edge 元数据；`src/i18n.js` 提供弹窗和页面运行时界面的翻译。两者都需要时应分别更新。
4. **`icons/` 和 `_locales/` 的目录名及路径必须保持原样。** `manifest.json` 和 `build.py` 依赖这些固定路径。
5. **`docs/` 是 GitHub Pages 发布目录。** Pages 工作流直接发布整个 `docs/`。网站页面、隐私政策、站点地图和公开网页文档放在这里；内部 AI 维护规则放在根目录 `AGENTS.md`，不要混入网站目录。
6. **`tests/` 只放自动化测试。** 新测试按现有 `*.test.cjs` 命名，不要把测试文件放进 `src/`。
7. **`archive/legacy-content-parts/` 仅保存历史备份。** 其中的 `content.js.part*` 不被当前 `build.py` 使用，不是可编辑的活动源文件。除非用户明确要求恢复历史版本，否则不要从备份拼接或覆盖 `src/content.js`。
8. **不要重新创建重复说明文件夹。** 语言实现说明统一遵循本文件；不要新建仅放一份 README 的 `locales/`、`src/` 等目录。

## 修改规则

- 开始工作前先检查 `git status`、`manifest.json`、`build.py` 和相关测试，确认当前基线；不要假设旧对话中的版本仍是最新版本。
- 先定位实际入口与调用关系，再做最小范围的修改。不得为了“整理”而重写、格式化或批量移动运行时代码。
- 未经用户明确要求，不得更改 Manifest 版本号、扩展权限、站点匹配范围、API 请求策略、缓存结构、实时筛选机制、播放列表读取流程或发布工作流。
- 实时筛选与播放列表性能是重要约束。不得添加重复全量读取、额外轮询、重复初始化或无必要的网络请求。涉及这些路径时，必须说明原因并增加针对性测试。
- 用户只要求扩展程序修改时，不得顺带修改 `docs/`、任何 `README*.md`、`CHANGELOG.md` 或网站内容；用户只要求文档时，不得触碰运行时代码。
- 不要手工编辑 `build/` 或 `dist/` 产物。它们由构建脚本生成，并应保持在 Git 忽略规则中。
- 不得创建平行的构建脚本或第二套打包流程。官方构建入口始终是仓库根目录的 `python3 build.py`。

## 每次代码修改后的验证

在仓库根目录执行：

```bash
python3 build.py
```

该脚本会检查 Manifest V3 配置、版本、权限与网站主机、资源路径、五种扩展元数据语言、JavaScript 语法、过滤标记、ZIP 完整性，并运行 `tests/*.test.cjs`。构建失败时不得声称修改已完成或可发布。

仅修改文档或目录结构时，也应检查变更清单，确认没有运行时代码、Manifest、网站文件或公开 README 的非预期变化。涉及目录移动时，必须验证 `build.py` 仍能从固定路径构建成功。

## 最重要的原则

**先保护当前正式版的行为和性能，再做最小必要修改。固定文件树优先于个人偏好；除非用户明确要求重构目录，否则不要改变本文件定义的路径。**
