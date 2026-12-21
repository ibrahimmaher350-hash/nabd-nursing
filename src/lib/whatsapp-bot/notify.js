// Escalation to Ibrahim. The bot runs on Vercel and cannot reach Instinct's own
// mailbox tools, so it posts to a form-to-email relay that delivers into his
// Agent Mail inbox (which Instinct reads and relays to him).
import { KIND_LABEL, suggestedReply, cairoNow } from './bot.js';

const DEFAULT_ENDPOINT = 'https://formsubmit.co/ajax/0o4wft@mail.instinct.com';
const RESEND_URL = 'https://api.resend.com/emails';

function buildBody({ kind, patientName, phone, text, suggestion, now }) {
  const t = cairoNow(now || new Date());
  return [
    `نوع الرسالة: ${KIND_LABEL[kind] || kind}`,
    `من: ${patientName || 'غير معروف'}`,
    `الرقم: ${phone}`,
    `الوقت: ${t.clock} — ${t.date}`,
    '',
    '--- رسالة العميل ---',
    text,
    '--- نهاية الرسالة ---',
    '',
    'الرد المقترح (انسخه وابعته من رقمك):',
    suggestion,
  ].join('\n');
}

async function sendViaResend({ subject, body, to }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, skipped: 'no_resend_key' };
  const from = process.env.EMAIL_FROM || 'نبض للتمريض المنزلي <onboarding@resend.dev>';
  try {
    const r = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject, text: body }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) console.error('resend_failed', r.status, JSON.stringify(j).slice(0, 300), body);
    return { ok: r.ok, status: r.status, id: j && j.id };
  } catch (e) {
    console.error('resend_error', String(e), body);
    return { ok: false, error: String(e) };
  }
}

async function sendEscalation({ kind, patientName, phone, text, now }) {
  const endpoint = process.env.ESCALATION_ENDPOINT || DEFAULT_ENDPOINT;
  const suggestion = suggestedReply(kind, patientName);
  const body = buildBody({ kind, patientName, phone, text, suggestion, now });
  const subject = `[نبض] ${KIND_LABEL[kind] || kind} — ${patientName || phone}`;

  // Preferred transport: Resend, already set up for the Nabd site.
  const to = process.env.ESCALATION_TO || process.env.OWNER_EMAIL || '';
  if (to) {
    const viaResend = await sendViaResend({ subject, body, to });
    if (viaResend.ok) return { ok: true, via: 'resend', id: viaResend.id, suggestion };
  }
  const payload = {
    _subject: subject,
    _template: 'box',
    _captcha: 'false',
    النوع: KIND_LABEL[kind] || kind,
    الاسم: patientName || 'غير معروف',
    الرقم: phone,
    الوقت: `${cairoNow(now || new Date()).clock} — ${cairoNow(now || new Date()).date}`,
    الرسالة: text,
    'الرد المقترح': suggestion,
    التفاصيل: body,
  };
  try {
    const r = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) console.error('escalation_failed', r.status, JSON.stringify(j).slice(0, 300), body);
    return { ok: r.ok, status: r.status, body: j, suggestion };
  } catch (e) {
    console.error('escalation_error', String(e), body);
    return { ok: false, error: String(e), suggestion };
  }
}

export { sendEscalation, buildBody };
