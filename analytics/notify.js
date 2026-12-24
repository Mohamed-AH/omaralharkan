// The weekly summary, and the two ways it goes out: Telegram (a bot the site owns) and email.
import { headline, books, prevRange } from './stats.js';
import { addDays, riyadhDay } from './db.js';

const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const grp = n => AR(Math.round(n).toLocaleString('en-US')).replace(/,/g, '٬');
const hours = s => (s >= 36000 ? grp(s / 3600) : AR((s / 3600).toFixed(1)).replace('.', '٫'));
const change = (a, b) => (!b ? '' : ` (${a >= b ? '+' : '−'}${AR(Math.round(Math.abs(a - b) / b * 100))}٪)`);

export async function tg(env, method, body) {
  if (!env.TELEGRAM_BOT_TOKEN) throw new Error('TELEGRAM_BOT_TOKEN is not set');
  const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  const j = await r.json().catch(() => ({}));
  if (!j.ok) throw new Error(`Telegram ${method}: ${j.description || r.status}`);
  return j.result;
}

// Email goes through Cloudflare Email Service when an EMAIL binding is set, otherwise through Resend (RESEND_API_KEY).
export async function mail(env, to, subject, text, html) {
  const from = env.MAIL_FROM;
  if (!from) throw new Error('MAIL_FROM is not set');
  if (env.EMAIL && env.EMAIL.send) return env.EMAIL.send({ to, from, subject, text, html });
  if (!env.RESEND_API_KEY) throw new Error('No email sender: add an EMAIL binding or RESEND_API_KEY');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject, text, html })
  });
  if (!r.ok) throw new Error(`Resend: ${r.status} ${await r.text()}`);
}

async function titles(env, origin) {
  try {
    const r = env.ASSETS ? await env.ASSETS.fetch(new Request(origin + '/data/catalog.json')) : await fetch(origin + '/data/catalog.json');
    return Object.fromEntries((await r.json()).books.map(b => [b.id, b.title]));
  } catch { return {}; }
}

// The last 7 full days against the 7 before them.
export async function summary(DB, env, origin) {
  const to = addDays(riyadhDay(), -1), from = addDays(to, -6), [pf, pt] = prevRange(from, to);
  const [h, p, top, zero, unread, names] = await Promise.all([
    headline(DB, from, to), headline(DB, pf, pt), books(DB, from, to, 3),
    DB.prepare(`SELECT v AS q, COUNT(*) AS c FROM ev WHERE day BETWEEN ? AND ? AND t = 'search' AND n = 0 AND v IS NOT NULL GROUP BY v ORDER BY c DESC LIMIT 3`).bind(from, to).all(),
    DB.prepare('SELECT COUNT(*) AS c FROM feedback WHERE read_at IS NULL').first(),
    titles(env, origin)
  ]);
  const lines = [
    `ملخص الأسبوع (${AR(from)} إلى ${AR(to)})`, '',
    `ساعات الاستماع: ${hours(h.sec)}${change(h.sec, p.sec)}`,
    `المستمعون: ${grp(h.listeners)}${change(h.listeners, p.listeners)}`,
    `الدروس المكتملة: ${grp(h.done)}${change(h.done, p.done)}`,
    `الزوار: ${grp(h.visitors)}، منهم ${grp(h.ret)} عائدون`,
    `عمليات البحث: ${grp(h.searches)}`
  ];
  if (top.length) lines.push('', 'الأكثر استماعاً:', ...top.map((b, i) => `${AR(i + 1)}. ${names[b.book] || b.book}: ${hours(b.sec)} ساعة`));
  if (zero.results.length) lines.push('', 'بحث لم يجد نتائج:', ...zero.results.map(z => `«${z.q}» (${AR(z.c)})`));
  if (unread && unread.c) lines.push('', `رسائل جديدة من الزوار: ${AR(unread.c)}`);
  lines.push('', `التفاصيل: ${origin}/stats/`);
  return { subject: `ملخص الأسبوع: ${hours(h.sec)} ساعة استماع`, text: lines.join('\n') };
}

const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
export const asHtml = text => `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;font-size:15px;line-height:1.8;color:#1C1F1A">${esc(text).replace(/\n/g, '<br>')}</div>`;

// Send to every admin who turned it on. Returns how many messages went out and any errors.
export async function sendSummary(DB, env, origin, only) {
  const s = await summary(DB, env, origin);
  const list = only ? [only] : (await DB.prepare('SELECT * FROM admins WHERE email_on = 1 OR tg_on = 1').all()).results;
  let sent = 0; const errors = [];
  for (const a of list) {
    if (a.email_on) try { await mail(env, a.email, s.subject, s.text, asHtml(s.text)); sent++; } catch (e) { errors.push(`${a.email}: ${e.message}`); }
    if (a.tg_on && a.tg_chat) try { await tg(env, 'sendMessage', { chat_id: a.tg_chat, text: s.text, disable_web_page_preview: true }); sent++; } catch (e) { errors.push(`telegram ${a.email}: ${e.message}`); }
  }
  return { sent, errors };
}
