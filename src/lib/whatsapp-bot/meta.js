// Meta Graph API helpers (WhatsApp Cloud API).
const GRAPH = 'https://graph.facebook.com/v21.0';

function creds() {
  return {
    token: process.env.WA_ACCESS_TOKEN || '',
    phoneNumberId: process.env.WA_PHONE_NUMBER_ID || '',
  };
}

function isConfigured() {
  const c = creds();
  return Boolean(c.token && c.phoneNumberId);
}

async function sendText(to, body, phoneNumberIdOverride) {
  const c = creds();
  const token = c.token;
  const phoneNumberId = phoneNumberIdOverride || c.phoneNumberId;
  if (!token || !phoneNumberId) throw new Error('whatsapp_not_connected');
  const r = await fetch(`${GRAPH}/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'text',
      text: { preview_url: false, body },
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`send_failed ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  return j;
}

async function markRead(messageId, phoneNumberIdOverride) {
  const c = creds();
  const token = c.token;
  const phoneNumberId = phoneNumberIdOverride || c.phoneNumberId;
  if (!token || !phoneNumberId) return;
  await fetch(`${GRAPH}/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', status: 'read', message_id: messageId }),
  }).catch(() => {});
}

async function exchangeCode({ code, appId, appSecret, redirectUri = '' }) {
  // Codes from the JS SDK: Meta compares the redirect_uri with the one the dialog
  // used. `redirectUri === null` omits the parameter entirely.
  let url = `${GRAPH}/oauth/access_token?client_id=${encodeURIComponent(appId)}&client_secret=${encodeURIComponent(appSecret)}&code=${encodeURIComponent(code)}`;
  if (redirectUri !== null) url += `&redirect_uri=${encodeURIComponent(redirectUri)}`;
  const r = await fetch(url);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) {
    const err = new Error(`code_exchange_failed ${r.status} ${JSON.stringify(j).slice(0, 400)}`);
    err.meta = { status: r.status, body: j };
    throw err;
  }
  return j;
}

async function subscribeApp({ wabaId, token }) {
  const r = await fetch(`${GRAPH}/${wabaId}/subscribed_apps`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, body: j };
}

async function subscribeAppWebhook({ appId, appSecret, host, verifyToken }) {
  const attempts = [
    'messages,account_update,smb_message_echoes',
    'messages,account_update',
    'messages',
  ];
  let last = null;
  for (const fields of attempts) {
    const url = `${GRAPH}/${appId}/subscriptions?object=whatsapp_business_account` +
      `&callback_url=${encodeURIComponent(host + '/api/whatsapp/webhook')}` +
      `&verify_token=${encodeURIComponent(verifyToken)}` +
      `&fields=${encodeURIComponent(fields)}` +
      `&access_token=${encodeURIComponent(`${appId}|${appSecret}`)}`;
    const r = await fetch(url, { method: 'POST' });
    const body = await r.json().catch(() => ({}));
    last = { ok: r.ok, status: r.status, fields, body };
    if (r.ok) return last;
  }
  return last;
}

async function getPhoneNumber({ phoneNumberId, token }) {
  const fields = 'display_phone_number,verified_name,platform_type,quality_rating,status,name_status';
  const r = await fetch(`${GRAPH}/${phoneNumberId}?fields=${fields}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, body: j };
}

export { GRAPH, isConfigured, sendText, markRead, exchangeCode, subscribeApp, subscribeAppWebhook, getPhoneNumber, creds };
