// Operator step: subscribe the app's webhook fields. Guarded by WA_VERIFY_TOKEN.
import { APP_ID } from '../../../../lib/whatsapp-bot/config.js';
import { GRAPH, subscribeAppWebhook } from '../../../../lib/whatsapp-bot/meta.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const url = new URL(request.url);
  if (!process.env.WA_VERIFY_TOKEN || url.searchParams.get('key') !== process.env.WA_VERIFY_TOKEN) {
    return Response.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }
  const secret = process.env.WA_APP_SECRET;
  if (!secret) return Response.json({ ok: false, error: 'missing_app_secret' }, { status: 400 });
  const host = process.env.PUBLIC_HOST || `https://${request.headers.get('host')}`;
  const sub = await subscribeAppWebhook({
    appId: APP_ID,
    appSecret: secret,
    host,
    verifyToken: process.env.WA_VERIFY_TOKEN,
  });
  const check = await fetch(`${GRAPH}/${APP_ID}/subscriptions?access_token=${encodeURIComponent(`${APP_ID}|${secret}`)}`);
  const current = await check.json().catch(() => ({}));
  return Response.json({ ok: sub.ok, sub, current });
}
