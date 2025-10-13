import { query } from '../../../lib/db';
import { requireAuth } from '../../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const user = await requireAuth(req, res);
  if (!user) return;

  const { videoId } = req.body || {};
  await query(
  `INSERT INTO watch_history (user_id, video_id, completed)
  VALUES ($1, $2, false)`,
    [user_id, videoId]
  );
  res.json({ ok: true });
}
