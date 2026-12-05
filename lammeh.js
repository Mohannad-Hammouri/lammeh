/* لمّة — ملف مشترك للألعاب (بينضاف على الشاشة الرئيسية بس، مش على الموبايلات)
   الاستخدام:
     <script src="/lammeh.js"></script>
     const s = await Lammeh.status();      // { plan:'free'|'pass'|'plus', premium, limits:{maxPlayers} }
     if (players.length >= s.limits.maxPlayers) Lammeh.upsell('players');
     const bank = await Lammeh.content('meen-feena', 'big-bank');   // null إذا مش مشترك
*/
(function () {
  const FREE = { maxPlayers: 5 };
  let cache = null;

  async function status(force) {
    if (cache && !force) return cache;
    let me = { plan: 'free' };
    try {
      const r = await fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' });
      if (r.ok) me = await r.json();
    } catch (e) { /* أوفلاين أو ملف محلي: بنعتبره مجاني */ }
    const premium = me.plan === 'plus' || me.plan === 'pass';
    cache = { ...me, premium, limits: premium ? { maxPlayers: Infinity } : { ...FREE } };
    return cache;
  }

  async function content(game, pack) {
    try {
      const r = await fetch(`/api/content/${encodeURIComponent(game)}/${encodeURIComponent(pack)}`, { credentials: 'same-origin' });
      return r.ok ? await r.json() : null;
    } catch (e) { return null; }
  }

  const REASONS = {
    players: { t: 'السهرة كبرت! 🎉', d: 'المجاني لحد 5 لاعبين. افتح كل اللاعبين بيوم سهرة أو لمّة+.' },
    segment: { t: 'هاي الفقرة مقفولة 🔒', d: 'الفقرات الإضافية مفتوحة بيوم سهرة أو لمّة+.' },
    category: { t: 'هالفئة مقفولة 🔒', d: 'كل الفئات مفتوحة بيوم سهرة أو لمّة+.' },
    default: { t: 'افتح كل إشي ✨', d: 'كل اللاعبين، كل الفقرات، كل الفئات.' },
  };

  function upsell(reason) {
    const R = REASONS[reason] || REASONS.default;
    document.getElementById('lm-upsell')?.remove();
    const w = document.createElement('div');
    w.id = 'lm-upsell';
    w.setAttribute('dir', 'rtl');
    w.innerHTML = `
<style>
#lm-upsell{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:rgba(4,3,8,.6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;animation:lmf .35s ease}
#lm-upsell .b{width:min(92vw,440px);padding:30px 26px 24px;border-radius:28px;background:#110f1c;border:1px solid rgba(255,122,198,.35);box-shadow:0 40px 100px -30px rgba(255,122,198,.5);color:#f5f2ff;text-align:center;animation:lmu .5s cubic-bezier(.34,1.36,.52,1)}
#lm-upsell h3{font-family:'Lalezar',sans-serif;font-weight:400;font-size:34px;margin:0 0 8px}
#lm-upsell p{color:rgba(245,242,255,.72);line-height:1.8;margin:0 0 22px;font-size:16px}
#lm-upsell a,#lm-upsell button{display:flex;align-items:center;justify-content:center;width:100%;height:54px;border-radius:16px;font:700 16px 'IBM Plex Sans Arabic',system-ui,sans-serif;cursor:pointer;text-decoration:none;border:0}
#lm-upsell a{background:linear-gradient(100deg,#ff7ac6,#ffc23d);color:#0a0910;margin-bottom:10px}
#lm-upsell button{background:rgba(255,255,255,.07);color:#f5f2ff;border:1px solid rgba(255,255,255,.1)}
@keyframes lmf{from{opacity:0}}@keyframes lmu{from{opacity:0;transform:translateY(20px) scale(.96)}}
</style>
<div class="b" role="dialog" aria-modal="true"><h3>${R.t}</h3><p>${R.d}</p>
<a href="/plus/" target="_blank" rel="noopener">✨ افتح لمّة+</a><button type="button">مش هلّق</button></div>`;
    w.addEventListener('click', e => { if (e.target === w || e.target.tagName === 'BUTTON') w.remove(); });
    document.body.append(w);
  }

  // لما يرجع من صفحة الدفع، منحدّث الحالة
  addEventListener('focus', () => { cache = null; });

  window.Lammeh = { status, content, upsell, FREE };
})();
