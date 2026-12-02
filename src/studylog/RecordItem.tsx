// 学習記録1件を表示するコンポーネントです。
import type { StudyRecord } from './types.ts';

// このコンポーネントが受け取る props（親から渡される値）の型です。
type RecordItemProps = {
  record: StudyRecord;
};

// { record } と書くと、props の中から record だけを取り出して使えます（分割代入）。
export default function RecordItem({ record }: RecordItemProps) {
  return (
    <li>
      {/* { } の中には JavaScript の式を書けます。ここでは record の各値を表示しています */}
      {record.date}　{record.category}　{record.minutes}分　{record.memo}
    </li>
  );
}
