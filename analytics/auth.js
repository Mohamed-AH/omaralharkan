// Who may open /stats/: Cloudflare Access signs the person in (a one-time code to their email) and hands every
// request a signed token. We check that token ourselves (so the pages.dev address can't be used to skip Access),
// then check the email against the owners (OWNER_EMAILS) and the admins the owners added.
import { db } from './db.js';

const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const dec = s => JSON.parse(new TextDecoder().decode(b64u(s)));
let certs = { at: 0, keys: [] };

async function accessEmail(request, env) {
  const team = (env.ACCESS_TEAM_DOMAIN || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
  const aud = env.ACCESS_AUD;
  if (!team || !aud) return null;
  const tok = request.headers.get('Cf-Access-Jwt-Assertion') || (request.headers.get('Cookie') || '').match(/CF_Authorization=([^;]+)/)?.[1];
  if (!tok) return null;
  const [h, p, s] = tok.split('.');
  if (!s) return null;
  const head = dec(h), body = dec(p), now = Date.now() / 1000;
  if (head.alg !== 'RS256') return null;
  if (body.iss !== `https://${team}` || !(Array.isArray(body.aud) ? body.aud : [body.aud]).includes(aud)) return null;
  if (!body.exp || body.exp < now || (body.nbf && body.nbf > now + 60)) return null;
  if (Date.now() - certs.at > 3600e3 || !certs.keys.some(k => k.kid === head.kid)) {
    const r = await fetch(`https://${team}/cdn-cgi/access/certs`);
    if (r.ok) certs = { at: Date.now(), keys: (await r.json()).keys || [] };
  }
  const jwk = certs.keys.find(k => k.kid === head.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(s), new TextEncoder().encode(`${h}.${p}`));
  return ok && body.email ? String(body.email).toLowerCase() : null;
}

export const owners = env => (env.OWNER_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

// Returns { email, owner } for an admin, or null.
export async function admin(request, env) {
  let email = await accessEmail(request, env);
  // Local preview only: `wrangler pages dev` on localhost, with no Access settings, may name a test admin.
  if (!email && env.DEV_ADMIN_EMAIL && !env.ACCESS_AUD && ['localhost', '127.0.0.1'].includes(new URL(request.url).hostname))
    email = env.DEV_ADMIN_EMAIL.toLowerCase();
  if (!email) return null;
  const owner = owners(env).includes(email);
  if (owner) return { email, owner };
  const row = await (await db(env)).prepare('SELECT email FROM admins WHERE email = ?').bind(email).first();
  return row ? { email, owner: false } : null;
}
