import { useState } from 'react';
import styles from '../styles/Auth.module.css';
import Layout from '../components/Layout';

export default function login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [err, setErr] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setErr('');
        const res = await fetch('/api/auth/login',{
            method: 'POST',
            headers: {
                'Content-Type':'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        });
        if (res.ok) {
            window.location.href = '/dashboard';
        } else {
            const j = await res.json();
            setErr(j.error || 'エラー');
        }
    };

    return (
        <Layout>
            <div className={styles.box}>
                <h1>ログイン</h1>
                <form onSubmit={submit}>
                    <label>メール
                        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
                    </label>
                    <label>
                        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
                    </label>
                    {err && <p className={styles.err}>{err}</p>}
                    <button type="submit">ログイン</button>
                </form>
                <p>未登録？ <a href="/register">新規登録</a></p>
            </div>
        </Layout>
    );
}
