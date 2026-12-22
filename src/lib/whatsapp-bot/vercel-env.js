// Read/write Vercel project env vars from inside a deployment.
const VERCEL_API = 'https://api.vercel.com';

function base() {
  const token = process.env.VERCEL_TOKEN;
  const teamId = process.env.VERCEL_TEAM_ID;
  const projectId = process.env.VERCEL_PROJECT_ID;
  if (!token || !projectId) throw new Error('no_vercel_credentials');
  const q = teamId ? `?teamId=${encodeURIComponent(teamId)}` : '';
  return { token, projectId, q };
}

async function vApi(path, opts = {}) {
  const { token, q } = base();
  const url = `${VERCEL_API}${path}${q ? (path.includes('?') ? '&' + q.slice(1) : q) : ''}`;
  const r = await fetch(url, {
    ...opts,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`vercel ${r.status} ${JSON.stringify(j).slice(0, 200)}`);
  return j;
}

async function upsertEnv(key, value) {
  const { projectId } = base();
  const list = await vApi(`/v9/projects/${projectId}/env`);
  const existing = (list.envs || []).find((e) => e.key === key);
  const body = { key, value, type: 'encrypted', target: ['production', 'preview', 'development'] };
  if (existing) await vApi(`/v9/projects/${projectId}/env/${existing.id}`, { method: 'PATCH', body: JSON.stringify(body) });
  else await vApi(`/v9/projects/${projectId}/env`, { method: 'POST', body: JSON.stringify(body) });
}

async function listEnvKeys() {
  const { projectId } = base();
  const list = await vApi(`/v9/projects/${projectId}/env`);
  return (list.envs || []).map((e) => e.key);
}

async function redeploy() {
  const { projectId } = base();
  const latest = await vApi(`/v6/deployments?projectId=${projectId}&limit=1`);
  const d = (latest.deployments || [])[0];
  if (!d) throw new Error('no_deployment');
  await vApi('/v13/deployments', { method: 'POST', body: JSON.stringify({ name: d.name, deploymentId: d.uid, target: 'production' }) });
  return d.uid;
}

export { upsertEnv, listEnvKeys, redeploy };
