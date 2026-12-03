// 学習記録のAPI（Spring Boot）と通信する処理をまとめたファイルです。
import { CATEGORIES } from './types.ts';
import type { RecordInput, StudyRecord } from './types.ts';

// APIの場所です。設定（VITE_API_URL）がなければ、自分のPCのAPIを使います。
const API_URL = `${import.meta.env.VITE_API_URL ?? 'http://localhost:8080'}/api/records`;

// 受け取った値が、StudyRecord の形をしているかを調べます（型ガード）。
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

// APIが返したエラーのJSONから、画面に出すメッセージを取り出します。
async function getErrorMessage(response: Response): Promise<string> {
  const defaultMessage = `サーバーでエラーが起きました（${response.status}）。`;
  try {
    const body: unknown = await response.json();
    if (
      typeof body !== 'object' ||
      body === null ||
      !('message' in body) ||
      typeof body.message !== 'string'
    ) {
      return defaultMessage;
    }
    // 入力エラーのときは、errors に「項目名 → メッセージ」が入っています。
    if ('errors' in body && typeof body.errors === 'object' && body.errors !== null) {
      return [body.message, ...Object.values(body.errors)].join(' ');
    }
    return body.message;
  } catch {
    // JSONではないときは、決まったメッセージを使います。
    return defaultMessage;
  }
}

// APIにリクエストを送ります。失敗したときは、画面に出せるメッセージのエラーを投げます。
// async を付けた関数の中では、await で「結果が届くまで待つ」ことができます。
async function sendRequest(url: string, options?: RequestInit): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(url, options);
  } catch {
    // サーバーが止まっているときなどに、ここに来ます。
    throw new Error('サーバーに接続できませんでした。');
  }
  // fetch は、400 や 404 でもエラーを投げません。ok（200番台かどうか）を自分で調べます。
  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }
  return response;
}

// JSONで内容を送るときの設定を作ります。
function jsonOptions(method: 'POST' | 'PUT', input: RecordInput): RequestInit {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  };
}

// 返ってきたJSONを読み取ります。読み取れないときは undefined を返します（形の確認は、このあとで行います）。
async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return undefined;
  }
}

async function readRecord(response: Response): Promise<StudyRecord> {
  const data = await readJson(response);
  if (!isStudyRecord(data)) {
    throw new Error('サーバーから届いたデータの形が正しくありません。');
  }
  return data;
}

// 一覧を取得します。
export async function fetchRecords(): Promise<StudyRecord[]> {
  const data = await readJson(await sendRequest(API_URL));
  if (!Array.isArray(data) || !data.every(isStudyRecord)) {
    throw new Error('サーバーから届いたデータの形が正しくありません。');
  }
  return data;
}

// 追加します。サーバーが id を付けた記録を返します。
export async function createRecord(input: RecordInput): Promise<StudyRecord> {
  return readRecord(await sendRequest(API_URL, jsonOptions('POST', input)));
}

// 更新します。
export async function updateRecord(id: string, input: RecordInput): Promise<StudyRecord> {
  return readRecord(await sendRequest(`${API_URL}/${id}`, jsonOptions('PUT', input)));
}

// 削除します。返ってくる内容はありません。
export async function deleteRecord(id: string): Promise<void> {
  await sendRequest(`${API_URL}/${id}`, { method: 'DELETE' });
}

// catch で受け取った値から、画面に出すメッセージを取り出します。
export function toMessage(error: unknown): string {
  return error instanceof Error ? error.message : '予期しないエラーが起きました。';
}
