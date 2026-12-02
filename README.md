# 学習記録アプリ（study-log）

勉強した内容と時間を記録して、今週の合計や項目ごとの合計を表示するアプリです。

> 開発中です。現在は画面側（React）が動きます。今後、Spring Boot の REST API とつなぐ予定です。

## できること

- 学習記録の一覧（日付の新しい順）、追加、編集、削除
- 入力チェックとエラー表示（日付・項目・時間は必須、時間は1〜600分の整数）
- ブラウザへの保存（localStorage）。保存データが壊れていても、画面が止まらない
- 今週（月曜〜日曜）の合計と、項目ごとの合計
- スマホの幅とダークモードへの対応

## 使っている技術

| 分類 | 技術 |
| --- | --- |
| 画面 | React 19、TypeScript、Vite |
| 見た目 | CSS（ライブラリなし） |
| リンター | Oxlint |
| 保存先 | localStorage（今後、REST API に置き換える予定） |

## 動かし方

Node.js（20.19 以上の 20 系、または 22.12 以上）が必要です。

```bash
git clone https://github.com/raymondkaga219-netizen/study-log.git
cd study-log
npm install
npm run dev
```

表示された URL（通常は http://localhost:5173/ ）をブラウザで開きます。

| コマンド | 内容 |
| --- | --- |
| `npm run lint` | コードの問題を調べる |
| `npm run build` | 型を調べて、公開用のファイルを作る |

## 構成

```
main.tsx（入口）
 └─ StudyLogApp（記録の一覧を state で持つ）
     ├─ Summary（合計の表示）
     ├─ RecordForm（追加の入力フォーム）
     └─ RecordList（一覧）
         └─ RecordItem（記録1件。編集中は RecordForm を表示）
```

アプリ本体は `src/studylog/` にあります。画面の部品のほかに、次のファイルがあります。

- `types.ts`：データの型
- `recordStorage.ts`：localStorage への保存と読み込み
- `summaryUtils.ts`：合計と、今週の範囲の計算
- `sampleRecords.ts`：何も保存されていないときに表示する記録

`src/App.tsx` は Vite の見本、`src/practice/` は React 公式チュートリアルの練習です。

## 工夫したところ

- **合計は state にせず、記録から計算する**：記録と合計が食い違わないようにするため
- **保存データの形を、読み込むときに調べる**：TypeScript の型は実行時に消えるため、型ガードで確かめる。壊れていた場合は、元のデータを別名で残す
- **追加と編集で入力フォームを共通にする**：入力チェックを1か所にまとめるため
- **保存と計算の処理を、画面の部品から分ける**：API への置き換えや、計算の確認をしやすくするため

## AI の使い方

Claude Code を使って開発しています。

- 最初に [CLAUDE.md](CLAUDE.md) でルールを決め、機能を段階に分けて実装を任せる
- 段階ごとに止めて説明させ、内容を承認してからコミットする
- 変更は段階ごとにプルリクエストにし、lint と build を通す

## 今後の予定

- Spring Boot で REST API（`/api/records`）を作り、画面とつなぐ
- 自動テストを追加する
- 画面を Vercel で公開する
