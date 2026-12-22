// WhatsApp Cloud API webhook for the Nabd bot (Meta coexistence).
// GET  = Meta's verification handshake
// POST = message events
import crypto from 'crypto';
import { handleMessage } from '../../../../lib/whatsapp-bot/bot.js';
import * as store from '../../../../lib/whatsapp-bot/store.js';
import * as meta from '../../../../lib/whatsapp-bot/meta.js';
import { sendEscalation } from '../../../../lib/whatsapp-bot/notify.js';
import { upsertEnv } from '../../../../lib/whatsapp-bot/vercel-env.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

export async function GET(request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get('hub.mode');
  const token = url.searchParams.get('hub.verify_token');
  const challenge = url.searchParams.get('hub.challenge');
  if (mode === 'subscribe' && process.env.WA_VERIFY_TOKEN && token === process.env.WA_VERIFY_TOKEN) {
    return new Response(String(challenge || ''), {
      status: 200,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }
  return new Response('forbidden', { status: 403 });
}

// Coexistence onboarding does not hand the app the WABA / phone number ids the
// way the popup flow does, so we learn them from the first webhook event and
// keep them for later deployments. The id in the payload is also used for the
// reply we send in this same request, so the bot can answer before the env
// update has been redeployed.
async function persistIds({ wabaId, phoneId, display }) {
  const changes = [];
  if (wabaId && wabaId !== process.env.WA_WABA_ID) changes.push(['WA_WABA_ID', wabaId]);
  if (phoneId && phoneId !== process.env.WA_PHONE_NUMBER_ID) changes.push(['WA_PHONE_NUMBER_ID', phoneId]);
  if (display) changes.push(['WA_DISPLAY_NUMBER', display]);
  if (!changes.length) return;
  try {
    for (const [k, v] of changes) await upsertEnv(k, String(v));
    console.log('whatsapp_ids_saved', JSON.stringify({ wabaId, phoneId, display }));
  } catch (e) {
    console.error('whatsapp_ids_save_failed', String(e), JSON.stringify({ wabaId, phoneId, display }));
  }
}

function signatureOk(raw, header) {
  const secret = process.env.WA_APP_SECRET;
  if (!secret) return true;
  if (!header) return false;
  const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(raw, 'utf8').digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(String(header));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(request) {
  const raw = await request.text();
  if (!signatureOk(raw, request.headers.get('x-hub-signature-256'))) {
    console.error('whatsapp_webhook_bad_signature');
    return new Response('bad signature', { status: 401 });
  }

  let payload = {};
  try {
    payload = JSON.parse(raw);
  } catch {
    return new Response('ok', { status: 200 });
  }

  try {
    let wabaId = null;
    let phoneId = null;
    let display = null;
    for (const entry of payload.entry || []) {
      if (!wabaId && entry.id) wabaId = String(entry.id);
      for (const change of entry.changes || []) {
        const md = (change.value && change.value.metadata) || {};
        if (!phoneId && md.phone_number_id) phoneId = String(md.phone_number_id);
        if (!display && md.display_phone_number) display = String(md.display_phone_number);
      }
    }
    if (phoneId || wabaId) await persistIds({ wabaId, phoneId, display });
    for (const entry of payload.entry || []) {
      for (const change of entry.changes || []) {
        const field = change.field;
        const value = change.value || {};

        if (field === 'smb_message_echoes') {
          for (const m of value.messages || []) {
            const customer = m.to || m.recipient_id || null;
            if (customer) store.markHuman(customer);
          }
          continue;
        }

        if (field === 'account_update') {
          console.log('whatsapp_account_update', JSON.stringify(value).slice(0, 500));
          continue;
        }

        if (field !== 'messages') continue;

        const names = {};
        for (const c of value.contacts || []) {
          if (c.wa_id) names[c.wa_id] = c.profile && c.profile.name;
        }

        for (const msg of value.messages || []) {
          const from = msg.from;
          if (!from) continue;
          if (store.alreadySeen(msg.id)) continue;

          if (msg.is_echo) {
            store.markHuman(msg.to || from);
            continue;
          }

          const text =
            (msg.text && msg.text.body) ||
            (msg.button && msg.button.text) ||
            (msg.interactive && msg.interactive.button_reply && msg.interactive.button_reply.title) ||
            (msg.interactive && msg.interactive.list_reply && msg.interactive.list_reply.title) ||
            '';
          // A voice note gets its own fixed reply (Ibrahim's text); any other
          // message without text is left alone.
          const isVoice = msg.type === 'audio';
          if (!text && !isVoice) continue;

          if (store.isHumanTaken(from)) {
            console.log('whatsapp_skipped_human_taken', from);
            continue;
          }

          const result = handleMessage({
            text,
            state: store.getState(from),
            kind: isVoice ? 'audio' : 'text',
          });

          for (const reply of result.replies) {
            try {
              await meta.sendText(from, reply, phoneId);
            } catch (e) {
              console.error('whatsapp_send_failed', from, String(e));
            }
          }

          if (result.escalate) {
            await sendEscalation({
              kind: result.escalate.kind,
              patientName: names[from] || null,
              phone: from,
              text: result.escalate.reason,
            });
          }

          store.setState(from, result.nextStep);
          if (msg.id) meta.markRead(msg.id).catch(() => {});
        }
      }
    }
  } catch (e) {
    console.error('whatsapp_webhook_error', String(e && e.stack ? e.stack : e));
  }

  return new Response('ok', { status: 200 });
}
