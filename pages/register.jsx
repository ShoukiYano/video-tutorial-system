import { useState } from 'react';
import styles from '../styles/Auth.module.css';
import Layout from '../components/Layout';

export default function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [err, setErr] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setErr('');
        const res = await fetch('/api/auth/register', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ username, email, password }) });

        if (res.ok) { window.location.href = '/dashboard'; } else { const j = await res.json(); setErr(j.error || 'エラー'); }
    };

    return (
    <Layout>
        <div className={styles.box}>
            <h1>新規登録</h1>
                <form onSubmit={submit}>
                    <label>ユーザー名
                        <input value={username} onChange={e=>setUsername(e.target.value)} required />
                    </label>
                        <label>メール
                            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
                        </label>
                            <label>パスワード
                                <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
                            </label>
                    {err && <p className={styles.err}>{err}</p>}
                    <button type="submit">登録</button>
                </form>
            <p>すでにアカウント？ <a href="/login">ログイン</a></p>
        </div>
        </Layout>
    );
}
