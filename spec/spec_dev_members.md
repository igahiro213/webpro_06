# 開発者向け仕様書（LE SSERAFIMメンバー紹介システム）

## 1. 概要

メンバーの情報を一覧表示し，詳細表示，追加，変更，削除を行うWebアプリケーションである．リソース名は `/members`．データは変数に記録するため，サーバを再起動すると初期状態に戻る．

## 2. 構成

| ファイル | 役割 |
|---|---|
| `app5.js` | データとルーティング（3システム共通） |
| `views/members.ejs` | 一覧画面 |
| `views/members_detail.ejs` | 詳細画面 |
| `views/members_edit.ejs` | 編集画面 |
| `public/members_new.html` | 追加画面 |

使用技術は Node.js，Express，EJS で，京葉線システム（`keiyo2`）と同じ構成である．起動は `npm install` の後に `node app5.js` を実行し，`http://localhost:8080/members` を開く．

## 3. データ構造

配列 `members` に，1件を1つのオブジェクトとして記録する．初期データは5件である．

| プロパティ | 内容 | 初期データの型 |
|---|---|---|
| `id` | 登録番号 | 数値 |
| `name` | 名前 | 文字列 |
| `realname` | 本名 | 文字列 |
| `birthday` | 誕生日（YYYY-MM-DD） | 文字列 |
| `nationality` | 国籍 | 文字列 |
| `height` | 身長（cm） | 数値 |

```js
let members = [
  { id: 1, name: "CHAEWON", realname: "キム・チェウォン", birthday: "2000-08-01", nationality: "韓国", height: 164 },
  // ...
];
```

URLの `:number` は `id` ではなく**配列の添字（0始まり）**である．例えば `/members/0` は配列の先頭を表す．

## 4. ページ遷移

```mermaid
flowchart TD
  L["一覧 /members"] -->|名前をクリック| D["詳細 /members/:number"]
  L -->|追加リンク| N["追加 /public/members_new.html"]
  N -->|登録ボタン| L
  D -->|編集リンク| E["編集 /members/edit/:number"]
  E -->|登録ボタン| L
  D -->|削除リンク| L
  D -->|メンバー一覧に戻る| L
  E -->|メンバー一覧に戻る| L
```

「追加」リンクは `/members/create` を開き，サーバが追加画面へリダイレクトする．追加画面には一覧へ戻るリンクがないため，中止するときはブラウザの「戻る」を使う．

## 5. HTTPメソッドとリソース名

| 機能 | メソッド | リソース名 | 処理後に表示する内容 |
|---|---|---|---|
| 一覧表示 | GET | `/members` | 一覧画面 |
| 追加画面 | GET | `/members/create` | 追加画面へリダイレクト |
| 追加 | POST | `/members` | 一覧へリダイレクト（追加した行は末尾） |
| 詳細表示 | GET | `/members/:number` | 詳細画面 |
| 編集画面 | GET | `/members/edit/:number` | 現在の値が入った編集画面 |
| 変更 | POST | `/members/update/:number` | 一覧へリダイレクト |
| 削除 | GET | `/members/delete/:number` | 一覧へリダイレクト（確認画面なし） |

HTMLのリンクとフォームで送れるのは GET と POST だけなので，変更は POST，削除は GET を使っている．

## 6. 機能の詳細

### 6.1 一覧表示
`members` を `members.ejs` に `data` として渡し，ID，名前，本名を表にする．名前は詳細画面へのリンクで，リンク先の番号は0から数えた行の位置である．

### 6.2 詳細表示
`members[number]` を `data`，番号を `id` として `members_detail.ejs` に渡し，全項目を表示する．テンプレートの `id` は配列の添字，`data.id` は登録番号である．

### 6.3 追加
追加画面の `name`，`realname`，`birthday`，`nationality`，`height` を `req.body` から受け取り，それぞれ同じ名前の定数に代入する．このとき `height` は `Number()` で数値に変換する．`id` は「配列の件数+1」とする．これらをまとめたオブジェクトを `members.push()` で配列の末尾に追加し，`console.log()` で追加後の配列をサーバの端末に出力してから，一覧へリダイレクトする．追加画面の全項目には `required` を指定している．

### 6.4 変更
`members[number]` の `name`，`realname`，`birthday`，`nationality`，`height` を，送られた値で上書きする．`height` は `Number()` で数値に変換する．`id` は変更しない．

### 6.5 削除
`members.splice(number, 1)` で1件取り除く．後ろのデータの添字は1つずつ前にずれる．

## 7. 3システム間の統一

画面の流れと，URLの形（`/リソース名/操作/番号`）は3システムで共通である．リソース名は `/members`，`/hawks`，`/artists` である．一覧の表示項目と詳細の項目は，扱うデータが異なるため違う．数値の項目（身長，背番号，順位，再生時間）は，3システムとも追加時と変更時に `Number()` で数値に変換する．

## 8. 既知の問題と改良案

| 問題 | 改良案 |
|---|---|
| 存在しない番号の詳細・編集・変更はエラー（500）になる | データの有無を確認し，404を返す |
| `/members/delete/abc` のような数字でない指定で，**先頭のデータが削除される** | 番号が範囲内の整数かを確認してから削除する |
| 削除後に追加すると `id` が重複することがある | 次に使う番号を別の変数で管理する |
| 削除後，古い画面から操作すると別のデータが対象になる | URLに添字ではなく `id` を使う |
| 削除がGETで，URLを開くだけで実行される | 確認画面を設け，POSTで削除する |
| 編集画面では空欄でも保存でき，数値欄に文字を入れると `NaN` が保存される | `required`，`type="number"`，サーバ側の確認を追加する |

その他の注意点：

- `height` は，追加・変更の後も数値型である．ただし，数値でない文字を入力すると `NaN` が保存される．

## 関連情報

- [利用者向け仕様書（2026年アーティストランキング）](spec_user.md)
- [管理者向け仕様書（3システム共通）](spec_admin.md)
- [開発者向け仕様書（福岡ソフトバンクホークス選手名鑑システム）](spec_dev_hawks.md)
- [開発者向け仕様書（2026年に聴いたアーティストランキングシステム）](spec_dev_artists.md)
- [ソースコード（GitHub）](https://github.com/igahiro213/webpro_06)
