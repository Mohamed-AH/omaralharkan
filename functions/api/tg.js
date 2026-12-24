// POST /api/tg: the Telegram bot's webhook. Its one job is to link an admin's chat after they press «Link Telegram».
import { db } from '../../analytics/db.js';
import { tg } from '../../analytics/notify.js';

export async function onRequestPost({ request, env }) {
  if (!env.TELEGRAM_WEBHOOK_SECRET || request.headers.get('X-Telegram-Bot-Api-Secret-Token') !== env.TELEGRAM_WEBHOOK_SECRET)
    return new Response(null, { status: 403 });
  const u = await request.json().catch(() => null), msg = u && u.message;
  if (!msg || !msg.chat || msg.chat.type !== 'private') return new Response(null, { status: 200 });
  const code = (String(msg.text || '').match(/^\/start\s+([0-9a-f]{24})$/) || [])[1];
  const DB = await db(env);
  let reply = 'هذا البوت خاص بمشرفي الموقع، ويرسل ملخص الإحصاءات الأسبوعي.';
  if (code) {
    const a = await DB.prepare('SELECT email FROM admins WHERE tg_code = ? AND tg_code_exp > ?').bind(code, Math.floor(Date.now() / 1000)).first();
    if (a) {
      await DB.prepare('UPDATE admins SET tg_chat = ?, tg_on = 1, tg_code = NULL, tg_code_exp = NULL WHERE email = ?').bind(String(msg.chat.id), a.email).run();
      reply = 'تم الربط. سيصلك ملخص الإحصاءات هنا كل جمعة.';
    } else reply = 'انتهت صلاحية رابط الربط. افتح صفحة الإحصاءات واضغط «ربط تيليجرام» مرة أخرى.';
  }
  await tg(env, 'sendMessage', { chat_id: msg.chat.id, text: reply }).catch(() => {});
  return new Response(null, { status: 200 });
}
