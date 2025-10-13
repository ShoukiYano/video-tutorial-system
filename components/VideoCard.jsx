import styles from '../styles/VideoCard.module.css';


export default function VideoCard({ video, onWatch }) {
// 表示名は title（編集名）。リンク先は youtube_url
return (
<div className={styles.card}>
<div className={styles.thumb}>
<a href={video.youtube_url} target="_blank" rel="noreferrer" onClick={onWatch}>
<img src={video.thumbnail_url || `https://img.youtube.com/vi/${extractId(video.youtube_url)}/hqdefault.jpg`} alt={video.title} />
</a>
</div>
<div className={styles.body}>
<a className={styles.title} href={video.youtube_url} target="_blank" rel="noreferrer" onClick={onWatch}>
{video.title}
</a>
{video.description && <p className={styles.desc}>{video.description}</p>}
</div>
</div>
);
}


function extractId(url) {
// ざっくり: v= または youtu.be/
const m1 = url.match(/[?&]v=([^&]+)/);
if (m1) return m1[1];
const m2 = url.match(/youtu\.be\/([^?]+)/);
return m2 ? m2[1] : '';
