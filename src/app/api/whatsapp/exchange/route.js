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
    const host = process.env.PUBLIC_HOST || `https://${request.headers.get('host')}`;
    const pageUrl = (body && body.page_url) || '';
    let origin = host;
    try { origin = new URL(pageUrl || host).origin; } catch { origin = host; }
    // A code is single-use: every wrong redirect_uri burns it. So try exactly ONE
    // candidate per code. Per Meta docs the ES (JS SDK) code is exchanged with NO
    // redirect_uri, so that is mode 0 and the default.
    const givenRedirect = (body && typeof body.redirect_uri === 'string' && body.redirect_uri) ? body.redirect_uri : null;
    const modes = [];
    if (givenRedirect) modes.push(givenRedirect); // 0: exactly what the dialog used
    else modes.push(null);                  // 0: omit redirect_uri (Meta docs)
    modes.push('');                         // 1: empty redirect_uri
    if (pageUrl) { try { const u = new URL(pageUrl); u.search = ''; u.hash = ''; modes.push(u.toString()); } catch {} }
    modes.push(`${origin}/bot/connect`);    // n: registered URI
    if (pageUrl) modes.push(pageUrl);       // n+1: page URL as-is
    const mode = Number.isInteger(body && body.mode) ? body.mode : 0;
    const chosen = modes[Math.min(Math.max(mode, 0), modes.length - 1)];
    const attempts = [];
    let tokenRes = null;
    let usedRedirect = undefined;
    try {
      tokenRes = await meta.exchangeCode({ code, appId: APP_ID, appSecret, redirectUri: chosen });
      usedRedirect = chosen === null ? '(omitted)' : chosen;
      attempts.push({ redirect_uri: usedRedirect, ok: true });
    } catch (e) {
      attempts.push({ redirect_uri: chosen === null ? '(omitted)' : chosen, ok: false, error: String(e) });
    }
    out.steps.exchange_attempts = attempts;
    if (!tokenRes) {
      out.error = 'all_redirect_uri_candidates_failed';
      return Response.json(out, { status: 500 });
    }
    out.steps.exchange = { ok: true, redirect_uri_used: usedRedirect, token_type: tokenRes.token_type || null, expires_in: tokenRes.expires_in || null };
    const token = tokenRes.access_token;

    const resolvedWaba = wabaId || process.env.WA_WABA_ID;
    if (resolvedWaba) out.steps.subscribe_waba = await meta.subscribeApp({ wabaId: resolvedWaba, token });
    if (phoneNumberId) out.steps.phone = await meta.getPhoneNumber({ phoneNumberId, token });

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
