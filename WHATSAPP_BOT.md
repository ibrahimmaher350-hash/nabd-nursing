# بوت واتساب نبض

مسارات البوت على نفس الموقع، مضافة كملفات جديدة فقط:

- `POST /api/whatsapp/webhook` — ويبهوك WhatsApp Cloud API (والتحقق GET).
- `GET /bot/connect?config_id=...` — صفحة ربط الرقم (Embedded Signup).
- `POST /api/whatsapp/exchange` — تبادل الكود بعد الربط وحفظ التوكن.

الكود كله في `src/lib/whatsapp-bot/`.

المتغيرات المطلوبة على Vercel: `WA_APP_ID`, `WA_APP_SECRET`, `WA_VERIFY_TOKEN`.

> ملاحظة: صفحة الربط بتبعت الكود على /api/whatsapp/exchange مع page_url، والسيرفر بيجرب كل redirect_uri محتمل على نفس الكود.
