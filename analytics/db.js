// The analytics store: one D1 database bound to the Pages project as DB. Tables are made on first use,
// so a new database needs no migration step.
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS ev (
    ts INTEGER NOT NULL, day TEXT NOT NULL, t TEXT NOT NULL, vis TEXT, ses TEXT,
    page TEXT, book TEXT, vid TEXT, num INTEGER, k TEXT, v TEXT, n REAL, pos REAL,
    ref TEXT, dev TEXT, cc TEXT)`,
  'CREATE INDEX IF NOT EXISTS ev_day_t ON ev(day, t)',
  'CREATE INDEX IF NOT EXISTS ev_book ON ev(book, day)',
  `CREATE TABLE IF NOT EXISTS admins (
    email TEXT PRIMARY KEY, name TEXT, added_by TEXT, added_at INTEGER,
    email_on INTEGER DEFAULT 1, tg_on INTEGER DEFAULT 0, tg_chat TEXT, tg_code TEXT, tg_code_exp INTEGER)`,
  `CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, page TEXT, rating INTEGER, msg TEXT,
    dev TEXT, cc TEXT, read_by TEXT, read_at INTEGER)`,
  'CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)'
];
let ready = null;
export function db(env) {
  if (!env.DB) throw new Response('The DB binding is missing', { status: 503 });
  if (!ready) ready = env.DB.batch(SCHEMA.map(s => env.DB.prepare(s))).catch(e => { ready = null; throw e; });
  return ready.then(() => env.DB);
}

// Days are counted in Riyadh time (UTC+3, no daylight saving), so "today" matches the Sheikh's day.
export const riyadhDay = (ms = Date.now()) => new Date(ms + 3 * 3600e3).toISOString().slice(0, 10);
export const addDays = (day, n) => new Date(Date.parse(day + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
export const isDay = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));

export const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
});
export const clip = (s, n) => (s == null ? null : String(s).slice(0, n));
