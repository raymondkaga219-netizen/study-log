// 学習記録アプリで使う「型」をまとめたファイルです。
// 型は、データがどんな形をしているかを TypeScript に教えるためのものです。

// 勉強の項目。この4つの文字列のどれか1つだけを入れられます（ユニオン型）。
export type Category = 'React' | 'Spring Boot' | 'PM試験' | 'その他';

// 学習記録1件分の形です。
export type StudyRecord = {
  id: string; // 記録を見分けるための番号。サーバーが作る
  date: string; // 勉強した日。'YYYY-MM-DD' の形（例：'2026-12-01'）
  category: Category; // 勉強した項目
  minutes: number; // 勉強した時間（分）。1〜600
  memo: string; // ひとことメモ
};

// 項目の一覧です。フォームの選択肢を作るときと、入力チェックで使います。
// 型（Category）は実行時には消えてしまうので、画面で使うための「値」として別に用意します。
export const CATEGORIES: Category[] = ['React', 'Spring Boot', 'PM試験', 'その他'];

// 追加・更新のときに、APIへ送る内容です。id はサーバーが決めるので含めません。
// Omit<型, 'id'> は「その型から id を除いた型」を作ります。
export type RecordInput = Omit<StudyRecord, 'id'>;
