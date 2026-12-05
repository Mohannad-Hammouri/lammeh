// GET /api/config  → إعدادات الدفع العامة (مش سرية) للصفحات
import { json } from '../_lib.js';

export async function onRequestGet({ env }) {
  return json({
    env: env.PADDLE_ENV === 'production' ? 'production' : 'sandbox',
    token: env.PADDLE_CLIENT_TOKEN || null,
    prices: { pass: env.PRICE_PASS || null, plus: env.PRICE_PLUS || null },
  });
}
