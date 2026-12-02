import { useState } from 'react';
import './QuickStart.css';

type SharedButtonProps = {
    count: number;
    onClick: () => void;
};

function SharedButton({ count, onClick }: SharedButtonProps) {
    return (
        <button className="my-button" onClick={onClick}>
            {count} 回押されました（共有）
        </button>
    );
}

function SharedCounter() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    return (
        <div className="about">
            <h2>コンポーネント間でのデータ共有</h2>
            <SharedButton count={count} onClick={handleClick} />
            <SharedButton count={count} onClick={handleClick} />
        </div>
    );
}

function EventPractice() {
    const [text, setText] = useState('');

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setText(e.target.value);
    }

    function handleSelect(name: string) {
        alert(name + ' が選ばれました');
    }

    return (
        <div className="about">
            <h2>イベントへの応答</h2>
            <input value={text} onChange={handleChange} placeholder="何か入力してください" />
            <p>入力中の文字：{text}</p>
            <p>文字数：{text.length}</p>
            {}
            <button className="my-button" onClick={() => setText('')}>クリア</button>
            
            <div>
                <button className="my-button" onClick={() => handleSelect('React')}>React</button>
                <button className="my-button" onClick={() => handleSelect('Spring Boot')}>Spring Boot</button>
            </div>
        </div>
    );
}

// 1件のデータの形（型）を決める
type Product = {
    id: number;
    title: string;
    isFruit: boolean;
};

// 表示するデータ（配列）
const products: Product[] = [
    { id: 1, title: 'キャベツ', isFruit: false },
    { id: 2, title: 'にんにく', isFruit: false },
    { id: 3, title: 'りんご', isFruit: true },
];

function ShoppingList() {
    const listItems = products.map((product) => (
        <li
            key={product.id}
            style={{ color: product.isFruit ? 'magenta' : 'darkgreen' }}
        >
            {product.title}
        </li>
    ));

    const fruits = products.filter((product) => product.isFruit);

    return (
        <div className="about">
            <h2>リストのレンダー</h2>
            <ul>{listItems}</ul>

            <h3>果物だけ（{fruits.length}件）</h3>
            <ul>
                {fruits.map((fruit) => (
                    <li key={fruit.id}>{fruit.title}</li>
                ))}
            </ul>
        </div>
    );
}

// 切り替えに使う値（あとで手で true / false を変えて試す）
const isLoggedIn = true;
const unreadCount = 3;

function LoginStatus() {
    let message;
    if (isLoggedIn) {
        message = <p>ログインしています。</p>;
    } else {
        message = <p>ログインしてください。</p>
    }

    return (
        <div className="about">
            <h2>条件付きレンダー</h2>
            {}
            {message}
            {}
            {isLoggedIn ? <button className="my-button">ログアウト</button> : <button className="my-button">ログイン</button>}
            {}
            {unreadCount > 0 && <p>未読のお知らせが {unreadCount} 件あります。</p>}
        </div>
    );
}

// 表示するデータ（オブジェクト）。TypeScriptが自動で型を推測してくれる
const user = {
    name: 'Hedy Lamarr',
    imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
    imageSize: 90,
};

// データを表示する部品
function Profile() {
    return (
        <div className="about">
            {}
            <h2>{user.name}</h2>

            <img
                className="avatar"
                src={user.imageUrl}
                alt={'Photo of ' + user.name}
                style={{
                    width: user.imageSize,
                    height: user.imageSize,
                }}
            />

            {}
            <p>画像のサイズ：{user.imageSize * 2}px（2倍にした値）</p>
        </div>
    );
}

// 部品（コンポーネント）を作る：大文字で始まる関数
function Mybutton() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    return (
        <button className="my-button" onClick={handleClick}>
            {count} 回押されました
        </button>
    );
}

// JSXの練習：複数の要素を返す部品
function AboutPage() {
    return (
        // 
        <div className="about">
            <h2>このページについて</h2>
            {}
            <p>こんにちは。<br />Reactを勉強中です。</p>
        </div>
    );
}

// 練習用の画面全体の部品
export default function QuickStart() {
    return (
        <div>
            <h1 className="title">はじめてのコンポーネント</h1>
            {}
            <Mybutton />
            <Mybutton />
            <AboutPage />
            <Profile />
            <LoginStatus />
            <ShoppingList />
            <EventPractice />
            <SharedCounter />
        </div>
    );
}