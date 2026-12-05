// POST /api/auth/verify  { email, code }  → بيفتح جلسة (كوكي) وبيرجع حالة الاشتراك
import { json, readJson, validEmail, sha256, randHex, now, sessionCookie, planOf, SESSION_DAYS } from '../../_lib.js';

const MAX_TRIES = 5;

export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  const email = String(body?.email || '').trim().toLowerCase();
  const code = String(body?.code || '').replace(/\D/g, '');
  if (!validEmail(email) || code.length !== 6) return json({ error: 'bad_request' }, 400);

  const row = await env.DB.prepare('SELECT * FROM codes WHERE email = ?').bind(email).first();
  if (!row || row.expires < now()) return json({ error: 'expired' }, 400);
  if (row.tries >= MAX_TRIES) return json({ error: 'too_many' }, 429);

  if ((await sha256(email + ':' + code)) !== row.code_hash) {
    await env.DB.prepare('UPDATE codes SET tries = tries + 1 WHERE email = ?').bind(email).run();
    return json({ error: 'wrong_code' }, 400);
  }
  await env.DB.prepare('DELETE FROM codes WHERE email = ?').bind(email).run();

  let user = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
  if (!user) {
    const id = crypto.randomUUID();
    await env.DB.prepare('INSERT INTO users (id, email, created_at) VALUES (?, ?, ?)').bind(id, email, now()).run();
    user = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(id).first();
  }

  const token = randHex(32);
  const maxAge = SESSION_DAYS * 86400;
  await env.DB.batch([
    env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires) VALUES (?, ?, ?)')
      .bind(await sha256(token), user.id, now() + maxAge * 1000),
    env.DB.prepare('DELETE FROM sessions WHERE expires < ?').bind(now()),
  ]);

  return json({ ok: true, loggedIn: true, email: user.email, uid: user.id, ...planOf(user) }, 200,
    { 'set-cookie': sessionCookie(token, maxAge) });
}
