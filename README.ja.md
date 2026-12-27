<p align="center"><img src="icons/icon128.png" width="112" height="112" alt="ASMR.one Work Filter icon"></p>

<h1 align="center">ASMR.one Work Filter v2.6.2</h1>

**不具合・ご意見（コードブロックのコピーをクリック）：**

```text
trustps0912@gmail.com
```

<p align="center"><strong>正式リリース · Chrome / Edge · Manifest V3</strong><br>MIT License</p>

<p align="center"><a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">公式サイト</a> · <a href="https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=ja">Chrome ウェブストア</a> · <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip">ソースコードアーカイブ</a> · <a href="LICENSE">ライセンス</a></p>

[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · 日本語 · [한국어](README.ko.md)

## インターフェースのスクリーンショット

<p align="center"><img src="docs/assets/screenshots/02_Japanese.webp" width="900" alt="ASMR.one Work Filter 日本語画面"></p>

## 主な機能

- **アカウント履歴フィルター**：Rated、聴きたい（Marked）、Listening、Listened、Replay、Postponed を個別に非表示にできます。
- **2 つのフィルターモード**：ページ更新時のみ適用するモードとリアルタイムモードを選択できます。
- **リアルタイム差分更新**：初回にアカウント記録とカスタムプレイリストをすべて読み込み、評価または Marked の変更成功後は対象作品だけを更新します。
- **ページ更新時の強制同期**：通常の Works ページを再読み込みすると、リスト全体を自動的に更新します。手動更新にも対応します。
- **複数プレイリストの保存**：複数のリストを追加・個別削除でき、すべてを統合してフィルターに使用します。
- **ブラウザーショートカット**：ブラウザーの拡張機能ショートカット設定で、リスト強制更新と一括表示／非表示を設定できます。
- **5 言語対応**：繁体字中国語、簡体字中国語、英語、日本語、韓国語。ブラウザー言語の自動検出と手動切り替えに対応します。
- **安全な適用範囲**：自動非表示は通常の `/works` 一覧だけに適用され、作品詳細、お気に入り、個人進捗ページには影響しません。
- **状態表示とエクスポート**：読み込み・非表示件数を確認でき、アカウント記録を選択したプレイリストへ手動でエクスポートできます。

ソースアーカイブ：[v2.6.2 完全なソースパッケージ（ビルドスクリプト、テスト、ウェブサイト、多言語ドキュメントを含む）](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip)。

## インストール

1. [Chrome ウェブストア](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=ja) を開き、「Chrome に追加」をクリックしてインストールします。
2. インストール後、ASMR.one にログインして Works ページを再読み込みします。

## ショートカット

初期候補は `Alt + Shift + R`（リスト強制更新）と `Alt + Shift + H`（同一ソース作品の表示／非表示切り替え）です。ブラウザーの拡張機能ショートカット画面で変更できます。

## プライバシー

既存の ASMR.one ログインセッションを使用してアカウント記録を読み込みます。パスワードを要求・保存しません。設定、キャッシュ、カスタムプレイリストはブラウザー内に保存されます。リアルタイムモードでは ASMR.one の評価とプレイリスト所属変更を監視して該当作品のローカルルールを更新します。プレイリストへのエクスポートはユーザーが手動で実行した場合のみ行われます。

## 正式リリース

インストールは [Chrome ウェブストア](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=ja) から行えます。GitHub Release にはソースアーカイブと手動インストール用ファイルを引き続き掲載します。
