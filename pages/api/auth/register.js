import bcrypt from 'bcrypt';
import { query } from '../../../lib/db';
import { isValidEmail, isNonEmpty } from '../../../lib/validators';
import { signToken, setAuthCookie } from '../../../lib/auth';

// ✅ API ルートは「default の関数」を必ず export する
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    // 405 を返す（GETで叩くと今後も失敗するので）
    res.setHeader('Allow', 'POST');
    return res.status(405).end('Method Not Allowed');
  }

  try {
    const { username, email, password } = req.body || {};
    if (!isNonEmpty(username) || !isValidEmail(email) || !isNonEmpty(password)) {
      return res.status(400).json({ error: '入力値を確認してください' });
    }

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
    const hash = await bcrypt.hash(password, saltRounds);

    const { rows } = await query(
      `INSERT INTO users (username, email, password_hash)
       VALUES ($1,$2,$3)
       RETURNING id, username, email, role`,
      [username.trim(), email.trim(), hash]
    );

    const user = rows[0];
    const token = signToken({ id: user.id, role: user.role });
    setAuthCookie(res, token);

    return res.status(201).json(user);
  } catch (e) {
    // 一意制約違反など
    return res.status(409).json({ error: 'ユーザー名またはメールが既に使用されています' });
  }
}
