// 学習記録を追加するための入力フォームです。
import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { CATEGORIES } from './types.ts';
import type { StudyRecord } from './types.ts';

type RecordFormProps = {
  // 入力チェックに通った記録を、親（StudyLogApp）に渡すための関数です。
  onAdd: (newRecord: StudyRecord) => void;
};

// 入力欄ごとのエラーメッセージの型です。
// ? は「なくてもよい」という意味です。エラーがない欄は undefined になります。
type FormErrors = {
  date?: string;
  category?: string;
  minutes?: string;
};

export default function RecordForm({ onAdd }: RecordFormProps) {
  // 入力欄の値です。入力欄から届く値は文字列なので、時間もいったん文字列で持ちます。
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');
  const [minutes, setMinutes] = useState('');
  const [memo, setMemo] = useState('');

  // 画面に表示するエラーメッセージです。{} はエラーなしを表します。
  const [errors, setErrors] = useState<FormErrors>({});

  // フォームが送信されたとき（追加ボタンを押す、または Enter キー）に呼ばれます。
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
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

    // 今回の結果で、前回のエラー表示を置き換えます。
    setErrors(newErrors);

    // エラーが1つでもあれば、追加せずに終わります。
    // selectedCategory の確認は、この先では undefined でないことを TypeScript に伝えるためです。
    if (Object.keys(newErrors).length > 0 || selectedCategory === undefined) {
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      date, // date: date の省略形
      category: selectedCategory,
      minutes: minutesNumber,
      memo,
    });

    // 追加できたので、フォームを空に戻します。
    setDate('');
    setCategory('');
    setMinutes('');
    setMemo('');
  }

  return (
    // noValidate は、ブラウザ標準の入力チェックを止める指定です（自分で書いたメッセージを出すため）。
    <form onSubmit={handleSubmit} noValidate>
      <div>
        {/* htmlFor と id を同じにすると、ラベルと入力欄が結びつきます */}
        <label htmlFor="record-date">日付</label>{' '}
        <input
          id="record-date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
        {/* && は、左側があるときだけ右側を表示する書き方です */}
        {errors.date && <p role="alert">{errors.date}</p>}
      </div>

      <div>
        <label htmlFor="record-category">項目</label>{' '}
        <select
          id="record-category"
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
        {errors.category && <p role="alert">{errors.category}</p>}
      </div>

      <div>
        <label htmlFor="record-minutes">時間（分）</label>{' '}
        <input
          id="record-minutes"
          type="number"
          min="1"
          max="600"
          value={minutes}
          onChange={(event) => setMinutes(event.target.value)}
        />
        {errors.minutes && <p role="alert">{errors.minutes}</p>}
      </div>

      <div>
        <label htmlFor="record-memo">メモ</label>{' '}
        <input
          id="record-memo"
          type="text"
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
        />
      </div>

      <button type="submit">追加</button>
    </form>
  );
}
