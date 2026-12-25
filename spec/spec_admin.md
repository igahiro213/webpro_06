# 管理者向け仕様書（3システム共通）

## 1. 概要

この文書は、サービスを立ち上げる人向けに、次の3システムの起動、停止、運用の方法をまとめたものである。

| システム | パス | 変数 | 初期件数 |
|---|---|---|---|
| ルセラフィムメンバー紹介 | `/members` | `members` | 5 |
| 福岡ソフトバンクホークス選手名鑑 | `/hawks` | `players` | 10 |
| 2026年アーティストランキング（代表） | `/artists` | `artists` | 10 |

3システムは1つのサーバープログラム `app5.js` で同時に動き、ポート番号 `8080` を使う。`app5.js` には、京葉線システムや練習用の機能も含まれる。

## 2. 動作環境

- Node.js（`npm` を含む）。必要なバージョン：[要確認]
- Git
- Webブラウザ
- ポート番号 `8080` が空いていること

使用パッケージは Express（`^4.21.2`）と EJS（`^3.1.10`）。
## 3. ファイル構成

3システムに関係するファイルは次のとおり。

```text
webpro_06/
├── app5.js                  # サーバー本体と初期データ
├── package.json             # 使用パッケージの定義
├── public/                  # 新規登録画面
│   ├── le_sserafim_new.html
│   ├── hawks_new.html
│   └── artists_new.html
├── views/                   # 一覧・詳細・編集画面
│   ├── le_sserafim.ejs / le_sserafim_detail.ejs / le_sserafim_edit.ejs
│   ├── hawks.ejs / hawks_detail.ejs / hawks_edit.ejs
│   └── artists.ejs / artists_detail.ejs / artists_edit.ejs
└── spec/                    # 仕様書
    ├── spec_admin.md
    ├── spec_user.md
    └── images/
```

## 4. インストール

```bash
git clone https://github.com/igahiro213/webpro_06
cd webpro_06
npm install
```

## 5. 起動

`webpro_06` フォルダで次を実行する。

```bash
node app5.js
```

`Example app listening on port 8080!` と表示されたら、次のURLを開いて表示を確認する。

- http://localhost:8080/members
- http://localhost:8080/hawks
- http://localhost:8080/artists

`npm start` は使わない（`app4.js` が起動する）。外部への公開方法：[未記載]

## 6. 停止

サーバーを起動したターミナルで `Ctrl + C` を押す。`Ctrl + Z` は一時停止になり、ポートが使われたままになるので使わない。

## 7. 起動や表示ができない場合

| 症状 | 原因と対処 |
|---|---|
| `command not found: node` | Node.js をインストールし、ターミナルを開き直す。 |
| `Cannot find module 'express'` | `webpro_06` フォルダで `npm install` を実行する。 |
| `Cannot find module '.../app5.js'` | 場所が違う。`cd` で `webpro_06` に移動する。 |
| 画面に `Failed to lookup view` | 別の場所から起動している。停止して `webpro_06` 内で起動し直す。 |
| `EADDRINUSE` | ポート `8080` が使用中。`lsof -i :8080`（macOS）でPIDを調べ、`kill <PID>` で終了する。 |

## 8. 運用上の注意と制限

- **データは再起動で初期化される**：データは変数内にだけ記録している。ブラウザの再読み込みでは消えない。
- **認証がない**：アクセスできる人は誰でも追加、変更、削除ができる。外部にそのまま公開しない。
- **確認画面がない**：削除のURLを開くと、すぐに削除される。
- **URL末尾の番号は配列の位置（0始まり）**：IDではない。削除すると後ろの番号がずれるため、古い画面から操作すると別のデータが対象になる。
- **IDが重複することがある**：新しいIDは「件数+1」のため、途中を削除してから追加すると重複する。
- **存在しない番号はエラーになる**：例として `/hawks/999` はエラー（500）になる。
- **入力チェックが少ない**：新規登録は空欄だけを確認する。編集は空欄でも保存でき、数字の欄に文字も入力できる。
- **順位は自動調整されない**：アーティストの順位は並べ替えも重複確認もしない。

## 9. 3システム間の操作統一状況

`{r}` は `members` / `hawks` / `artists`、`{n}` は配列の位置を表す。

| 操作 | メソッドとURL | 操作後の画面 |
|---|---|---|
| 一覧 | `GET /{r}` | 一覧 |
| 詳細 | `GET /{r}/{n}` | 詳細 |
| 登録画面 | `GET /{r}/create` | 新規登録 |
| 追加 | `POST /{r}` | 一覧 |
| 編集画面 | `GET /{r}/edit/{n}` | 編集 |
| 変更 | `POST /{r}/update/{n}` | 一覧 |
| 削除 | `GET /{r}/delete/{n}` | 一覧 |

```mermaid
flowchart LR
  L[一覧] -->|名前を押す| D[詳細]
  L -->|追加| N[新規登録]
  N -->|登録| L
  D -->|編集| E[編集]
  E -->|登録| L
  D -->|削除| L
  D -->|一覧に戻る| L
  E -->|一覧に戻る| L
```

### 差異と理由

| 差異 | 理由 |
|---|---|
| ルセラフィムだけ、パス（`members`）とファイル名（`le_sserafim`）が違う | [要確認] |
| 一覧の表示項目が違う | 扱うデータの内容が異なるため。項目の選定理由は [要確認] |
| アーティスト一覧にはIDがなく、順位を表示する | [要確認] |
| 追加時の数値変換は、身長（members）と背番号（hawks）だけ行う | [要確認] |

### RESTとの差異

一般的な REST では、変更は `PUT`、削除は `DELETE` を使う。本システムはリンクとHTMLフォームで画面を作っており、フォームが送れるのは GET と POST だけのため、変更に POST、削除に GET を使っている。この方式を採用した意図：[要確認]

## 関連情報

- [利用者向け仕様書（2026年アーティストランキング）](spec_user.md)
- [開発者向け仕様書（LE SSERAFIMメンバー紹介システム）](spec_dev_members.md)
- [開発者向け仕様書（福岡ソフトバンクホークス選手名鑑システム）](spec_dev_hawks.md)
- [開発者向け仕様書（2026年に聴いたアーティストランキングシステム）](spec_dev_artists.md)
- [ソースコード（GitHub）](https://github.com/igahiro213/webpro_06)
