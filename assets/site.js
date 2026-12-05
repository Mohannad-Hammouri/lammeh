/* لمّة — shared helpers for لمّة+ / account / legal pages */
window.SITE = {
  // ✏️ عدّل هدول قبل ما تبعت الموقع لـ Paddle للمراجعة
  owner: '[اسمك الكامل]',
  email: '[إيميل التواصل]',
  country: 'الأردن',
  prices: { pass: '$1.49', plus: '$4.99' },
};

window.api = async function (path, opts = {}) {
  const r = await fetch(path, {
    credentials: 'same-origin',
    headers: opts.body ? { 'content-type': 'application/json' } : {},
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  let data = {};
  try { data = await r.json(); } catch {}
  return { ok: r.ok, status: r.status, ...data };
};

window.loadPaddle = function () {
  if (window.Paddle) return Promise.resolve(window.Paddle);
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
    s.onload = () => res(window.Paddle);
    s.onerror = rej;
    document.head.append(s);
  });
};

let paddleReady = null;
window.openCheckout = async function (kind, me) {
  const cfg = await api('/api/config');
  const priceId = cfg.prices && cfg.prices[kind];
  if (!cfg.token || !priceId) throw new Error('payments_not_configured');
  const Paddle = await loadPaddle();
  if (!paddleReady) {
    if (cfg.env !== 'production') Paddle.Environment.set('sandbox');
    Paddle.Initialize({ token: cfg.token });
    paddleReady = true;
  }
  Paddle.Checkout.open({
    items: [{ priceId, quantity: 1 }],
    customer: { email: me.email },
    customData: { uid: me.uid },
    settings: {
      displayMode: 'overlay',
      theme: 'dark',
      locale: 'ar',
      successUrl: location.origin + '/account/?welcome=' + kind,
    },
  });
};

// fill [data-site] spans (legal pages)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-site]').forEach(el => { el.textContent = SITE[el.dataset.site] || ''; });
  document.querySelectorAll('[data-site-mail]').forEach(el => { el.href = 'mailto:' + SITE.email; el.textContent = SITE.email; });
  const y = document.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
});
