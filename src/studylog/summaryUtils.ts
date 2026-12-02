// 合計を計算する処理をまとめたファイルです。画面の表示は Summary.tsx で行います。
import type { Category, StudyRecord } from './types.ts';

// Date を 'YYYY-MM-DD' の文字列に変換します。
// toISOString() は世界標準時で変換するため、日本では日付が1日ずれることがあるので使いません。
function toDateString(date: Date): string {
  const year = String(date.getFullYear());
  // getMonth() は 0 から始まる（1月が0）ので、1を足します。
  // padStart(2, '0') は、2桁になるように左を '0' で埋めます（例：'9' → '09'）。
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// 指定した日を含む週（月曜日〜日曜日）の、最初の日と最後の日を返します。
export function getWeekRange(today: Date): { start: string; end: string } {
  // getDay() は、日曜が0、月曜が1、…、土曜が6です。
  // 月曜から何日たったかに直します（月曜なら0、日曜なら6）。% は割り算の余りです。
  const daysFromMonday = (today.getDay() + 6) % 7;

  // 日が0以下や月末より大きくなっても、Date が前の月・次の月に直してくれます。
  const year = today.getFullYear();
  const month = today.getMonth();
  const mondayDate = today.getDate() - daysFromMonday;
  const monday = new Date(year, month, mondayDate);
  const sunday = new Date(year, month, mondayDate + 6);

  return { start: toDateString(monday), end: toDateString(sunday) };
}

// 記録の時間（分）を合計します。
export function sumMinutes(records: StudyRecord[]): number {
  // reduce は、配列を1つの値にまとめます。total が途中までの合計で、0 から始めます。
  return records.reduce((total, record) => total + record.minutes, 0);
}

// start から end までの記録だけを合計します（start と end の日も含みます）。
export function sumMinutesInRange(records: StudyRecord[], start: string, end: string): number {
  // 日付は 'YYYY-MM-DD' の形なので、文字列のまま比べても日付の順になります。
  return sumMinutes(records.filter((record) => record.date >= start && record.date <= end));
}

// 指定した項目の記録だけを合計します。
export function sumMinutesByCategory(records: StudyRecord[], category: Category): number {
  return sumMinutes(records.filter((record) => record.category === category));
}

// 分を「〇時間〇分」の文字列に変換します（例：90 → '1時間30分'）。
export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60); // Math.floor は小数点以下の切り捨て
  return `${hours}時間${minutes % 60}分`;
}
