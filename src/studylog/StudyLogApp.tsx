// 学習記録アプリのいちばん外側のコンポーネントです。
// main.tsx から表示されます。
import { useState } from 'react';
import RecordForm from './RecordForm.tsx';
import RecordList from './RecordList.tsx';
import { sampleRecords } from './sampleRecords.ts';
import type { StudyRecord } from './types.ts';

export default function StudyLogApp() {
  // 記録の一覧を state で持ちます。初期値は固定データです。
  // <StudyRecord[]> は「この state には StudyRecord の配列が入る」という型の指定です。
  const [records, setRecords] = useState<StudyRecord[]>(sampleRecords);

  // 記録を1件追加します。RecordForm から呼ばれます。
  function handleAdd(newRecord: StudyRecord) {
    // push で元の配列を書き換えず、「今までの記録 + 新しい記録」の新しい配列を作って set します。
    setRecords([...records, newRecord]);
  }

  return (
    <main>
      <h1>学習記録</h1>
      <RecordForm onAdd={handleAdd} />
      <RecordList records={records} />
    </main>
  );
}
