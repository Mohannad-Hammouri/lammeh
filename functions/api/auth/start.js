// POST /api/auth/start  { email }  → يبعت كود دخول من 6 أرقام على الإيميل
import { json, readJson, validEmail, randCode, sha256, now } from '../../_lib.js';

const CODE_MS = 10 * 60 * 1000;
const RESEND_WAIT_MS = 60 * 1000;

function mailHtml(code) {
  return `<!doctype html><html dir="rtl" lang="ar"><body style="margin:0;background:#0b0a12;font-family:Tahoma,Arial,sans-serif;color:#f5f2ff">
<div style="max-width:440px;margin:0 auto;padding:36px 24px;text-align:center">
<div style="font-size:30px;font-weight:bold;margin-bottom:8px">لمّة</div>
<div style="color:#b9b4cc;font-size:15px;margin-bottom:26px">كود الدخول تبعك</div>
<div style="font-size:40px;letter-spacing:10px;font-weight:bold;background:#1a1726;border-radius:16px;padding:18px 0;direction:ltr">${code}</div>
<div style="color:#8a849c;font-size:13px;margin-top:22px">الكود صالح لمدة 10 دقايق. إذا ما طلبته إنت، تجاهل هالإيميل.</div>
</div></body></html>`;
}

export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  const email = String(body?.email || '').trim().toLowerCase();
  if (!validEmail(email)) return json({ error: 'invalid_email' }, 400);

  const existing = await env.DB.prepare('SELECT expires FROM codes WHERE email = ?').bind(email).first();
  if (existing && existing.expires - (CODE_MS - RESEND_WAIT_MS) > now()) return json({ error: 'wait' }, 429);

  const code = randCode();
  await env.DB.prepare(
    `INSERT INTO codes (email, code_hash, expires, tries) VALUES (?, ?, ?, 0)
     ON CONFLICT(email) DO UPDATE SET code_hash = excluded.code_hash, expires = excluded.expires, tries = 0`
  ).bind(email, await sha256(email + ':' + code), now() + CODE_MS).run();

  if (env.RESEND_API_KEY) {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.MAIL_FROM || 'لمّة <onboarding@resend.dev>',
        to: [email],
        subject: `كود الدخول على لمّة: ${code}`,
        html: mailHtml(code),
        text: `كود الدخول تبعك على لمّة: ${code}\nصالح لمدة 10 دقايق.`,
      }),
    });
    if (!r.ok) return json({ error: 'mail_failed' }, 502);
  } else if (env.DEV_CODES !== '1') {
    return json({ error: 'mail_not_configured' }, 500);
  }

  // DEV_CODES=1 للتجربة بس: الكود بيرجع بالرد. احذفه قبل الإطلاق.
  return json({ ok: true, ...(env.DEV_CODES === '1' ? { devCode: code } : {}) });
}
