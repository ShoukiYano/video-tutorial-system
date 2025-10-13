// components/NavBar.jsx
// 目的: 上部ナビ（ログアウト/ダッシュボード/管理）
import { useEffect, useState } from 'react';
import Link from 'next/link';


export default function NavBar() {
const [me, setMe] = useState(null);


useEffect(() => {
fetch('/api/auth/me').then(r => r.json()).then(setMe).catch(() => setMe(null));
}, []);


const logout = async () => {
await fetch('/api/auth/login', { method: 'DELETE' });
window.location.href = '/login';
};


return (
<nav className="navbar">
<div className="nav-left">
<Link href="/dashboard">📺 動画教材</Link>
</div>
<div className="nav-right">
{me?.role === 'admin' && <Link href="/admin/add-video">➕ 動画追加</Link>}
{me ? (
<button onClick={logout} className="btn">ログアウト</button>
) : (
<>
<Link href="/login">ログイン</Link>
<Link href="/register">登録</Link>
</>
)}
</div>
<style jsx>{`
.navbar {display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #eee;}
.nav-left a, .nav-right a {margin-right:12px}
.btn {padding:6px 10px;border:1px solid #ddd;border-radius:6px;}
`}</style>
</nav>
);
}
