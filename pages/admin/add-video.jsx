import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import Protected from '../../components/Protected';

export default function AddVideo() {
    const [me, setMe] = useState(null);
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({
        title:'',
        youtube_url:'',
        description:'',
        category_id:''
    });
    const [msg, setMsg] = useState('');

    useEffect(() => {
        fetch('/api/auth/me').then(r => r.json()).then((u)=>{
            setMe(u);
            if (u?.role !== 'admin') window.location.href = '/dashboard';
        });
        fetch('/api/categories').then(r => r.json()).then(setCategories);
    }, []);

    const submit = async (e) => {
        e.preventDefault();
        setMsg('');
        const res = await fetch('/api/videos',{
            method: 'POST',
            headers: {
                'Content-Type':'application/json'
            },
            body: JSON.stringify(form)
        });
        const j = await res.json();
        if (res.ok) {
            setMsg('追加しました');
            setForm({
                title:'',
                youtube_url:'',
                description:'',
                category_id:''
            });
        } else {
            setMsg(j.error || 'エラー');
        }
    };

    return (
    <Protected>
        <Layout>
            <h1>管理者: 動画追加</h1>
                <form onSubmit={submit} className="form">
                    <label>表示名（タイトル）
                        <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
                    </label>
                        <label>YouTube URL
                            <input value={form.youtube_url} onChange={e=>setForm({...form,youtube_url:e.target.value})} required />
                        </label>
                        <label>説明（任意）
                            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
                        </label>
                        <label>カテゴリ
                            <select value={form.category_id} onChange={e=>setForm({...form,category_id:e.target.value})}>
                                <option value="">未選択</option>
{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </label>
                    <button type="submit">追加</button>
                    <p>{msg}</p>
                </form>
                <style jsx>{`
                .form { display:grid; gap:12px; max-width:520px }
                input, textarea, select { width:100%; padding:8px; border:1px solid #ddd; border-radius:6px }
              `}</style>
        </Layout>
    </Protected>
    );
}
