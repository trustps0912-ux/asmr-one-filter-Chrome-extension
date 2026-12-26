<p align="center"><img src="icons/icon128.png" width="112" height="112" alt="ASMR.one Work Filter icon"></p>

<h1 align="center">ASMR.one Work Filter v2.5.3</h1>

<p align="center"><strong>唯一の正式リリース · Chrome / Edge · Manifest V3</strong><br>MIT License</p>

<p align="center"><a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">公式サイト</a> · <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/tag/v2.5.3">v2.5.3 正式リリース</a> · <a href="LICENSE">ライセンス</a></p>

[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · 日本語 · [한국어](README.ko.md)

## 主な機能

- **アカウント履歴フィルター**：Rated、聴きたい（Marked）、Listening、Listened、Replay、Postponed を個別に非表示にできます。
- **ワンクリック表示／非表示**：同じ RJ/VJ/BJ ソースコードを持つ別エディションの表示を切り替えます。
- **複数プレイリストの保存**：複数のプレイリストを追加・個別削除でき、すべてを統合してフィルターに使用します。
- **5 言語対応**：繁体字中国語、簡体字中国語、英語、日本語、韓国語。ブラウザー言語の自動検出と手動切り替えに対応します。
- **安全な適用範囲**：自動非表示は通常の `/works` 一覧だけに適用され、作品詳細、お気に入り、個人進捗ページには影響しません。
- **更新を迅速化**：評価・進捗の更新成功後にフィルターを再読み込みし、1 分間隔のキャッシュ更新も行います。
- **状態表示とエクスポート**：読み込み・非表示件数を確認でき、アカウント記録を選択したプレイリストへ手動でエクスポートできます。

## インストール

1. [v2.5.3 共通 ZIP](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.5.3/asmrone-filter-v2.5.3-universal.zip) をダウンロードして解凍します。
2. `chrome://extensions/` または `edge://extensions/` を開きます。
3. デベロッパーモードを有効にし、「パッケージ化されていない拡張機能を読み込む」を選択します。
4. `manifest.json` が直下にあるフォルダーを指定します。
5. ASMR.one にログインしてページを更新します。

## プライバシー

既存の ASMR.one ログインセッションを使用してアカウント記録を読み込みます。パスワードを要求・保存しません。設定、キャッシュ、カスタムプレイリストはブラウザー内に保存されます。プレイリストへのエクスポートはユーザーが手動で実行した場合のみ行われます。

## 正式リリース

リポジトリ、公式サイト、ダウンロード先は **v2.5.3** の単一正式リリースに統一しています。バージョン番号、パッケージ内容、機能はそのまま維持しています。
