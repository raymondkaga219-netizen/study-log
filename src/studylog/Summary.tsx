// 今週の合計と、項目ごとの合計を表示するコンポーネントです。
import { useState } from 'react';
import {
  formatMinutes,
  getWeekRange,
  sumMinutesByCategory,
  sumMinutesInRange,
} from './summaryUtils.ts';
import { CATEGORIES } from './types.ts';
import type { StudyRecord } from './types.ts';

type SummaryProps = {
  records: StudyRecord[];
};

export default function Summary({ records }: SummaryProps) {
  // 今日の日付です。表示のたびに結果が変わる new Date() は、レンダー中に直接呼ばないのがルールです。
  // useState に関数を渡して、最初に表示するときだけ作ります（日付が変わったら、再読み込みで更新されます）。
  const [today] = useState(() => new Date());

  // 合計は records から計算で出せるので、state にはしません。
  // records が変わると再レンダーされ、そのたびに計算し直されます。
  const { start, end } = getWeekRange(today);
  const weekMinutes = sumMinutesInRange(records, start, end);

  return (
    // HTML の class は、React では className と書きます。
    <section className="summary">
      <div className="card">
        <h2>今週の合計</h2>
        <p className="summary-total">{formatMinutes(weekMinutes)}</p>
        <p>
          {start} 〜 {end}
        </p>
      </div>

      <div className="card">
        <h2>項目ごとの合計（全期間）</h2>
        <ul className="summary-list">
          {CATEGORIES.map((category) => (
            <li key={category}>
              <span>{category}</span>
              <span>{formatMinutes(sumMinutesByCategory(records, category))}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
