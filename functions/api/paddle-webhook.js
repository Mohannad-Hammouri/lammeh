// POST /api/paddle-webhook  → Paddle بيبلّغنا لما حدا يدفع أو يتجدد أو يلغي
import { json, now, hmacHex, timingSafeEqual, PASS_MS, GRACE_MS } from '../_lib.js';

async function verifySignature(env, raw, header) {
  if (!header || !env.PADDLE_WEBHOOK_SECRET) return false;
  let ts = null; const h1s = [];
  for (const part of header.split(';')) {
    const [k, v] = part.split('=');
    if (k === 'ts') ts = v;
    if (k === 'h1' && v) h1s.push(v);
  }
  if (!ts || !h1s.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false; // أقدم من 5 دقايق = مرفوض
  const expected = await hmacHex(env.PADDLE_WEBHOOK_SECRET, `${ts}:${raw}`);
  return h1s.some(h => timingSafeEqual(h, expected));
}

const ACTIVE = ['active', 'trialing', 'past_due'];

export async function onRequestPost({ request, env }) {
  const raw = await request.text();
  if (!(await verifySignature(env, raw, request.headers.get('paddle-signature')))) {
    return json({ error: 'bad_signature' }, 401);
  }

  let ev; try { ev = JSON.parse(raw); } catch { return json({ error: 'bad_json' }, 400); }
  const type = ev.event_type || '';
  const d = ev.data || {};

  if (ev.event_id) {
    const seen = await env.DB.prepare('SELECT 1 FROM events WHERE id = ?').bind(ev.event_id).first();
    if (seen) return json({ ok: true, duplicate: true });
  }

  // نلاقي المستخدم: أولاً من uid اللي بعتناه بالـcheckout، بعدين من رقم الزبون أو الاشتراك
  const DB = env.DB;
  let user = null;
  const uid = d.custom_data && d.custom_data.uid;
  if (uid) user = await DB.prepare('SELECT * FROM users WHERE id = ?').bind(String(uid)).first();
  if (!user && d.customer_id) user = await DB.prepare('SELECT * FROM users WHERE paddle_customer = ?').bind(d.customer_id).first();
  const subId = type.startsWith('subscription.') ? d.id : d.subscription_id;
  if (!user && subId) user = await DB.prepare('SELECT * FROM users WHERE sub_id = ?').bind(subId).first();

  if (!user) {
    // ما لقينا صاحبه: منسجّل الحدث ومنرجع 200 عشان Paddle ما يضل يعيد
    if (ev.event_id) await DB.prepare('INSERT OR IGNORE INTO events (id, at, note) VALUES (?, ?, ?)').bind(ev.event_id, now(), 'unmatched:' + type).run();
    return json({ ok: true, unmatched: true });
  }

  if (d.customer_id && user.paddle_customer !== d.customer_id) {
    await DB.prepare('UPDATE users SET paddle_customer = ? WHERE id = ?').bind(d.customer_id, user.id).run();
  }

  if (type === 'transaction.completed') {
    const prices = (d.items || []).map(i => i?.price?.id).filter(Boolean);
    if (env.PRICE_PASS && prices.includes(env.PRICE_PASS)) {
      const base = Math.max(user.pass_until || 0, now());
      await DB.prepare('UPDATE users SET pass_until = ? WHERE id = ?').bind(base + PASS_MS, user.id).run();
    }
    if (env.PRICE_PLUS && prices.includes(env.PRICE_PLUS)) {
      const ends = d.billing_period?.ends_at ? Date.parse(d.billing_period.ends_at) : 0;
      const until = Math.max(user.plus_until || 0, ends ? ends + GRACE_MS : now() + 31 * 86400000);
      await DB.prepare('UPDATE users SET plus_until = ?, sub_id = COALESCE(?, sub_id), sub_status = COALESCE(sub_status, ?) WHERE id = ?')
        .bind(until, d.subscription_id || null, 'active', user.id).run();
    }
  } else if (type.startsWith('subscription.')) {
    const status = d.status || 'active';
    const ends = d.current_billing_period?.ends_at ? Date.parse(d.current_billing_period.ends_at) : 0;
    let until = user.plus_until || 0;
    if (ACTIVE.includes(status) && ends) until = ends + GRACE_MS;
    if (status === 'canceled' || status === 'paused') until = Math.min(until, now());
    const cancelAt = d.scheduled_change?.action === 'cancel' ? 'cancel_scheduled' : status;
    await DB.prepare('UPDATE users SET sub_id = ?, sub_status = ?, plus_until = ? WHERE id = ?')
      .bind(d.id, cancelAt, until, user.id).run();
  }

  if (ev.event_id) await DB.prepare('INSERT OR IGNORE INTO events (id, at, note) VALUES (?, ?, ?)').bind(ev.event_id, now(), type).run();
  return json({ ok: true });
}
