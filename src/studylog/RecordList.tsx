// 学習記録の一覧を表示するコンポーネントです。
import type { RecordInput, StudyRecord } from './types.ts';
import RecordItem from './RecordItem.tsx';

type RecordListProps = {
  records: StudyRecord[];
  // 親から受け取り、そのまま RecordItem に渡します。
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, input: RecordInput) => Promise<void>;
};

export default function RecordList({ records, onDelete, onUpdate }: RecordListProps) {
  // 日付の新しい順に並べ替えます。
  // sort() は元の配列を書き換えてしまうので、[...records] でコピーを作ってから並べ替えます。
  // 日付は 'YYYY-MM-DD' の形なので、文字列のまま比べても日付の順になります。
  // b と a を比べると「大きい（新しい）ものが先」になります。
  const sortedRecords = [...records].sort((a, b) => b.date.localeCompare(a.date));

  // 記録が1件もないときは、そのことを表示します。
  if (sortedRecords.length === 0) {
    return <p className="record-list">まだ記録がありません。</p>;
  }

  return (
    <ul className="record-list">
      {/* map() で、記録1件ごとに RecordItem を1つ作ります。
          key は React がどの行かを見分けるための目印で、id を使います */}
      {sortedRecords.map((record) => (
        <RecordItem key={record.id} record={record} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </ul>
  );
}
