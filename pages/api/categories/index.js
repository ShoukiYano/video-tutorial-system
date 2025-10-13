import { query } from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();
  const { rows } = await query('SELECT id, name FROM categories ORDER BY id');
  res.json(rows);
}
