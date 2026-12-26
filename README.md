# ASMR.one Work Filter / ASMR.one 作品过滤器 / 作品フィルター / 작품 필터

**Chrome / Edge · Manifest V3 · v2.3.1**

A personal browser extension for filtering ASMR.one works by account history, progress, playlists, and matching RJ/VJ/BJ work families.

## Quick downloads / 快速下载

| Language | Install package | Full guide |
|---|---|---|
| 简体中文 | [下载 ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.3.1-zh-CN.zip) | [简体中文说明](README.md#简体中文) |
| English | [Download ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.3.1-en.zip) | [English guide](README.md#english) |
| 日本語 | [ZIP をダウンロード](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.3.1-ja.zip) | [日本語の説明](README.md#日本語) |
| 한국어 | [ZIP 다운로드](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.3.1-ko.zip) | [한국어 안내](README.md#한국어) |

## v2.3.1 package fix

This release fixes a packaging bug in v2.3.1: the generated `manifest.json` accidentally ended with literal backslash-n characters, which made Chrome/Edge reject the extension. The build now parses each manifest before packaging and parses it again directly from each ZIP. ZIP files now contain the extension files at the archive root, so extracting the ZIP produces the folder to select in **Load unpacked**.

## v2.3.1 package fix / v2.3.1 安装包修复

The v2.3.0 ZIPs contained a malformed `manifest.json` suffix (literal backslash+n), which caused Chrome/Edge to report “Manifest is not valid JSON — trailing characters”. v2.3.1 fixes the newline handling and validates every manifest twice: before packaging and again from inside the generated ZIP. ZIP entries are now stored at the archive root, so after extraction the selected folder directly contains `manifest.json`.

v2.3.0 的 ZIP 中 `manifest.json` 末尾错误地追加了字面量反斜杠+n，导致浏览器报告 JSON 存在多余字符。v2.3.1 已修复换行写入，并在打包前及 ZIP 内重新读取时分别解析 JSON；ZIP 也改为根目录直接包含插件文件，解压后可直接选择包含 `manifest.json` 的文件夹。

## Features / 功能

- Hide works with account rating or progress records: Rated, Marked, Listening, Listened, Replay, and Postponed.
- Hide other editions/translations sharing the same RJ/VJ/BJ source code.
- Cache-first filtering reduces page-start latency.
- A dedicated blacklist playlist can be used as a fallback when account Marked data is incomplete.
- Exporting account history to a playlist is a deliberate user action; it never writes automatically on page load.
- Hide the relevant Quasar grid cell so remaining cards reflow instead of leaving gaps.

## General installation / 通用安装

1. Download the ZIP for your preferred language from the table above and extract it.
2. Open `chrome://extensions/` in Chrome or `edge://extensions/` in Edge.
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select the extracted extension folder.
5. Sign in to ASMR.one and open the Works page.

## Permissions and privacy / 权限与隐私

- `storage` stores extension settings and local filtering cache.
- ASMR.one API host permissions are used to read account records and playlist contents.
- The extension does not request or store your ASMR.one password; it reuses the existing signed-in site session locally.
- Exporting history to a playlist is a write operation and only runs after the user explicitly clicks it. Use a dedicated empty playlist and verify the target first.
- Public or link-only playlists may be visible to other people. Use a private playlist if privacy matters.
- API or page-layout changes on ASMR.one may require maintenance.

## Validation and limitations

The source and four language packages are included. Static syntax, Manifest JSON, and ZIP integrity checks do not substitute for end-to-end testing with every live account. The extension has not been verified against all account/network combinations.

---

# 简体中文

## 功能说明

ASMR.one Work Filter 是一个 Chrome / Edge Manifest V3 扩展，用于在 ASMR.one 作品列表中隐藏已经有个人记录的作品。过滤范围包括已评分（Rated）、已标记（Marked）、正在听（Listening）、已听（Listened）、重听（Replay）和搁置（Postponed）。启用同 RJ 过滤后，同一个 RJ/VJ/BJ 来源编号的简体、繁体、日文等其他版本也会一起隐藏。

插件采用本地缓存优先策略，减少每次打开作品页时重新读取账号记录的等待；隐藏时针对 Quasar 网格布局单元处理，让剩余作品自动补位，而不是只把卡片内容设为不可见。

## Marked 屏蔽歌单方案

如果网站返回的 Marked 记录不完整，可以使用专用屏蔽歌单作为备用来源：

1. 在 ASMR.one 创建一个专用播放列表，例如 `Filter Blacklist`。
2. 在插件中填写播放列表 URL 或 ID。
3. 点击“保存并读取歌单”，歌单内的全部作品都会作为过滤规则。
4. 如果需要把现有评分和进度作品导入歌单，手动执行“导出评分/全部进度到歌单”。这是会修改歌单内容的写入操作，请使用专用空歌单并在执行前核对目标。

公开或仅链接可见的歌单可能被其他人访问；有隐私顾虑时请使用私有歌单。

## 安装步骤

1. 下载 [简体中文安装包](dist/asmrone-filter-v2.3.1-zh-CN.zip) 并解压。
2. 打开 `chrome://extensions/` 或 `edge://extensions/`。
3. 开启开发者模式。
4. 选择“加载已解压的扩展程序”，指定解压后的文件夹。
5. 登录 ASMR.one，打开 Works 作品列表页。

## 权限与隐私

- `storage`：保存插件设置及本地过滤缓存。
- ASMR.one API 主机权限：访问账号记录及播放列表数据。
- 不会要求或保存 ASMR.one 密码；使用当前网站登录会话。
- 不会在页面加载时自动向播放列表写入数据。

## 故障排查

确认 ASMR.one 已登录并刷新作品列表；若账号名单读取失败，检查插件弹窗中的 API 错误信息；若 Marked 记录不完整，使用专用屏蔽歌单方案。网站 API 或页面结构发生变化时，可能需要更新插件。

---

# English

## Overview

ASMR.one Work Filter is a Chrome / Edge Manifest V3 extension that hides works on ASMR.one when your account has a rating or progress record. Covered states include Rated, Marked, Listening, Listened, Replay, and Postponed. When same-RJ filtering is enabled, other editions or translations sharing the same RJ/VJ/BJ source code are hidden as well.

The extension uses a cache-first strategy to reduce repeated account-history loading. It hides the relevant Quasar grid cell/container so remaining cards can reflow instead of leaving empty slots.

## Marked blacklist playlist workaround

If the site's Marked records are incomplete, use a dedicated blacklist playlist as an additional source:

1. Create a dedicated playlist on ASMR.one, for example `Filter Blacklist`.
2. Enter its URL or ID in the extension.
3. Click **Save and read playlist**. Every work in the playlist becomes a filtering rule.
4. To populate the playlist from account ratings and progress, manually click **Export ratings / all progress to playlist**. This writes to the selected playlist. Use a dedicated empty playlist and verify the target before proceeding.

Public or link-only playlists may be accessible to others. Use a private playlist if privacy matters.

## Installation

1. Download and extract [the English ZIP](dist/asmrone-filter-v2.3.1-en.zip).
2. Open `chrome://extensions/` (Chrome) or `edge://extensions/` (Edge).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted extension folder.
5. Sign in to ASMR.one and open the Works page.

## Permissions, privacy and troubleshooting

`storage` saves settings and local filtering cache. ASMR.one API host permissions allow access to account records and playlist contents. The extension does not request or store your ASMR.one password; it reuses the site's existing signed-in session locally. Exporting records to a playlist is user-initiated and never runs automatically on page load.

If account records cannot be loaded, inspect the error shown in the extension popup. If Marked records are incomplete, use the dedicated blacklist playlist workaround. ASMR.one API or page-structure changes may require maintenance.

---

# 日本語

## 概要

ASMR.one Work Filter は、ASMR.one の作品一覧から、アカウントに評価または再生進捗の記録がある作品を非表示にする Chrome / Edge Manifest V3 拡張機能です。対象状態は Rated、Marked、Listening、Listened、Replay、Postponed です。同じ RJ/VJ/BJ ソースコードを持つ別言語版・別エディションも、同一作品として非表示にできます。

ローカルキャッシュを優先して読み込むことで、作品ページを開くたびに長時間待つことを減らします。カード内部だけでなく Quasar のグリッドセルを非表示にし、残りのカードが再配置されるようにします。

## Marked 対策：ブロックリスト用プレイリスト

Marked の取得が不完全な場合は、専用プレイリストを追加のフィルター元として利用できます。

1. ASMR.one で `Filter Blacklist` などの専用プレイリストを作成します。
2. 拡張機能にプレイリスト URL または ID を入力します。
3. **保存してプレイリストを読み込む**をクリックすると、リスト内の全作品がフィルター対象になります。
4. 評価・進捗履歴をプレイリストに反映する場合は、**評価・全進捗をプレイリストにエクスポート**を手動で実行します。選択したプレイリストへ書き込むため、専用の空リストを選び、実行前に対象を確認してください。

## インストール

1. [日本語 ZIP](dist/asmrone-filter-v2.3.1-ja.zip) をダウンロードして解凍します。
2. Chrome の `chrome://extensions/`、または Edge の `edge://extensions/` を開きます。
3. デベロッパーモードを有効にします。
4. **パッケージ化されていない拡張機能を読み込む**を選び、解凍したフォルダーを指定します。
5. ASMR.one にログインし、作品一覧ページを開きます。

## 権限とプライバシー

`storage` は設定とローカルフィルターキャッシュの保存に使用します。ASMR.one API のホスト権限はアカウント記録とプレイリスト内容の読み取りに使用します。ASMR.one のパスワードは要求・保存せず、既存のログインセッションをローカルで利用します。プレイリストへのエクスポートはユーザーが操作した場合のみ実行されます。

Marked の記録が不完全な場合は専用ブロックリスト用プレイリストを利用してください。API やページ構造の変更により、修正が必要になることがあります。

---

# 한국어

## 개요

ASMR.one Work Filter는 ASMR.one 작품 목록에서 계정에 평가 또는 재생 진행 기록이 있는 작품을 숨기는 Chrome / Edge Manifest V3 확장 프로그램입니다. Rated, Marked, Listening, Listened, Replay, Postponed 상태를 포함합니다. 동일한 RJ/VJ/BJ 소스 코드를 공유하는 다른 언어판이나 에디션도 함께 숨길 수 있습니다.

로컬 캐시를 먼저 적용하여 작품 페이지를 열 때마다 계정 기록을 다시 읽느라 오래 기다리는 일을 줄입니다. 카드 내부만 숨기는 것이 아니라 Quasar 그리드 셀을 숨겨 남은 카드가 자연스럽게 재배치되도록 합니다.

## Marked 차단 재생목록 대안

사이트에서 Marked 기록을 완전히 가져오지 못하는 경우 전용 차단 재생목록을 추가 필터 소스로 사용할 수 있습니다.

1. ASMR.one에서 `Filter Blacklist`와 같은 전용 재생목록을 만듭니다.
2. 확장 프로그램에 재생목록 URL 또는 ID를 입력합니다.
3. **저장 후 재생목록 읽기**를 클릭하면 목록의 모든 작품이 필터 규칙이 됩니다.
4. 계정 평가 및 진행 기록을 재생목록에 채우려면 **평가/전체 진행 기록을 재생목록으로 내보내기**를 직접 실행합니다. 선택한 재생목록에 쓰기 작업을 하므로 전용 빈 목록을 사용하고 실행 전에 대상을 확인하세요.

## 설치

1. [한국어 ZIP](dist/asmrone-filter-v2.3.1-ko.zip)을 다운로드하고 압축을 풉니다.
2. Chrome에서 `chrome://extensions/`, Edge에서 `edge://extensions/`를 엽니다.
3. 개발자 모드를 켭니다.
4. **압축해제된 확장 프로그램을 로드**를 선택하고 압축을 푼 폴더를 지정합니다.
5. ASMR.one에 로그인한 뒤 작품 목록 페이지를 엽니다.

## 권한 및 개인정보

`storage`는 설정과 로컬 필터 캐시 저장에 사용됩니다. ASMR.one API 호스트 권한은 계정 기록 및 재생목록 내용 읽기에 사용됩니다. ASMR.one 비밀번호를 요청하거나 저장하지 않으며, 현재 로그인 세션을 로컬에서 재사용합니다. 재생목록 내보내기는 사용자가 직접 실행할 때만 이루어집니다.

Marked 기록이 불완전하면 전용 차단 재생목록 대안을 사용하세요. ASMR.one API 또는 페이지 구조가 변경되면 유지보수가 필요할 수 있습니다.

---

## License / 许可证 / ライセンス / 라이선스

MIT License — see [LICENSE](LICENSE).

**AI 协助声明 / AI assistance disclosure:** 本项目的代码整理、说明文档及部分翻译在 AI 工具协助下完成；项目维护者负责审核、整合与发布。 Code organization, documentation, and some translations were prepared with AI assistance; the project maintainer reviewed, integrated, and published the work.