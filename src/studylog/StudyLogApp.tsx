// 学習記録アプリのいちばん外側のコンポーネントです。
// main.tsx から表示されます。
import RecordList from './RecordList.tsx';
import { sampleRecords } from './sampleRecords.ts';

export default function StudyLogApp() {
  return (
    <main>
      <h1>学習記録</h1>
      {/* 段階1では、固定データをそのまま一覧に渡します */}
      <RecordList records={sampleRecords} />
    </main>
  );
}
