# study-log

勉強した内容と時間を記録して、今週の合計や項目ごとの合計を表示するアプリ。
作者は、React・TypeScriptを学習中のJavaエンジニア（バックエンドの実務経験8年、Reactは学習を始めたばかり）。
**作者が読んで理解し、自分で説明できるコードであること**を、何よりも優先する。

## 目的
- React＋TypeScriptで、動く成果物（SPA）を作る
- その後、Spring BootのREST APIとつなぎ、画面からDBまで一人で作れることを示す
- AIを使った開発（Claude Code）の進め方そのものも、学習の対象にする

## 技術
- フロントエンド：React 19 + TypeScript + Vite（このフォルダの直下）
- リンター：Oxlint（`npm run lint`）。ESLintは使っていない
- バックエンド（予定）：Spring Boot（Java）、`backend/` フォルダに作る。DBはH2から始め、のちにPostgreSQL。REST API `/api/records`
- 公開：アプリは公開しない（ログイン機能がないため）。GitHubのコード・README・スクリーンショットで見せ、動作は自分のPCで見せる

## フォルダの使い分け
- `src/App.tsx`、`src/App.css`：Viteの見本。**変更しない**（作者が残しておきたいもの）
- `src/practice/`：Reactの公式チュートリアルの練習用。**作者から頼まれない限り変更しない**
- `src/studylog/`：学習記録アプリ本体を作る場所（コンポーネント、型、処理）
- `src/main.tsx`：どの画面を表示するかを切り替える入口。学習記録アプリを表示するときは、ここで `StudyLogApp` を表示する（変更するときは、元の行をコメントで残す）

## データの形
```ts
type Category = 'React' | 'Spring Boot' | 'PM試験' | 'その他';

type StudyRecord = {
  id: string;        // crypto.randomUUID() で作る
  date: string;      // 'YYYY-MM-DD'
  category: Category;
  minutes: number;   // 1〜600
  memo: string;
};
```

## 作る順番（段階）
1. 固定データで一覧を表示する
2. 記録を追加する（入力チェックあり）
3. 記録を削除・編集する
4. localStorageに保存する
5. 今週の合計と、項目ごとの合計を表示する
6. 見た目を整える
7. Spring BootでAPIを作り、localStorageの代わりにAPIを呼ぶ

## 進め方のルール
- **一度に大きく作らない。** 1つの段階が終わったら止めて、何を変えたかを日本語で説明する。次の段階には、作者の確認を取ってから進む
- 新しく出てきたReact・TypeScript・Springの概念は、説明の中で一言で説明する（例：「useEffectは、表示のあとに行う処理を書く仕組みです」）
- 作者に「この部分を説明して」と言われたら、1行ずつ、初学者にも分かる言葉で説明する
- 新しいライブラリを追加するときは、先に理由を説明して、作者の確認を取る
- 既存のファイルを大きく書き換える・消すときは、先に確認を取る

## コードのルール
- コメントは日本語で、初学者にも分かるように書く
- TypeScriptで `any` を使わない。型をはっきり書く
- コンポーネントは1ファイル1つ。名前は大文字で始める（例：`RecordList.tsx`）
- stateは直接書き換えない（新しい配列・オブジェクトを作ってsetする）
- リストの `key` には index ではなく `id` を使う
- 計算で出せる値（合計など）は、stateにしない
- 入力チェックを必ず入れる（日付・項目・時間は必須、時間は1〜600分）。エラーは画面にメッセージで表示する
- localStorageの読み込みに失敗しても、画面が壊れないようにする（try/catch）
- APIを呼ぶときは、読み込み中とエラーの表示を必ず作る

## 確認とコミット
- 変更のあとは、`npm run lint` と `npm run build` が通ることを確認する
- 段階ごとにコミットする。コミットメッセージは Conventional Commits の形で、日本語で書く
  - `feat:` 機能の追加／`fix:` 不具合の修正／`style:` 見た目／`refactor:` 動きを変えない書き直し／`test:` テスト／`docs:` 文書／`chore:` 雑多な作業
- コミットとpushは、作者が内容を確認してから行う（作者に頼まれたときだけ実行する）
