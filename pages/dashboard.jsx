import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Protected from '../components/Protected';
import CategoryFilter from '../components/CategoryFilter';
import VideoCard from '../components/VideoCard';

export default function Dashboard() {
    const [me, setMe] = useState(null);
    const [categories, setCategories] = useState([]);
    const [videos, setVideos] = useState([]);
    const [cat, setCat] = useState('');

    useEffect(() => {
        fetch('/api/auth/me').then(r => r.json()).then(setMe);
        fetch('/api/categories').then(r => r.json()).then(setCategories);
    },[]);

    useEffect(() => {
        const url = cat ? `/api/videos?category=${cat}` : '/api/videos';
        fetch(url).then(r => r.json()).then(setVideos);
    }, [cat]);

    const markWatch = async (videoId) => {
        await fetch('/api/watch', {
            method: 'POST',
            headers:{'Content-Type': 'application/json'},
            body: JSON.stringify({ videoId })
        });
    };

    return (
        <Protected>
            <Layout>
                <h1>学習動画一覧</h1>
                <CategoryFilter categories={categories} value={cat} onChange={setCat} />
                <div className="grid">
                    {videos.map(v => (
                        <VideoCard key={v.id} video={v} onWatch={() => markWatch(v.id)} />
                    ))}
                </div>
                <style jsx>{`
                    .grid{
                        display:grid;
                        grid-template-columns: repeat(
                        auto-fill,minmax(260px,1fr)
                        );
                        gap: 16px;
                        }
                    `}
                </style>
            </Layout>
        </Protected>
    );
}
