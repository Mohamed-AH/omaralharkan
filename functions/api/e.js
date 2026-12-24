// POST /api/e: a small batch of events from the site (see track() in app.js). No cookies, no IP address is kept;
// the country comes from Cloudflare and the visitor id is a random value the browser rotates every 30 days.
import { db, riyadhDay, clip } from '../../analytics/db.js';

const TYPES = new Set(['view', 'play', 'listen', 'complete', 'search', 'pick', 'filter', 'mode', 'install']);
const DEV = new Set(['m', 'd', 't', 'm-app', 'd-app', 't-app']);

export async function onRequestPost({ request, env }) {
  if (!env.DB) return new Response(null, { status: 204 });
  const text = await request.text();
  if (text.length > 16000) return new Response(null, { status: 413 });
  let b; try { b = JSON.parse(text); } catch { return new Response(null, { status: 400 }); }
  if (!b || !Array.isArray(b.e)) return new Response(null, { status: 400 });
  const vis = /^[0-9a-f]{16}$/.test(b.v) ? b.v : null, ses = /^[0-9a-z]{6,12}$/.test(b.s) ? b.s : null;
  const dev = DEV.has(b.d) ? b.d : null, cc = clip(request.cf && request.cf.country, 2);
  const ts = Math.floor(Date.now() / 1000), day = riyadhDay();
  const num = x => (typeof x === 'number' && isFinite(x) ? x : null);
  const DB = await db(env);
  const st = DB.prepare('INSERT INTO ev (ts, day, t, vis, ses, page, book, vid, num, k, v, n, pos, ref, dev, cc) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
  const rows = b.e.slice(0, 30).filter(x => x && TYPES.has(x.t)).map(x => st.bind(ts, day, x.t, vis, ses,
    clip(x.page, 16), clip(x.book, 40), clip(x.vid, 16), num(x.num) == null ? null : Math.round(x.num),
    clip(x.k, 24), clip(x.v, 80), x.t === 'listen' ? Math.min(Math.max(num(x.n) || 0, 0), 900) : num(x.n),
    num(x.pos) == null ? null : Math.min(Math.max(x.pos, 0), 1), clip(x.ref, 24), dev, cc));
  if (rows.length) await DB.batch(rows);
  return new Response(null, { status: 204 });
}
