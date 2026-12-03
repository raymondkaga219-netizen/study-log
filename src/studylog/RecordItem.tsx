// 学習記録1件を表示するコンポーネントです。編集中は、表示の代わりに入力フォームを出します。
import { useState } from 'react';
import RecordForm from './RecordForm.tsx';
import { toMessage } from './recordApi.ts';
import type { RecordInput, StudyRecord } from './types.ts';

// このコンポーネントが受け取る props（親から渡される値）の型です。
type RecordItemProps = {
  record: StudyRecord;
  // 削除したい記録の id を、親に伝えるための関数です。
  onDelete: (id: string) => Promise<void>;
  // 編集後の内容を、親に伝えるための関数です。
  onUpdate: (id: string, input: RecordInput) => Promise<void>;
};

// { record, onDelete, onUpdate } と書くと、props の中から必要なものだけを取り出して使えます（分割代入）。
export default function RecordItem({ record, onDelete, onUpdate }: RecordItemProps) {
  // この行が編集中かどうかです。ほかの部品は使わないので、RecordItem の中に置きます。
  const [isEditing, setIsEditing] = useState(false);

  // 削除の通信中かどうかと、削除に失敗したときのメッセージです。
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // 削除ボタンが押されたときに呼ばれます。
  async function handleDeleteClick() {
    // 確認の画面を出します。「OK」なら true、「キャンセル」なら false が返ります。
    const isConfirmed = window.confirm(`${record.date} ${record.category} の記録を削除しますか？`);
    if (!isConfirmed) {
      return;
    }

    setIsDeleting(true);
    setDeleteError(null);
    try {
      // 成功すると、親の一覧から消えるので、この部品も画面から消えます。
      await onDelete(record.id);
    } catch (error) {
      setDeleteError(toMessage(error));
      setIsDeleting(false);
    }
  }

  // 編集フォームの保存ボタンが押され、入力チェックに通ったときに呼ばれます。
  // 失敗したときは、エラーが RecordForm に伝わり、フォームは開いたままになります。
  async function handleUpdate(input: RecordInput) {
    await onUpdate(record.id, input);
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
        {deleteError !== null && (
          <p role="alert" className="error">
            削除できませんでした。{deleteError}
          </p>
        )}
      </div>
      <div className="record-buttons">
        <button type="button" onClick={() => setIsEditing(true)} disabled={isDeleting}>
          編集
        </button>
        <button type="button" onClick={handleDeleteClick} disabled={isDeleting}>
          削除
        </button>
      </div>
    </li>
  );
}
