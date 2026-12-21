// Called by the Embedded Signup page after Ibrahim finishes the flow.
import { APP_ID } from '../../../../lib/whatsapp-bot/config.js';
import * as meta from '../../../../lib/whatsapp-bot/meta.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const VERCEL_API = 'https://api.vercel.com';

async function vApi(path, opts = {}) {
  const token = process.env.VERCEL_TOKEN;
  if (!token) throw new Error('no_vercel_token');
  const teamId = process.env.VERCEL_TEAM_ID;
  const url = `${VERCEL_API}${path}${path.includes('?') ? '&' : '?'}${teamId ? `teamId=${encodeURIComponent(teamId)}` : ''}`;
  const r = await fetch(url, {
    ...opts,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    },
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`vercel ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  return j;
}

async function upsertEnv(key, value) {
  const projectId = process.env.VERCEL_PROJECT_ID;
  if (!projectId) throw new Error('no_project_id');
  const list = await vApi(`/v9/projects/${projectId}/env`);
  const existing = (list.envs || []).find((e) => e.key === key);
  const body = { key, value, type: 'encrypted', target: ['production', 'preview', 'development'] };
  if (existing) {
    await vApi(`/v9/projects/${projectId}/env/${existing.id}`, { method: 'PATCH', body: JSON.stringify(body) });
  } else {
    await vApi(`/v9/projects/${projectId}/env`, { method: 'POST', body: JSON.stringify(body) });
  }
}

async function redeploy() {
  const projectId = process.env.VERCEL_PROJECT_ID;
  const latest = await vApi(`/v6/deployments?projectId=${projectId}&limit=1`);
  const d = (latest.deployments || [])[0];
  if (!d) throw new Error('no_deployment');
  await vApi('/v13/deployments', {
    method: 'POST',
    body: JSON.stringify({ name: d.name, deploymentId: d.uid, target: 'production' }),
  });
  return d.uid;
}

export async function POST(request) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  const code = body && body.code;
  const wabaId = body && body.waba_id;
  const phoneNumberId = body && body.phone_number_id;
  const appSecret = process.env.WA_APP_SECRET;

  if (!code) return Response.json({ ok: false, error: 'missing_code' }, { status: 400 });
  if (!appSecret) return Response.json({ ok: false, error: 'missing_app_secret' }, { status: 400 });

  const out = { ok: false, steps: {} };
  try {
    const tokenRes = await meta.exchangeCode({ code, appId: APP_ID, appSecret, redirectUri: process.env.WA_REDIRECT_URI || '' });
    const token = tokenRes.access_token;
    out.steps.exchange = { ok: true, token_type: tokenRes.token_type || null, expires_in: tokenRes.expires_in || null };

    const resolvedWaba = wabaId || process.env.WA_WABA_ID;
    if (resolvedWaba) out.steps.subscribe_waba = await meta.subscribeApp({ wabaId: resolvedWaba, token });
    if (phoneNumberId) out.steps.phone = await meta.getPhoneNumber({ phoneNumberId, token });

    const host = process.env.PUBLIC_HOST || `https://${request.headers.get('host')}`;
    const verify = process.env.WA_VERIFY_TOKEN;
    if (verify) out.steps.app_webhook = await meta.subscribeAppWebhook({ appId: APP_ID, appSecret, host, verifyToken: verify });

    const saved = {};
    try {
      if (phoneNumberId) { await upsertEnv('WA_PHONE_NUMBER_ID', String(phoneNumberId)); saved.phone = true; }
      if (resolvedWaba) { await upsertEnv('WA_WABA_ID', String(resolvedWaba)); saved.waba = true; }
      await upsertEnv('WA_ACCESS_TOKEN', token);
      saved.token = true;
      out.steps.redeploy = { deployment: await redeploy() };
    } catch (e) {
      out.steps.save = { ok: false, error: String(e) };
    }
    out.saved = saved;
    out.ok = Boolean(saved.token);
    out.waba_id = resolvedWaba || null;
    out.phone_number_id = phoneNumberId || null;
    return Response.json(out);
  } catch (e) {
    out.error = String(e);
    return Response.json(out, { status: 500 });
  }
}
