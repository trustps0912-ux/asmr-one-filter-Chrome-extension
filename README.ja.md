# ASMR.one 作品フィルター v2.4.0

ASMR.one の作品一覧をフィルタリングする Chrome / Edge Manifest V3 拡張機能です。

## v2.4.0 の変更点

- **Rated、Listening、Listened、Replay、Postponed** を 5 つの独立したスイッチに分割しました。
- **RJ/VJ/BJ の同一ソース別エディション連動**を任意設定として復元しました。初期設定はオフです。
- RJ ソース番号を通常の作品 ID セットに混在させる不具合を修正しました。作品 ID の完全一致とソース番号の照合は独立しています。
- Marked は自動取得する進捗状態から除外しました。専用ブロックリストを使い、フィルターを個別に切り替えます。
- 設定画面をダークバイオレットと角丸デザインに変更し、ホームページ、プレビュー、ドキュメント、リリース説明を更新しました。

## 主な機能

- Rated、Listening、Listened、Replay、Postponed の個別フィルター。
- 任意の RJ/VJ/BJ 同一ソース別エディション非表示。作品 ID の完全一致には影響しません。
- 専用ブロックリスト用プレイリストと独立した有効/無効スイッチ。必要に応じて Marked 作品を手動で追加できます。
- アカウント記録とプレイリストを並行読み込みし、最大 4 件の API リクエストでページをまとめて取得します。
- 読み込み中はページ上部に進捗を表示し、フィルター完了後に DOM から削除します。余白は残りません。
- 設定とキャッシュはローカル保存。ASMR.one のパスワードは要求・保存しません。

## ダウンロード

- [简体中文](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.0-zh-CN.zip)
- [English](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.0-en.zip)
- [日本語](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.0-ja.zip)
- [한국어](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.0-ko.zip)

## インストール

1. 使用する言語の ZIP をダウンロードして解凍します。
2. `chrome://extensions/` または `edge://extensions/` を開きます。
3. デベロッパーモードを有効にし、「パッケージ化されていない拡張機能を読み込む」を選択します。
4. `manifest.json` が直下にあるフォルダーを指定します。
5. ASMR.one にログインして作品一覧を開きます。

## Marked の代替方法

Marked は自動取得する独立した進捗状態ではありません。ASMR.one で専用プレイリストを作成し、非表示にしたい Marked 作品を手動で追加してください。拡張機能に URL または ID を入力し、「ブロックリスト内の作品を非表示」を有効にします。手動エクスポートでは Rated、Marked、Listening、Listened、Replay、Postponed を選択したプレイリストに書き込めます。専用の空リストを使用し、実行前に対象を確認してください。

## 照合ルール

- 作品 ID の完全一致には、選択したアカウント記録または有効なプレイリストの ID のみを使用します。
- RJ/VJ/BJ ソース番号は別セットに保持し、同一ソース連動を有効にした場合だけ照合します。
- 設定の切り替え後、現在のページをすぐに再スキャンします。

## 検証と制限

ビルド時に JavaScript 構文、Manifest JSON、必要ファイル、ZIP の整合性を検証します。すべての実アカウントや大規模プレイリストの E2E テストを保証するものではありません。ASMR.one API やページ構造が変わると保守が必要になる場合があります。

## バージョン履歴

- **v2.4.0** — 個別進捗フィルター、安全な任意 RJ 連動、独立プレイリスト設定、ダーク角丸 UI。
- **v2.3.3** — アカウント/プレイリストの並行読み込みとページ上部の進捗表示。
- **v2.3.2** — 同一ソース連動を一時削除し、作品 ID の完全一致に変更。
- **v2.3.1** — Manifest のパッケージ問題を修正し、ZIP のルートに拡張ファイルを配置。

MIT License。詳細は [LICENSE](LICENSE) を参照してください。

**AI 使用の明記：** コード整理、ドキュメント、翻訳の一部は AI の支援を受け、プロジェクト管理者が確認・統合しています。
