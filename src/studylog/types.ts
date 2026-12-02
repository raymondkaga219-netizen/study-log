// 学習記録アプリで使う「型」をまとめたファイルです。
// 型は、データがどんな形をしているかを TypeScript に教えるためのものです。

// 勉強の項目。この4つの文字列のどれか1つだけを入れられます（ユニオン型）。
export type Category = 'React' | 'Spring Boot' | 'PM試験' | 'その他';

// 学習記録1件分の形です。
export type StudyRecord = {
  id: string; // 記録を見分けるための番号。crypto.randomUUID() で作る
  date: string; // 勉強した日。'YYYY-MM-DD' の形（例：'2026-12-01'）
  category: Category; // 勉強した項目
  minutes: number; // 勉強した時間（分）。1〜600
  memo: string; // ひとことメモ
};
