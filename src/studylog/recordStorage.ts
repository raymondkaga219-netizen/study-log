// 学習記録を、ブラウザの localStorage に保存・読み込みする処理をまとめたファイルです。
// localStorage は、ブラウザの中に「名前（キー）と文字列」の組を保存できる場所です。
import { sampleRecords } from './sampleRecords.ts';
import { CATEGORIES } from './types.ts';
import type { StudyRecord } from './types.ts';

// 保存するときの名前（キー）です。
const STORAGE_KEY = 'study-log-records';
// 保存データが壊れていたときに、元の文字列を残しておくための名前です。
const BACKUP_KEY = 'study-log-records-backup';

// 受け取った値が、StudyRecord の形をしているかを調べます。
// unknown は「何が入っているか分からない」型で、調べてからでないと使えません（any より安全）。
// value is StudyRecord と書くと、true を返したとき、TypeScript が value を StudyRecord として扱います（型ガード）。
function isStudyRecord(value: unknown): value is StudyRecord {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'date' in value &&
    typeof value.date === 'string' &&
    'category' in value &&
    CATEGORIES.some((item) => item === value.category) &&
    'minutes' in value &&
    typeof value.minutes === 'number' &&
    'memo' in value &&
    typeof value.memo === 'string'
  );
}

// 保存された文字列を、記録の配列に戻します。戻せないときは null を返します。
function parseRecords(text: string): StudyRecord[] | null {
  try {
    const data: unknown = JSON.parse(text);
    // 配列で、中身がすべて StudyRecord の形なら使えます。
    if (Array.isArray(data) && data.every(isStudyRecord)) {
      return data;
    }
    return null;
  } catch {
    // JSON として読めない文字列のときは、ここに来ます。
    return null;
  }
}

// 記録を読み込みます。読み込めないときは固定データを返すので、画面は壊れません。
export function loadRecords(): StudyRecord[] {
  try {
    const text = localStorage.getItem(STORAGE_KEY);

    // null は「まだ一度も保存していない」ことを表します。
    if (text === null) {
      return sampleRecords;
    }

    const records = parseRecords(text);
    if (records === null) {
      // このあとの保存で上書きされて消えないように、元の文字列を別の名前で残します。
      localStorage.setItem(BACKUP_KEY, text);
      return sampleRecords;
    }
    return records;
  } catch (error) {
    // ブラウザの設定で localStorage を使えないときなどに、ここに来ます。
    console.error('記録の読み込みに失敗しました。', error);
    return sampleRecords;
  }
}

// 記録を保存します。成功したら true、失敗したら false を返します。
export function saveRecords(records: StudyRecord[]): boolean {
  try {
    // localStorage には文字列しか保存できないので、JSON の文字列に変換します。
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return true;
  } catch (error) {
    // 容量がいっぱいのときなどに、ここに来ます。
    console.error('記録の保存に失敗しました。', error);
    return false;
  }
}
