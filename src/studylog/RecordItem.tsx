// 学習記録1件を表示するコンポーネントです。編集中は、表示の代わりに入力フォームを出します。
import { useState } from 'react';
import RecordForm from './RecordForm.tsx';
import type { StudyRecord } from './types.ts';

// このコンポーネントが受け取る props（親から渡される値）の型です。
type RecordItemProps = {
  record: StudyRecord;
  // 削除したい記録の id を、親に伝えるための関数です。
  onDelete: (id: string) => void;
  // 編集後の記録を、親に伝えるための関数です。
  onUpdate: (updatedRecord: StudyRecord) => void;
};

// { record, onDelete, onUpdate } と書くと、props の中から必要なものだけを取り出して使えます（分割代入）。
export default function RecordItem({ record, onDelete, onUpdate }: RecordItemProps) {
  // この行が編集中かどうかです。ほかの部品は使わないので、RecordItem の中に置きます。
  const [isEditing, setIsEditing] = useState(false);

  // 削除ボタンが押されたときに呼ばれます。
  function handleDeleteClick() {
    // 確認の画面を出します。「OK」なら true、「キャンセル」なら false が返ります。
    const isConfirmed = window.confirm(`${record.date} ${record.category} の記録を削除しますか？`);
    if (isConfirmed) {
      onDelete(record.id);
    }
  }

  // 編集フォームの保存ボタンが押され、入力チェックに通ったときに呼ばれます。
  function handleUpdate(updatedRecord: StudyRecord) {
    onUpdate(updatedRecord);
    setIsEditing(false);
  }

  // 編集中は、フォームを表示してここで終わります。
  if (isEditing) {
    return (
      <li className="card">
        <RecordForm
          initialRecord={record}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className="card record-item">
      {/* { } の中には JavaScript の式を書けます。ここでは record の各値を表示しています */}
      <div className="record-body">
        <div className="record-info">
          <span>{record.date}</span>
          <span className="category">{record.category}</span>
          <span>{record.minutes}分</span>
        </div>
        <div className="record-memo">{record.memo}</div>
      </div>
      <div className="record-buttons">
        <button type="button" onClick={() => setIsEditing(true)}>
          編集
        </button>
        <button type="button" onClick={handleDeleteClick}>
          削除
        </button>
      </div>
    </li>
  );
}
