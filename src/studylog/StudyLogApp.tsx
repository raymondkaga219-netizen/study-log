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

  // id が一致する記録を1件削除します。RecordItem の削除ボタンから呼ばれます。
  function handleDelete(id: string) {
    // filter は、条件が true のものだけを残した「新しい配列」を作ります。
    // 「削除する id と違うもの」を残すので、結果として1件消えます。
    setRecords(records.filter((record) => record.id !== id));
  }

  // 編集した記録で、元の記録を置き換えます。
  function handleUpdate(updatedRecord: StudyRecord) {
    // map は、1件ずつ変換した「新しい配列」を作ります。
    // id が同じものだけ編集後の記録に入れ替え、ほかはそのまま残します。
    setRecords(
      records.map((record) => (record.id === updatedRecord.id ? updatedRecord : record)),
    );
  }

  return (
    <main>
      <h1>学習記録</h1>
      <RecordForm onSubmit={handleAdd} />
      <RecordList records={records} onDelete={handleDelete} onUpdate={handleUpdate} />
    </main>
  );
}
