// /api/admin/*: everything /stats/ reads and changes. Only admins get past the first line.
import { db, json, riyadhDay, addDays, isDay, clip } from '../../../analytics/db.js';
import { admin, owners } from '../../../analytics/auth.js';
import { stats, book } from '../../../analytics/stats.js';
import { tg, sendSummary } from '../../../analytics/notify.js';

const EMAIL = /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/;

export async function onRequest({ request, env, params }) {
  if (!env.DB) return json({ error: 'The DB binding is missing: see README, Analytics' }, 503);
  const me = await admin(request, env);
  if (!me) return json({ error: 'not an admin' }, 403);
  const DB = await db(env), url = new URL(request.url), path = (params.path || []).join('/'), m = request.method;
  const body = m === 'POST' ? await request.json().catch(() => ({})) : {};
  const now = Math.floor(Date.now() / 1000);
  // owners are admins too, so they can choose how to get the summary
  if (me.owner) await DB.prepare('INSERT OR IGNORE INTO admins (email, added_by, added_at) VALUES (?, ?, ?)').bind(me.email, 'owner', now).run();
  const range = () => {
    const to = isDay(url.searchParams.get('to')) ? url.searchParams.get('to') : riyadhDay();
    let from = isDay(url.searchParams.get('from')) ? url.searchParams.get('from') : addDays(to, -29);
    if (from > to) from = to;
    return [from, to];
  };

  if (path === 'me' && m === 'GET') {
    const row = await DB.prepare('SELECT * FROM admins WHERE email = ?').bind(me.email).first();
    return json({ email: me.email, owner: me.owner, name: row?.name || '', email_on: !!row?.email_on, tg_on: !!row?.tg_on,
      tg_linked: !!row?.tg_chat, telegram: !!env.TELEGRAM_BOT_TOKEN, mail: !!(env.MAIL_FROM && (env.EMAIL || env.RESEND_API_KEY)) });
  }
  if (path === 'stats' && m === 'GET') return json(await stats(DB, ...range()));
  if (path === 'book' && m === 'GET') return json(await book(DB, clip(url.searchParams.get('id'), 40), ...range()));

  if (path === 'feedback' && m === 'GET') {
    const all = url.searchParams.get('all') === '1';
    const r = await DB.prepare(`SELECT * FROM feedback ${all ? '' : 'WHERE read_at IS NULL'} ORDER BY id DESC LIMIT 200`).all();
    return json(r.results);
  }
  if (path === 'feedback/read' && m === 'POST') {
    await DB.prepare(body.unread ? 'UPDATE feedback SET read_at = NULL, read_by = NULL WHERE id = ?' : 'UPDATE feedback SET read_at = ?, read_by = ? WHERE id = ?')
      .bind(...(body.unread ? [body.id] : [now, me.email, body.id])).run();
    return json({ ok: true });
  }
  if (path === 'feedback/delete' && m === 'POST') {
    await DB.prepare('DELETE FROM feedback WHERE id = ?').bind(body.id).run();
    return json({ ok: true });
  }

  if (path === 'admins' && m === 'GET') {
    const r = await DB.prepare('SELECT email, name, added_by, added_at, email_on, tg_on, tg_chat IS NOT NULL AS tg_linked FROM admins ORDER BY added_at').all();
    const own = owners(env);
    return json(r.results.map(a => ({ ...a, owner: own.includes(a.email) })));
  }
  if (path === 'admins' && m === 'POST') {
    if (!me.owner) return json({ error: 'only an owner can add admins' }, 403);
    const email = String(body.email || '').trim().toLowerCase();
    if (!EMAIL.test(email)) return json({ error: 'not an email address' }, 400);
    await DB.prepare('INSERT INTO admins (email, name, added_by, added_at) VALUES (?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET name = excluded.name')
      .bind(email, clip(body.name, 60) || '', me.email, now).run();
    return json({ ok: true });
  }
  if (path === 'admins/remove' && m === 'POST') {
    if (!me.owner) return json({ error: 'only an owner can remove admins' }, 403);
    const email = String(body.email || '').toLowerCase();
    if (owners(env).includes(email)) return json({ error: 'owners are set in the Cloudflare settings (OWNER_EMAILS)' }, 400);
    await DB.prepare('DELETE FROM admins WHERE email = ?').bind(email).run();
    return json({ ok: true });
  }

  if (path === 'prefs' && m === 'POST') {
    await DB.prepare('UPDATE admins SET email_on = ?, tg_on = ?, name = COALESCE(?, name) WHERE email = ?')
      .bind(body.email_on ? 1 : 0, body.tg_on ? 1 : 0, body.name == null ? null : clip(body.name, 60), me.email).run();
    return json({ ok: true });
  }
  // Link Telegram: a one-time code, good for 15 minutes, that the bot matches when the admin presses Start.
  if (path === 'tg/link' && m === 'POST') {
    if (!env.TELEGRAM_BOT_TOKEN) return json({ error: 'TELEGRAM_BOT_TOKEN is not set' }, 400);
    const code = [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join('');
    await DB.prepare('UPDATE admins SET tg_code = ?, tg_code_exp = ? WHERE email = ?').bind(code, now + 900, me.email).run();
    const bot = await tg(env, 'getMe', {});
    // point the bot at this site (safe to repeat), so linking works without any manual webhook step
    if (env.TELEGRAM_WEBHOOK_SECRET) await tg(env, 'setWebhook', { url: `${url.origin}/api/tg`, secret_token: env.TELEGRAM_WEBHOOK_SECRET, allowed_updates: ['message'] });
    return json({ url: `https://t.me/${bot.username}?start=${code}` });
  }
  if (path === 'tg/unlink' && m === 'POST') {
    await DB.prepare('UPDATE admins SET tg_chat = NULL, tg_on = 0 WHERE email = ?').bind(me.email).run();
    return json({ ok: true });
  }
  if (path === 'summary/test' && m === 'POST') {
    const row = await DB.prepare('SELECT * FROM admins WHERE email = ?').bind(me.email).first();
    return json(await sendSummary(DB, env, url.origin, { ...row, email_on: body.via !== 'telegram' ? 1 : 0, tg_on: body.via !== 'email' ? row.tg_on : 0 }));
  }
  return json({ error: 'not found' }, 404);
}
