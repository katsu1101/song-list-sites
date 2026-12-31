# 戸定梨香ちゃんの歌リスト

> [!IMPORTANT]
> このリポジトリでの運用は終了しました。戸定梨香ちゃんの歌リストは [katsu1101/song-list-linca-tojou](https://github.com/katsu1101/song-list-linca-tojou) へ移行しています。今後の更新はそちらで行ってください。

千葉県ご当地VTuber戸定梨香さんがYouTube上で歌った歌を、管理・検索するためのNext.jsアプリケーションです。

## サイトURL

https://katsu1101.github.io/song-list-linca-tojou/

![戸定梨香ちゃんの歌リスト（スクリーンショット）.png](%E6%88%B8%E5%AE%9A%E6%A2%A8%E9%A6%99%E3%81%A1%E3%82%83%E3%82%93%E3%81%AE%E6%AD%8C%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%B3%E3%82%B7%E3%83%A7%E3%83%83%E3%83%88%EF%BC%89.png)

## 機能概要

- 歌リスト取得スクリプト
  - 「きっくーのメモ帳」から歌リストデータを取得し、歌リストに合わせてYouTubeから動画データも取得してファイル出力
  - Googleスプレッドシートから歌の付属情報と配信リストを取得してCSV出力
- PWAアプリケーション
  - 文字検索、タグ検索、検索結果をXにポスト
  - 動画再生（YouTubeリンク）
  - 歌再生（秒数指定YouTubeリンク）
  - 歌の付属情報（CSVファイルを読み込んで付属情報を検索や表示に使用）

## 必要環境

- Node.js（公開用の自動実行では22を使用）
- pnpm 11
- データ作成時のみ、`.env`ファイルへの設定（下記「環境変数」参照）

## セットアップ

1. リポジトリをクローン

```shell
git clone https://github.com/katsu1101/song-list-sites
cd song-list-sites
```

2. 依存関係をインストール

```shell
pnpm install --frozen-lockfile
```

3. `.env`ファイルの用意（データ作成をする場合のみ）

プロジェクトのルートに`.env`ファイルを作り、下記「環境変数」の項目を設定してください。

## 実行方法

### 開発サーバ起動

ローカルでNext.jsの開発サーバを起動します（http://localhost:3000）。

```shell
pnpm run dev:linca
```

### データ作成

「きっくーのメモ帳」、YouTube、Googleスプレッドシートから情報を取得し、`public/linca/songs.json`、`public/songinfo.csv`、`public/streaming_list.csv`を作成・更新します。

```shell
pnpm run generate:json
```

### ビルド

本番環境用の環境変数をセットして、静的サイトを`out/`にビルドします。

```shell
pnpm run build:linca
```

### テスト

```shell
pnpm test
```

## 環境変数

データ作成（`pnpm run generate:json`）で使う項目です。`.env`ファイルに設定してください。

```dotenv
# YouTube Data APIのキー
YOUTUBE_API_KEY=

# 歌リストの取得元URL（きっくーのメモ帳）
SONG_LIST_URL1=
SONG_LIST_URL2=
SONG_LIST_URL3=

# 歌情報リスト（GoogleスプレッドシートのIDとGID）
SONG_LIST_SHEET_ID=
SONG_LIST_GID=
STREAMING_LIST_GID=
```

## ディレクトリ構成

```
.
├─ .github/workflows/   // 公開用の自動実行
├─ public/              // 公開ファイル（アイコン、songs.json、CSVなど）
│    └─ linca/          // 戸定梨香ちゃん用データ・アイコン
├─ scripts/             // データ作成スクリプト
│    └─ lib/            // スクリプト側の共通処理
├─ src/
│    ├─ app/            // アプリの本体
│    ├─ components/     // Reactコンポーネント
│    ├─ lib/            // アプリ側の共通処理
│    ├─ site/           // サイト設定
│    └─ types/          // 型定義
├─ next.config.ts       // Next.jsの設定
├─ tsconfig.json        // TypeScript設定
└─ package.json
```

## デプロイ方法

GitHub Actionsの手動実行で公開します。公開先は別リポジトリ`katsu1101/song-list-linca-tojou`の`gh-pages`ブランチです。

- アプリ全体を公開する場合：ワークフロー「Deploy LINCA (manual)」を実行
  - ビルド結果を公開先リポジトリへ反映します
- データのみを公開する場合：ワークフロー「Deploy LINCA data (manual)」を実行
  - `public/`内のデータファイル（songs.json、CSV、更新日時）を公開先リポジトリへ反映します

データを更新してから公開する場合は、先に`pnpm run generate:json`でデータを作成し、変更をコミットしてからワークフローを実行してください。

## ライセンス

このプロジェクトは [MIT License](./LICENSE) のもとで公開しています。
詳しくは `LICENSE` ファイルをご確認ください。

## 作者 / 関係者

- [かつき](https://x.com/katsu1101)：開発担当
- [きっくーさん](https://x.com/kicku_tw)：データ提供
