// Operator diagnostics for the Nabd bot. Guarded by WA_VERIFY_TOKEN.
import crypto from 'crypto';
import { sendEscalation } from '../../../../lib/whatsapp-bot/notify.js';
import { APP_ID } from '../../../../lib/whatsapp-bot/config.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET(request) {
  const url = new URL(request.url);
  if (!process.env.WA_VERIFY_TOKEN || url.searchParams.get('key') !== process.env.WA_VERIFY_TOKEN) {
    return Response.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }
  const configured = {
    token: Boolean(process.env.WA_ACCESS_TOKEN),
    phone_number_id: process.env.WA_PHONE_NUMBER_ID || null,
    waba: process.env.WA_WABA_ID || null,
    app_secret: Boolean(process.env.WA_APP_SECRET),
    verify_token: Boolean(process.env.WA_VERIFY_TOKEN),
    resend: Boolean(process.env.RESEND_API_KEY),
    escalation_to: process.env.ESCALATION_TO || process.env.OWNER_EMAIL || null,
    vercel_token: Boolean(process.env.VERCEL_TOKEN),
    vercel_project_id: Boolean(process.env.VERCEL_PROJECT_ID),
    app_id: APP_ID,
    host: `https://${request.headers.get('host')}`,
  };
  const probe = url.searchParams.get('probe');
  if (probe === 'sign') {
    const body = url.searchParams.get('body') || '';
    const sig = 'sha256=' + crypto.createHmac('sha256', process.env.WA_APP_SECRET || '').update(body, 'utf8').digest('hex');
    return Response.json({ configured, sig });
  }
  if (probe === 'escalation') {
    const escalation = await sendEscalation({
      kind: 'medical',
      patientName: 'اختبار إنستنكت',
      phone: '+201000000000',
      text: 'دي رسالة اختبار لقناة التصعيد من داخل السيرفر.',
    });
    return Response.json({ configured, escalation });
  }
  return Response.json({ configured });
}
