// lib/auth.js
// 目的: JWTの発行/検証、Cookie設定、認可ガードを提供（全部 named export）

import jwt from 'jsonwebtoken';
import cookie from 'cookie';
import { query } from './db.js'; // Next.js 14 以降は拡張子付きでもOK。拡張子無しでも可。

const TOKEN_NAME = 'app_token';

// === JWTを発行（payloadには最低限 id, role を入れる） ===
export function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// === 認証用Cookieを設定（HttpOnly） ===
export function setAuthCookie(res, token) {
  res.setHeader(
    'Set-Cookie',
    cookie.serialize(TOKEN_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      // 7日（秒）
      maxAge: 7 * 24 * 60 * 60,
    })
  );
}

// === 認証Cookieを削除 ===
export function clearAuthCookie(res) {
  res.setHeader(
    'Set-Cookie',
    cookie.serialize(TOKEN_NAME, '', {
      httpOnly: true,
      path: '/',
      maxAge: 0,
    })
  );
}

// === リクエストからユーザーを取り出す（CookieのJWTを検証→DB存在確認） ===
export async function getUserFromReq(req) {
  try {
    const parsed = cookie.parse(req.headers.cookie || '');
    const token = parsed[TOKEN_NAME];
    if (!token) return null;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { rows } = await query(
      'SELECT id, username, email, role FROM users WHERE id=$1',
      [decoded.id]
    );
    return rows[0] || null;
  } catch {
    return null;
  }
}

// === 認証必須ガード（API用） ===
export async function requireAuth(req, res) {
  const user = await getUserFromReq(req);
  if (!user) {
    res.status(401).json({ error: 'Unauthorized' });
    return null;
  }
  return user;
}

// === 管理者必須ガード（API用） ===
export async function requireAdmin(req, res) {
  const user = await requireAuth(req, res);
  if (!user) return null;
  if (user.role !== 'admin') {
    res.status(403).json({ error: 'Forbidden' });
    return null;
  }
  return user;
}

