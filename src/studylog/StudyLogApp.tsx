// 学習記録アプリのいちばん外側のコンポーネントです。
// main.tsx から表示されます。
import { useEffect, useState } from 'react';
import RecordForm from './RecordForm.tsx';
import RecordList from './RecordList.tsx';
import Summary from './Summary.tsx';
import { createRecord, deleteRecord, fetchRecords, toMessage, updateRecord } from './recordApi.ts';
import type { RecordInput, StudyRecord } from './types.ts';
import './StudyLogApp.css';

export default function StudyLogApp() {
  // 記録の一覧です。APIから届くまでは空です。
  // <StudyRecord[]> は「この state には StudyRecord の配列が入る」という型の指定です。
  const [records, setRecords] = useState<StudyRecord[]>([]);

  // 読み込み中かどうかと、読み込みに失敗したときのメッセージです。
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // 読み込みを行った回数です。「再読み込み」を押すと増え、下の useEffect がもう一度動きます。
  const [loadCount, setLoadCount] = useState(0);

  // useEffect は、表示のあとに行う処理を書く仕組みです。
  // [loadCount] は「最初の表示のあとと、loadCount が変わったときだけ実行する」という指定です。
  useEffect(() => {
    // 画面が消えたあとや、次の読み込みが始まったあとに届いた結果を、使わないための目印です。
    let ignore = false;

    // useEffect に渡す関数は async にできないので、中で関数を作って呼びます。
    async function load() {
      try {
        const loadedRecords = await fetchRecords();
        if (!ignore) {
          setRecords(loadedRecords);
        }
      } catch (error) {
        if (!ignore) {
          setLoadError(toMessage(error));
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }
    void load(); // void は「結果を待たない」ことを、読む人に伝える書き方です

    // return した関数は、後片付けとして呼ばれます（画面から消えるとき、次の実行の前）。
    return () => {
      ignore = true;
    };
  }, [loadCount]);

  // 「再読み込み」ボタンが押されたときに呼ばれます。
  function handleReload() {
    setIsLoading(true);
    setLoadError(null);
    setLoadCount(loadCount + 1);
  }

  // 追加・更新・削除は、APIが成功してから画面の一覧を変えます。
  // 失敗するとエラーが投げられ、呼び出し元（RecordForm や RecordItem）がメッセージを出します。
  //
  // await で待っている間に、一覧がほかの操作で変わることがあります。
  // そこで set に関数を渡し、「その時点で最新の一覧」（current）から新しい配列を作ります。
  async function handleAdd(input: RecordInput) {
    const created = await createRecord(input);
    setRecords((current) => [...current, created]);
  }

  async function handleDelete(id: string) {
    await deleteRecord(id);
    setRecords((current) => current.filter((record) => record.id !== id));
  }

  async function handleUpdate(id: string, input: RecordInput) {
    const updated = await updateRecord(id, input);
    setRecords((current) => current.map((record) => (record.id === id ? updated : record)));
  }

  // 読み込み中と、読み込みに失敗したときは、フォームや一覧の代わりにメッセージを表示します。
  // （失敗したのに「まだ記録がありません」と出るのを防ぐためです）
  if (isLoading) {
    return (
      <main className="study-log">
        <h1>学習記録</h1>
        <p role="status">読み込み中です…</p>
      </main>
    );
  }

  if (loadError !== null) {
    return (
      <main className="study-log">
        <h1>学習記録</h1>
        <p role="alert" className="error">
          記録を読み込めませんでした。{loadError}
        </p>
        <button type="button" onClick={handleReload}>
          再読み込み
        </button>
      </main>
    );
  }

  return (
    <main className="study-log">
      <h1>学習記録</h1>
      <Summary records={records} />
      <div className="card">
        <RecordForm onSubmit={handleAdd} />
      </div>
      <RecordList records={records} onDelete={handleDelete} onUpdate={handleUpdate} />
    </main>
  );
}
