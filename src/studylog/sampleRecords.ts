// 一覧の初期値として使う、固定の学習記録です（実際の学習の記録）。
// あとの段階で「localStorageへの保存」ができるようになるまでの仮のデータです。

// 型だけを読み込むときは import type と書きます。
import type { StudyRecord } from './types.ts';

// id は crypto.randomUUID() で作ります（ブラウザが重ならない文字列を作ってくれる関数です）。
export const sampleRecords: StudyRecord[] = [
  {
    id: crypto.randomUUID(),
    date: '2026-11-28',
    category: 'React',
    minutes: 60,
    memo: '開発環境の構築（Node.js、Vite）',
  },
  {
    id: crypto.randomUUID(),
    date: '2026-11-30',
    category: 'React',
    minutes: 60,
    memo: '公式チュートリアル（コンポーネント〜リスト）',
  },
  {
    id: crypto.randomUUID(),
    date: '2026-12-01',
    category: 'React',
    minutes: 60,
    memo: '公式チュートリアル（イベント〜stateの持ち上げ）',
  },
];
