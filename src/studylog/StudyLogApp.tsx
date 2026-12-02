// 学習記録アプリのいちばん外側のコンポーネントです。
// main.tsx から表示されます。
import { useState } from 'react';
import RecordForm from './RecordForm.tsx';
import RecordList from './RecordList.tsx';
import Summary from './Summary.tsx';
import { loadRecords, saveRecords } from './recordStorage.ts';
import type { StudyRecord } from './types.ts';
import './StudyLogApp.css';

export default function StudyLogApp() {
  // 記録の一覧を state で持ちます。初期値は localStorage から読み込みます。
  // loadRecords() ではなく loadRecords と書くと、最初に表示するときだけ React が呼び出します。
  // <StudyRecord[]> は「この state には StudyRecord の配列が入る」という型の指定です。
  const [records, setRecords] = useState<StudyRecord[]>(loadRecords);

  // 保存に失敗したかどうかです。失敗したときにメッセージを表示します。
  const [isSaveFailed, setIsSaveFailed] = useState(false);

  // 一覧を新しい配列に入れ替えて、localStorage にも保存します。
  // 追加・削除・編集のどれでも呼び、保存のし忘れを防ぎます。
  function changeRecords(newRecords: StudyRecord[]) {
    setRecords(newRecords);
    // records はまだ前の値なので、newRecords のほうを保存します。
    const isSaved = saveRecords(newRecords);
    setIsSaveFailed(!isSaved);
  }

  // 記録を1件追加します。RecordForm から呼ばれます。
  function handleAdd(newRecord: StudyRecord) {
    // push で元の配列を書き換えず、「今までの記録 + 新しい記録」の新しい配列を作ります。
    changeRecords([...records, newRecord]);
  }

  // id が一致する記録を1件削除します。RecordItem の削除ボタンから呼ばれます。
  function handleDelete(id: string) {
    // filter は、条件が true のものだけを残した「新しい配列」を作ります。
    // 「削除する id と違うもの」を残すので、結果として1件消えます。
    changeRecords(records.filter((record) => record.id !== id));
  }

  // 編集した記録で、元の記録を置き換えます。
  function handleUpdate(updatedRecord: StudyRecord) {
    // map は、1件ずつ変換した「新しい配列」を作ります。
    // id が同じものだけ編集後の記録に入れ替え、ほかはそのまま残します。
    changeRecords(
      records.map((record) => (record.id === updatedRecord.id ? updatedRecord : record)),
    );
  }

  return (
    <main className="study-log">
      <h1>学習記録</h1>
      {isSaveFailed && (
        <p role="alert" className="error">記録を保存できませんでした。再読み込みすると、変更が消えることがあります。</p>
      )}
      <Summary records={records} />
      <div className="card">
        <RecordForm onSubmit={handleAdd} />
      </div>
      <RecordList records={records} onDelete={handleDelete} onUpdate={handleUpdate} />
    </main>
  );
}
