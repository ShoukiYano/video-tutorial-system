import { query } from '../../../lib/db';
import { requireAdmin } from '../../../lib/auth';


export default async function handler(req, res) {
  const user = await requireAdmin(req, res);
  if (!user) return;


  const { id } = req.query;

  if (req.method === 'PATCH') {
    const { title, youtube_url, description, category_id } = req.body || {};
    const { rows } = await query(
    `UPDATE videos SET
    title=COALESCE($1,title), youtube_url=COALESCE($2,youtube_url),
    description=COALESCE($3,description), category_id=COALESCE($4,category_id),
      updated_at=NOW() WHERE id=$5 RETURNING *`,
      [title, youtube_url, description, category_id, id]
    );
    return res.json(rows[0]);
  }

  if (req.method === 'DELETE') {
    await query('DELETE FROM videos WHERE id=$1', [id]);
    return res.json({ ok: true });
  }

  res.status(405).end();
}
