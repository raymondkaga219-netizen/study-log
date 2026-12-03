# 学習記録アプリ（study-log）

勉強した内容と時間を記録して、今週の合計や項目ごとの合計を表示するアプリです。
画面（React）から REST API（Spring Boot）を呼び、データベース（H2）に保存します。

> 公開サイトはありません。自分の PC の中で動かすアプリです（ログイン機能がないため）。

![学習記録アプリの画面（ダークモード）。上から、今週の合計と項目ごとの合計、入力フォーム、記録の一覧](docs/screenshot.png)

## できること

- 学習記録の一覧（日付の新しい順）、追加、編集、削除
- 入力チェックとエラー表示（日付・項目・時間は必須、時間は1〜600分の整数、メモは1000文字まで）。画面と API の両方で行う
- 今週（月曜〜日曜）の合計と、項目ごとの合計
- 読み込み中・送信中・通信エラーの表示
- スマホの幅とダークモードへの対応

## 使っている技術

| 分類 | 技術 |
| --- | --- |
| 画面 | React 19、TypeScript、Vite、CSS（ライブラリなし） |
| API | Java 21、Spring Boot 4.1（Web MVC、Data JPA、Validation） |
| データベース | H2（ファイルに保存） |
| テスト・確認 | JUnit（API）、Oxlint（画面） |

## 動かし方

Node.js（20.19 以上の 20 系、または 22.12 以上）と、Java 21 が必要です。Maven は付属の Maven Wrapper が用意します。

```bash
git clone https://github.com/raymondkaga219-netizen/study-log.git
cd study-log
```

API と画面を、別々のターミナルで起動します。

```bash
# 1つ目：API（http://localhost:8080）
cd backend
./mvnw spring-boot:run      # Windows の PowerShell では .\mvnw.cmd spring-boot:run
```

```bash
# 2つ目：画面（http://localhost:5173）
npm install
npm run dev
```

ブラウザで http://localhost:5173/ を開きます。API は、この URL の画面からの接続だけを許可しています。

| コマンド | 内容 |
| --- | --- |
| `npm run lint` | 画面のコードの問題を調べる |
| `npm run build` | 型を調べて、配布用のファイル（`dist/`）を作る |
| `./mvnw clean test`（`backend` で） | API のテストを実行する |

## 構成

```
ブラウザ
 └─ StudyLogApp（記録の一覧を state で持つ）
     ├─ Summary（合計の表示）
     ├─ RecordForm（入力フォーム。追加と編集で共通）
     └─ RecordList → RecordItem（一覧と、記録1件）
          │
          │ recordApi.ts（fetch で JSON を送受信）
          ▼
Spring Boot（/api/records）
 └─ Controller → Service → Repository → H2
```

- 画面：`src/studylog/`（`src/App.tsx` は Vite の見本、`src/practice/` は React 公式チュートリアルの練習）
- API：`backend/`

### API

| メソッド | URL | 内容 | 成功 | 失敗 |
| --- | --- | --- | --- | --- |
| GET | `/api/records` | 一覧 | 200 | － |
| POST | `/api/records` | 追加 | 201 | 400 |
| PUT | `/api/records/{id}` | 更新 | 200 | 400、404 |
| DELETE | `/api/records/{id}` | 削除 | 204 | 400、404 |

## 工夫したところ

- **合計は state にせず、記録から計算する**：記録と合計が食い違わないようにするため
- **API が成功してから画面を変える**：画面とデータベースが食い違わないようにするため。失敗したときは入力した値を残し、メッセージを出す
- **届いたデータの形を、使う前に調べる**：TypeScript の型は実行時に消えるため、型ガードで確かめる
- **入力チェックを API でも行う**：API は画面を通さずに呼べるため
- **追加と編集で入力フォームを共通にする**：入力チェックを1か所にまとめるため
- **テストが役に立つことを確かめる**：コードや設定をわざと壊し、テストが失敗することを確認

## AI の使い方

Claude Code を使って開発しています。

- 最初に [CLAUDE.md](CLAUDE.md) でルールを決め、機能を段階に分けて実装を任せる
- 段階ごとに止めて説明させ、内容を承認してからコミットする
- 変更は段階ごとにプルリクエストにし、lint・build・テストを通す

## 今後の予定

- データベースを PostgreSQL に変える
- 画面の自動テストを追加する
