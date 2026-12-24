// The numbers behind /stats/. Every query reads the ev table over a range of Riyadh days.
import { addDays } from './db.js';

const span = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5) + 1;
export const prevRange = (from, to) => { const n = span(from, to); return [addDays(from, -n), addDays(from, -1)]; };

export async function headline(DB, from, to) {
  return DB.prepare(`SELECT
      COALESCE(SUM(CASE WHEN t = 'listen' THEN n END), 0) AS sec,
      COALESCE(SUM(t = 'complete'), 0) AS done, COALESCE(SUM(t = 'play'), 0) AS plays, COALESCE(SUM(t = 'search'), 0) AS searches,
      COUNT(DISTINCT vis) AS visitors,
      COUNT(DISTINCT CASE WHEN t = 'play' THEN vis END) AS listeners,
      COUNT(DISTINCT CASE WHEN t = 'view' AND n > 0 THEN vis END) AS ret
    FROM ev WHERE day BETWEEN ? AND ?`).bind(from, to).first();
}

export async function books(DB, from, to, limit = 100) {
  const [pf, pt] = prevRange(from, to);
  const q = `SELECT book, COALESCE(SUM(CASE WHEN t = 'listen' THEN n END), 0) AS sec, SUM(t = 'play') AS plays, SUM(t = 'complete') AS done,
      COUNT(DISTINCT CASE WHEN t IN ('play', 'listen') THEN vis END) AS listeners
    FROM ev WHERE day BETWEEN ? AND ? AND book IS NOT NULL AND t IN ('play', 'listen', 'complete') GROUP BY book`;
  const [now, before] = await DB.batch([DB.prepare(q + ' ORDER BY sec DESC, plays DESC LIMIT ?').bind(from, to, limit), DB.prepare(q).bind(pf, pt)]);
  const prev = Object.fromEntries(before.results.map(r => [r.book, r.sec]));
  return now.results.map(r => ({ ...r, prevSec: prev[r.book] || 0 }));
}

export async function stats(DB, from, to) {
  const [pf, pt] = prevRange(from, to), R = [from, to];
  const all = (sql, ...extra) => DB.prepare(sql).bind(...R, ...extra);
  const [daily, lessons, searches, zero, sources, entries, playFrom, features, devices, countries, unread] = await DB.batch([
    all(`SELECT day, COALESCE(SUM(CASE WHEN t = 'listen' THEN n END), 0) AS sec, COUNT(DISTINCT vis) AS visitors, SUM(t = 'play') AS plays
         FROM ev WHERE day BETWEEN ? AND ? GROUP BY day ORDER BY day`),
    all(`SELECT vid, book, num, COALESCE(SUM(CASE WHEN t = 'listen' THEN n END), 0) AS sec, COUNT(DISTINCT vis) AS listeners, SUM(t = 'complete') AS done
         FROM ev WHERE day BETWEEN ? AND ? AND vid IS NOT NULL AND t IN ('play', 'listen', 'complete') GROUP BY vid ORDER BY sec DESC LIMIT 20`),
    all(`SELECT v AS q, COUNT(*) AS c, MAX(n) AS results FROM ev WHERE day BETWEEN ? AND ? AND t = 'search' AND v IS NOT NULL
         GROUP BY v ORDER BY c DESC LIMIT 30`),
    all(`SELECT v AS q, COUNT(*) AS c, MAX(day) AS last FROM ev WHERE day BETWEEN ? AND ? AND t = 'search' AND n = 0 AND v IS NOT NULL
         GROUP BY v ORDER BY c DESC LIMIT 30`),
    all(`SELECT ref AS k, COUNT(DISTINCT ses) AS c FROM ev WHERE day BETWEEN ? AND ? AND t = 'view' AND ref IS NOT NULL GROUP BY ref ORDER BY c DESC`),
    all(`SELECT page AS k, COUNT(*) AS c FROM ev WHERE day BETWEEN ? AND ? AND t = 'view' AND ref IS NOT NULL GROUP BY page ORDER BY c DESC`),
    all(`SELECT k, COUNT(*) AS c FROM ev WHERE day BETWEEN ? AND ? AND t = 'play' GROUP BY k ORDER BY c DESC`),
    all(`SELECT t, k, v, COUNT(*) AS c, COUNT(DISTINCT vis) AS u FROM ev WHERE day BETWEEN ? AND ? AND t IN ('mode', 'filter', 'install', 'pick')
         GROUP BY t, k, v ORDER BY c DESC LIMIT 80`),
    all(`SELECT dev AS k, COUNT(DISTINCT vis) AS c FROM ev WHERE day BETWEEN ? AND ? GROUP BY dev ORDER BY c DESC`),
    all(`SELECT cc AS k, COUNT(DISTINCT vis) AS c FROM ev WHERE day BETWEEN ? AND ? AND cc IS NOT NULL GROUP BY cc ORDER BY c DESC LIMIT 12`),
    DB.prepare('SELECT COUNT(*) AS c FROM feedback WHERE read_at IS NULL')
  ]);
  const [head, prev, bookRows] = await Promise.all([headline(DB, from, to), headline(DB, pf, pt), books(DB, from, to)]);
  const r = x => x.results;
  return {
    from, to, prevFrom: pf, prevTo: pt, head, prev, books: bookRows,
    daily: r(daily), lessons: r(lessons), searches: r(searches), zero: r(zero), sources: r(sources), entries: r(entries),
    playFrom: r(playFrom), features: r(features), devices: r(devices), countries: r(countries), unread: unread.results[0].c
  };
}

// One book, lesson by lesson: how many people reached each lesson, how far they got, and how many finished it.
export async function book(DB, id, from, to) {
  const [rows, reach] = await DB.batch([
    DB.prepare(`SELECT vid, num, COUNT(DISTINCT vis) AS listeners, SUM(t = 'complete') AS done, COALESCE(SUM(CASE WHEN t = 'listen' THEN n END), 0) AS sec
      FROM ev WHERE book = ? AND day BETWEEN ? AND ? AND vid IS NOT NULL AND t IN ('play', 'listen', 'complete') GROUP BY vid`).bind(id, from, to),
    DB.prepare(`SELECT vid, AVG(mp) AS reach FROM (SELECT vid, vis, MAX(pos) AS mp FROM ev
      WHERE book = ? AND day BETWEEN ? AND ? AND t = 'listen' AND pos IS NOT NULL GROUP BY vid, vis) GROUP BY vid`).bind(id, from, to)
  ]);
  const rc = Object.fromEntries(reach.results.map(r => [r.vid, r.reach]));
  return { book: id, from, to, lessons: rows.results.map(r => ({ ...r, reach: rc[r.vid] ?? null })) };
}
