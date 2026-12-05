// GET /api/content/:game/:pack  → المحتوى المدفوع (بنوك أسئلة، فقرات) بينزل من هون بس للمشتركين
// المحتوى محفوظ بجدول content بقاعدة البيانات، مش بملفات الموقع، عشان ما حدا يقدر يوصله من الكود
import { json, getUser, isPremium } from '../../../_lib.js';

const SAFE = /^[a-z0-9-]{1,40}$/;

export async function onRequestGet({ request, env, params }) {
  const game = String(params.game || ''), pack = String(params.pack || '');
  if (!SAFE.test(game) || !SAFE.test(pack)) return json({ error: 'bad_request' }, 400);

  const u = await getUser(env, request);
  if (!isPremium(u)) return json({ error: 'premium_required' }, 402);

  const row = await env.DB.prepare('SELECT body FROM content WHERE game = ? AND pack = ?').bind(game, pack).first();
  if (!row) return json({ error: 'not_found' }, 404);
  return new Response(row.body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'private, no-store' } });
}
