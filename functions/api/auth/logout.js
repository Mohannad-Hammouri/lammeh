// POST /api/auth/logout
import { json, getCookie, sha256, sessionCookie, SESSION_COOKIE } from '../../_lib.js';

export async function onRequestPost({ request, env }) {
  const token = getCookie(request, SESSION_COOKIE);
  if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run();
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
}
