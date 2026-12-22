// Operator step: find the WABA and phone number behind the saved token, then store their ids.
import { GRAPH } from '../../../../lib/whatsapp-bot/meta.js';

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
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`vercel ${r.status} ${JSON.stringify(j).slice(0, 200)}`);
  return j;
}

async function upsertEnv(key, value) {
  const projectId = process.env.VERCEL_PROJECT_ID;
  const list = await vApi(`/v9/projects/${projectId}/env`);
  const existing = (list.envs || []).find((e) => e.key === key);
  const body = { key, value, type: 'encrypted', target: ['production', 'preview', 'development'] };
  if (existing) await vApi(`/v9/projects/${projectId}/env/${existing.id}`, { method: 'PATCH', body: JSON.stringify(body) });
  else await vApi(`/v9/projects/${projectId}/env`, { method: 'POST', body: JSON.stringify(body) });
}

async function redeploy() {
  const projectId = process.env.VERCEL_PROJECT_ID;
  const latest = await vApi(`/v6/deployments?projectId=${projectId}&limit=1`);
  const d = (latest.deployments || [])[0];
  if (!d) throw new Error('no_deployment');
  await vApi('/v13/deployments', { method: 'POST', body: JSON.stringify({ name: d.name, deploymentId: d.uid, target: 'production' }) });
  return d.uid;
}

export async function GET(request) {
  const url = new URL(request.url);
  if (!process.env.WA_VERIFY_TOKEN || url.searchParams.get('key') !== process.env.WA_VERIFY_TOKEN) {
    return Response.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }
  const token = process.env.WA_ACCESS_TOKEN;
  if (!token) return Response.json({ ok: false, error: 'missing_token' }, { status: 400 });
  const businessId = url.searchParams.get('business') || '1328029087055874';
  const out = { ok: false, steps: {} };
  try {
    const appId = process.env.WA_APP_ID;
    const appSecret = process.env.WA_APP_SECRET;
    const dbg = await fetch(`${GRAPH}/debug_token?input_token=${encodeURIComponent(token)}&access_token=${encodeURIComponent(`${appId}|${appSecret}`)}`);
    const dbgJson = await dbg.json().catch(() => ({}));
    out.steps.debug = dbgJson;
    const scopes = ((dbgJson.data || {}).granular_scopes || []);
    const targets = [];
    for (const sc of scopes) {
      if (/whatsapp_business_(messaging|management)/.test(sc.scope || '')) {
        for (const t of (sc.target_ids || [])) if (!targets.includes(String(t))) targets.push(String(t));
      }
    }
    out.token_scopes = ((dbgJson.data || {}).scopes || []);
    out.target_ids = targets;
    let waba = null;
    for (const t of targets) {
      const r = await fetch(`${GRAPH}/${t}?fields=id,name&access_token=${encodeURIComponent(token)}`);
      const j = await r.json().catch(() => ({}));
      if (j && j.id && !j.error) { waba = { id: j.id, name: j.name || null }; break; }
    }
    if (!waba) {
      const wabaRes = await fetch(`${GRAPH}/${businessId}/owned_whatsapp_business_accounts?fields=id,name&access_token=${encodeURIComponent(token)}`);
      const wabaJson = await wabaRes.json().catch(() => ({}));
      out.steps.wabas = wabaJson;
      const first = (wabaJson.data || [])[0];
      if (first) waba = { id: first.id, name: first.name || null };
    }
    if (!waba) { out.error = 'no_waba_found'; return Response.json(out); }
    out.waba_id = waba.id;
    out.waba_name = waba.name || null;
    const phoneRes = await fetch(`${GRAPH}/${waba.id}/phone_numbers?fields=id,display_phone_number,verified_name,code_verification_status,platform_type&access_token=${encodeURIComponent(token)}`);
    const phoneJson = await phoneRes.json().catch(() => ({}));
    out.steps.phones = phoneJson;
    const phone = (phoneJson.data || [])[0];
    if (phone) {
      out.phone_number_id = phone.id;
      out.display_phone_number = phone.display_phone_number || null;
      out.verified_name = phone.verified_name || null;
    }
    const saved = {};
    try {
      if (phone && phone.id) { await upsertEnv('WA_PHONE_NUMBER_ID', String(phone.id)); saved.phone = true; }
      await upsertEnv('WA_WABA_ID', String(waba.id)); saved.waba = true;
      out.steps.redeploy = { deployment: await redeploy() };
    } catch (e) { out.steps.save = { ok: false, error: String(e) }; }
    out.saved = saved;
    out.ok = Boolean(saved.waba);
    return Response.json(out);
  } catch (e) {
    out.error = String(e);
    return Response.json(out, { status: 500 });
  }
}
