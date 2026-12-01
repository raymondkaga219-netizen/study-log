// 段階1で使う、固定の学習記録です。
// あとの段階で「追加」や「localStorageへの保存」ができるようになるまでの仮のデータです。

// 型だけを読み込むときは import type と書きます。
import type { StudyRecord } from './types.ts';

// 並べ替えが正しく動くか確かめるため、わざと日付の順番をばらばらにしています。
// id は crypto.randomUUID() で作ります（ブラウザが重ならない文字列を作ってくれる関数です）。
export const sampleRecords: StudyRecord[] = [
  {
    id: crypto.randomUUID(),
    date: '2026-11-29',
    category: 'React',
    minutes: 60,
    memo: '公式チュートリアルで state の持ち上げを練習',
  },
  {
    id: crypto.randomUUID(),
    date: '2026-12-01',
    category: 'Spring Boot',
    minutes: 90,
    memo: 'REST API の作り方を復習',
  },
  {
    id: crypto.randomUUID(),
    date: '2026-11-30',
    category: 'PM試験',
    minutes: 45,
    memo: '午前問題を20問',
  },
];
