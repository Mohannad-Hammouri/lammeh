# لمّة+ — خطوات التشغيل
(نفس الخطوات اللي بالمحادثة، للرجوع إلها)

1. ارفع الملفات على الـrepo `lammeh`.
2. Cloudflare → D1 → أنشئ `lammeh-db` → Console → الصق schema.sql → Execute.
3. Pages → lammeh → Settings → Bindings → Add → D1 → الاسم `DB` → `lammeh-db`.
4. Paddle Sandbox: منتجين (يوم سهرة $1.49 مرة وحدة، لمّة+ $4.99 شهري)، client token، API key، webhook على
   https://lammeh.pages.dev/api/paddle-webhook ، و Default payment link = https://lammeh.pages.dev/plus/
5. Pages → Settings → Variables and Secrets:
   PADDLE_ENV=sandbox, PADDLE_CLIENT_TOKEN, PRICE_PASS, PRICE_PLUS, PADDLE_API_KEY (secret), PADDLE_WEBHOOK_SECRET (secret), DEV_CODES=1
6. Deployments → Retry deployment.
7. جرّب: /plus/ → اشتري → بطاقة 4242 4242 4242 4242.

قبل الإطلاق الحقيقي: دومين، Resend (RESEND_API_KEY + MAIL_FROM)، احذف DEV_CODES، حساب Paddle حقيقي ومفاتيحه، PADDLE_ENV=production، وعدّل اسمك وإيميلك بـ assets/site.js.
