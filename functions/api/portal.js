// POST /api/portal  → رابط صفحة Paddle لإدارة/إلغاء الاشتراك وتغيير البطاقة والفواتير
import { json, getUser, paddleApiBase } from '../_lib.js';

export async function onRequestPost({ request, env }) {
  const u = await getUser(env, request);
  if (!u) return json({ error: 'login_required' }, 401);
  if (!u.paddle_customer) return json({ error: 'no_customer' }, 400);
  if (!env.PADDLE_API_KEY) return json({ error: 'not_configured' }, 500);

  const r = await fetch(`${paddleApiBase(env)}/customers/${encodeURIComponent(u.paddle_customer)}/portal-sessions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.PADDLE_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify(u.sub_id ? { subscription_ids: [u.sub_id] } : {}),
  });
  if (!r.ok) return json({ error: 'paddle_error' }, 502);
  const data = await r.json();
  const url = data?.data?.urls?.general?.overview;
  return url ? json({ url }) : json({ error: 'paddle_error' }, 502);
}
