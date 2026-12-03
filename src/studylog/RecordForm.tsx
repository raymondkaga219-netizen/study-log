// 学習記録の入力フォームです。追加と編集の両方で使います。
import { useId, useState } from 'react';
import type { SubmitEvent } from 'react';
import { toMessage } from './recordApi.ts';
import { CATEGORIES } from './types.ts';
import type { RecordInput, StudyRecord } from './types.ts';

type RecordFormProps = {
  // 編集するときだけ、元の記録を受け取ります。? が付いているので、追加のときは渡しません。
  initialRecord?: StudyRecord;
  // 入力チェックに通った内容を、親に渡すための関数です。
  // Promise は「あとで終わる処理」を表します。APIの結果を await で待つために使います。
  onSubmit: (input: RecordInput) => Promise<void>;
  // 編集をやめるときの関数です。追加のときは渡しません。
  onCancel?: () => void;
};

// 入力欄ごとのエラーメッセージの型です。
// ? は「なくてもよい」という意味です。エラーがない欄は undefined になります。
type FormErrors = {
  date?: string;
  category?: string;
  minutes?: string;
  memo?: string;
};

export default function RecordForm({ initialRecord, onSubmit, onCancel }: RecordFormProps) {
  // 画面の中で重ならない id を作ります。
  // 追加と編集のフォームが同時に表示されても、ラベルと入力欄の結びつきが混ざらないようにするためです。
  const formId = useId();

  // 入力欄の値です。編集のときは元の記録の値、追加のときは空から始めます。
  // ?. は「initialRecord がなければ undefined にする」、?? は「undefined なら右側を使う」という書き方です。
  // 入力欄から届く値は文字列なので、時間もいったん文字列で持ちます。
  const [date, setDate] = useState(initialRecord?.date ?? '');
  const [category, setCategory] = useState<string>(initialRecord?.category ?? '');
  const [minutes, setMinutes] = useState(initialRecord?.minutes.toString() ?? '');
  const [memo, setMemo] = useState(initialRecord?.memo ?? '');

  // 画面に表示するエラーメッセージです。{} はエラーなしを表します。
  const [errors, setErrors] = useState<FormErrors>({});

  // 送信中かどうかです。二重に送信されないように、送信中は入力欄とボタンを使えなくします。
  const [isSubmitting, setIsSubmitting] = useState(false);

  // APIが失敗したときのメッセージです。null はエラーなしを表します。
  const [submitError, setSubmitError] = useState<string | null>(null);

  // フォームが送信されたとき（追加・保存ボタンを押す、または Enter キー）に呼ばれます。
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // ブラウザが標準で行う送信（ページの再読み込み）を止めます。
    event.preventDefault();

    // 入力チェック：見つかったエラーを newErrors に集めます。
    const newErrors: FormErrors = {};

    if (date === '') {
      newErrors.date = '日付を入力してください。';
    }

    // 選ばれた文字列と同じものを一覧から探します。見つからなければ undefined です。
    // category は string 型ですが、find の結果は Category 型なので、そのまま記録に使えます。
    const selectedCategory = CATEGORIES.find((item) => item === category);
    if (selectedCategory === undefined) {
      newErrors.category = '項目を選んでください。';
    }

    // Number('') は 0 になるので、空かどうかは文字列のまま先に調べます。
    const minutesNumber = Number(minutes);
    if (minutes === '') {
      newErrors.minutes = '時間を入力してください。';
    } else if (!Number.isInteger(minutesNumber) || minutesNumber < 1 || minutesNumber > 600) {
      newErrors.minutes = '時間は1〜600の整数で入力してください。';
    }

    if (memo.length > 1000) {
      newErrors.memo = 'メモは1000文字以内で入力してください。';
    }

    // 今回の結果で、前回のエラー表示を置き換えます。
    setErrors(newErrors);

    // エラーが1つでもあれば、親に渡さずに終わります。
    // selectedCategory の確認は、この先では undefined でないことを TypeScript に伝えるためです。
    if (Object.keys(newErrors).length > 0 || selectedCategory === undefined) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      // 親がAPIを呼び終わるまで待ちます。
      await onSubmit({
        date, // date: date の省略形
        category: selectedCategory,
        minutes: minutesNumber,
        memo,
      });

      // 追加のときは、次の入力のためにフォームを空に戻します。
      // 編集のときは、フォームそのものが消えるので何もしません。
      if (initialRecord === undefined) {
        setDate('');
        setCategory('');
        setMinutes('');
        setMemo('');
      }
    } catch (error) {
      // 失敗したときは、入力した値を残したまま、メッセージを出します。
      setSubmitError(toMessage(error));
    } finally {
      // 成功しても失敗しても、最後に必ず実行されます。
      setIsSubmitting(false);
    }
  }

  return (
    // noValidate は、ブラウザ標準の入力チェックを止める指定です（自分で書いたメッセージを出すため）。
    <form className="record-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        {/* htmlFor と id を同じにすると、ラベルと入力欄が結びつきます */}
        <label htmlFor={`${formId}-date`}>日付</label>
        <input
          id={`${formId}-date`}
          disabled={isSubmitting}
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
        {/* && は、左側があるときだけ右側を表示する書き方です */}
        {errors.date && <p role="alert" className="error">{errors.date}</p>}
      </div>

      <div className="field">
        <label htmlFor={`${formId}-category`}>項目</label>
        <select
          id={`${formId}-category`}
          disabled={isSubmitting}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">選択してください</option>
          {/* 項目名は重ならないので、key にそのまま使えます */}
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.category && <p role="alert" className="error">{errors.category}</p>}
      </div>

      <div className="field">
        <label htmlFor={`${formId}-minutes`}>時間（分）</label>
        <input
          id={`${formId}-minutes`}
          disabled={isSubmitting}
          type="number"
          min="1"
          max="600"
          value={minutes}
          onChange={(event) => setMinutes(event.target.value)}
        />
        {errors.minutes && <p role="alert" className="error">{errors.minutes}</p>}
      </div>

      <div className="field field-wide">
        <label htmlFor={`${formId}-memo`}>メモ</label>
        <input
          id={`${formId}-memo`}
          disabled={isSubmitting}
          type="text"
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
        />
        {errors.memo && <p role="alert" className="error">{errors.memo}</p>}
      </div>

      <div className="form-buttons">
        {/* 条件 ? A : B は、条件が true なら A、false なら B を表示する書き方です */}
        <button type="submit" className="primary-button" disabled={isSubmitting}>
          {initialRecord === undefined ? '追加' : '保存'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={isSubmitting}>
            キャンセル
          </button>
        )}
      </div>
      {isSubmitting && <p role="status" className="form-message">送信中です…</p>}
      {submitError !== null && (
        <p role="alert" className="error form-message">
          {submitError}
        </p>
      )}
    </form>
  );
}
