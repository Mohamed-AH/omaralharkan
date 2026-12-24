// POST /api/feedback: the «شاركنا رأيك» box. Only admins can read what is sent (on /stats/).
import { db, json, clip } from '../../analytics/db.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false }, 503);
  const text = await request.text();
  if (text.length > 4000) return json({ ok: false }, 413);
  let b; try { b = JSON.parse(text); } catch { return json({ ok: false }, 400); }
  if (!b || b.hp) return json({ ok: true });  // the hidden field is only ever filled by bots
  const msg = clip((b.msg || '').trim(), 500), rating = [1, 2, 3, 4, 5].includes(b.rating) ? b.rating : null;
  if (!msg && !rating) return json({ ok: false }, 400);
  const DB = await db(env);
  // at most 5 messages a minute from all visitors together: enough for real people, a stop for a flood
  const recent = await DB.prepare('SELECT COUNT(*) AS c FROM feedback WHERE ts > ?').bind(Math.floor(Date.now() / 1000) - 60).first();
  if (recent && recent.c >= 5) return json({ ok: false, busy: true }, 429);
  await DB.prepare('INSERT INTO feedback (ts, page, rating, msg, dev, cc) VALUES (?,?,?,?,?,?)')
    .bind(Math.floor(Date.now() / 1000), clip(b.page, 120), rating, msg, clip(b.d, 6), clip(request.cf && request.cf.country, 2)).run();
  return json({ ok: true });
}
