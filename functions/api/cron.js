// POST /api/cron, called once a day by .github/workflows/analytics.yml with the CRON_SECRET.
// Drops raw events older than RETENTION_DAYS (default 730) and, on Fridays, sends the weekly summary once.
import { db, json, riyadhDay, addDays } from '../../analytics/db.js';
import { sendSummary } from '../../analytics/notify.js';

export async function onRequestPost({ request, env }) {
  if (!env.CRON_SECRET || request.headers.get('Authorization') !== `Bearer ${env.CRON_SECRET}`) return json({ error: 'forbidden' }, 403);
  const DB = await db(env), url = new URL(request.url), today = riyadhDay();
  const keep = Math.max(90, +env.RETENTION_DAYS || 730);
  const pruned = (await DB.prepare('DELETE FROM ev WHERE day < ?').bind(addDays(today, -keep)).run()).meta.changes;
  const out = { today, pruned };
  const friday = new Date(today + 'T12:00:00Z').getUTCDay() === 5;
  const last = await DB.prepare("SELECT v FROM meta WHERE k = 'summary'").first();
  if ((friday && (!last || last.v !== today)) || url.searchParams.get('force') === '1') {
    out.summary = await sendSummary(DB, env, url.origin);
    await DB.prepare("INSERT INTO meta (k, v) VALUES ('summary', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(today).run();
  }
  return json(out);
}
