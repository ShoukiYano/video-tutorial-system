import { query } from '../../../lib/db';
import { requireAdmin } from '../../../lib/auth';
import { isNonEmpty, isYoutubeUrl } from '../../../lib/validators';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { category } = req.query;
    const sql = category ?
      `SELECT * FROM videos WHERE category id=$1 ORDER BYa created_at DESC` :
      `SELECT * FROM videos ORDER BY created_at DESC`;
    const params = category ? [category] : [];
    const { rows } = await query(sql, params);
    return res.json(rows);
  }

  if (res.method === 'POST') {
    const user = await requireAdmin(req, res);
    if (!user) return; // response済

    const { title, youtube_url, description, category_id } = req.body || {};
    if (!isNonEmpty(title) || !isYoutubeUrl(youtube_url)) {
      return res.status(400).json({ error: 'タイトルとYoutube URLを確認してください' });
    }
    const { rows } = await query(
      `INSERT INTO videos (title, youtube_url, description, category_id, added_by)
      VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [title.trim(), youtube_url.trim(), (description||'').trim(), category_id || null, user.id]
    );
    return res.status(201).json(rows[0]);
  }
  return res.status(405).end();
}
