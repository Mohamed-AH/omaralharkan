'use strict';
/* دروس الشيخ عمر الحركان — the whole site in one file: catalog, routes, search and the player. */
const $ = (s, el = document) => el.querySelector(s);
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return AR(h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`); };
// Arabic counted nouns follow the last two digits: ١٠٠ درس، ١٠٣ دروس، ١١١ درساً
const count = (n, one, two, few, many, sing) => { const r = n % 100; return n === 1 ? one : n === 2 ? two : r === 0 || r === 1 || r === 2 ? `${AR(n)} ${sing}` : r <= 10 ? `${AR(n)} ${few}` : `${AR(n)} ${many}`; };
const dars = n => count(n, 'درس واحد', 'درسان', 'دروس', 'درساً', 'درس');
const mins = s => s ? (s < 3600 ? count(Math.max(1, Math.round(s / 60)), 'دقيقة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة') : fmt(s)) : '';
const hyear = iso => { if (!iso) return ''; try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', { year: 'numeric' }).format(new Date(iso + 'T12:00:00')); } catch { return AR(iso.slice(0, 4)); } };
const hijri = iso => { if (!iso) return ''; try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(iso + 'T12:00:00')); } catch { return AR(iso); } };
const norm = s => String(s || '').replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
  .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toLowerCase();
const I = {
  scn: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5"/><path d="M14 15l4-4" stroke-linecap="round"/></svg>',
  play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l11-7z"/></svg>',
  pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>',
  find: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'
};

/* ---------- saved state (this browser only) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('so:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('so:' + k, JSON.stringify(v)); } catch { } }
};
let resume = store.get('resume', {});          // video id -> seconds
let heard = new Set(store.get('heard', []));   // finished video ids
let recent = store.get('recent', []);          // [{v, b, e}] newest first: what is being listened to
let speed = store.get('speed', 1);
const lastVisit = store.get('visit', '');
const saveHeard = () => store.set('heard', [...heard]);

/* ---------- anonymous statistics: what visitors find useful (read by the site's admins on /stats/) ----------
   No cookies and nothing personal: a random visitor id that this browser replaces every 30 days, a session id that
   ends with the tab, and the kind of device. Nothing is sent when the browser asks sites not to track. */
const stat = (() => {
  const off = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  const rnd = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
  const today = new Date().toISOString().slice(0, 10);
  let id = store.get('sid', null);
  if (!id || !(id.exp > Date.now())) { id = { v: rnd(8), exp: Date.now() + 30 * 864e5 }; store.set('sid', id); }
  const first = store.get('first', today); store.set('first', first);
  let ses; try { ses = sessionStorage.getItem('so:ses'); if (!ses) { ses = Math.random().toString(36).slice(2, 10); sessionStorage.setItem('so:ses', ses); } } catch { ses = Math.random().toString(36).slice(2, 10); }
  const app = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const dev = (coarse ? (Math.min(screen.width, screen.height) < 600 ? 'm' : 't') : 'd') + (app ? '-app' : '');
  const source = () => {
    const u = new URLSearchParams(location.search).get('utm_source'); if (u) return u.toLowerCase().slice(0, 24);
    let h = ''; try { h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\.|^m\./, '') : ''; } catch { }
    if (!h) return app ? 'app' : 'direct';
    if (h === location.hostname) return null;
    const known = [[/youtube\.com$|youtu\.be$/, 'youtube'], [/whatsapp|wa\.me$/, 'whatsapp'], [/^t\.me$|telegram/, 'telegram'], [/google\./, 'google'],
      [/bing\.com$/, 'bing'], [/^t\.co$|^x\.com$|twitter\.com$/, 'x'], [/facebook\.com$|fb\.com$|fb\.me$/, 'facebook'], [/instagram\.com$/, 'instagram'], [/snapchat\.com$/, 'snapchat']];
    for (const [re, k] of known) if (re.test(h)) return k;
    return h.slice(0, 24);
  };
  const q = []; let timer = null, lastPath = null, entry = true, lastSearch = '', searchT = null;
  function flush(beacon) {
    clearTimeout(timer); timer = null; if (!q.length) return;
    const body = JSON.stringify({ v: id.v, s: ses, d: dev, e: q.splice(0, 30) });
    if (beacon && navigator.sendBeacon) navigator.sendBeacon('/api/e', new Blob([body], { type: 'text/plain' }));
    else fetch('/api/e', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => { });
    if (q.length) flush(beacon);
  }
  function track(t, o) { if (off) return; q.push({ t, ...o }); if (q.length >= 20) flush(); else if (!timer) timer = setTimeout(flush, 10000); }
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { listenFlush(); flush(true); } });
  addEventListener('pagehide', () => { listenFlush(); flush(true); });
  addEventListener('appinstalled', () => track('install', { k: 'installed' }));
  // a page seen: once per address (changing a filter on the same page is a «filter», not a new view)
  function view(page, book) {
    if (location.pathname === lastPath) return; lastPath = location.pathname;
    const o = { page, book, n: Math.round((Date.parse(today) - Date.parse(first)) / 864e5) };
    let isEntry = entry; entry = false;
    try { if (sessionStorage.getItem('so:in')) isEntry = false; else sessionStorage.setItem('so:in', '1'); } catch { }
    if (isEntry) { o.ref = source(); if (app) track('install', { k: 'opened' }); }
    track('view', o);
  }
  // a search, once the visitor stops typing for a moment
  function search(text, results, book) {
    const v = norm(text).trim().replace(/\s+/g, ' ').slice(0, 80); if (v.length < 2) return;
    clearTimeout(searchT);
    searchT = setTimeout(() => { if (v === lastSearch) return; lastSearch = v; track('search', { v, n: results, book }); }, 1500);
  }
  // listening time: counted only while the player is playing, sent every 5 minutes and when it stops
  let L = null;
  function listenTick(x, t, d) {
    const now = Date.now();
    if (!L || L.vid !== x.l[0]) { listenFlush(); L = { vid: x.l[0], book: x.b.id, num: x.l[1], sec: 0, last: now, t, d }; return; }
    L.sec += Math.min(70, (now - L.last) / 1000); L.last = now; L.t = t; L.d = d;
    if (L.sec >= 300) listenFlush(true);
  }
  function listenFlush(keep) {
    if (L && L.sec >= 1) track('listen', { vid: L.vid, book: L.book, num: L.num, n: Math.round(L.sec), pos: L.d ? Math.min(1, L.t / L.d) : null, v: String(speed) });
    if (keep && L) L.sec = 0; else L = null;
  }
  return { track, view, search, listenTick, listenFlush };
})();
let playFrom = 'list';  // where the next play() was started from: list, resume, latest, continue, search, scenes, next, auto

/* ---------- catalog ---------- */
let C, BOOK = {}, VID = {}, SCN = {};  // SCN: video id -> [[start second, scene title], …] (built from visuals/)
const title = (l) => l[2] || `الدرس ${AR(l[1])}`;
function index() {
  for (const b of C.books) {
    BOOK[b.id] = b;
    b.exps.forEach((e, ei) => e.lessons.forEach((l, li) => { VID[l[0]] = { b, ei, li, l }; }));
    b.norm = norm(b.title);
  }
}
const isNew = l => l[4] && lastVisit && l[4] > lastVisit;

/* ---------- views ---------- */
const main = $('#main'), heroSlot = $('#heroSlot');
function setHero(html) { heroSlot.innerHTML = html; }
function current() {  // the newest thing being listened to that is not finished
  for (const r of recent) { const x = VID[r.v]; if (x && !heard.has(r.v)) return x; }
  return null;
}
function contCard(x, big) {
  const l = x.l, at = resume[l[0]] || 0, p = l[3] ? Math.min(100, at / l[3] * 100) : 0;
  return `<button type="button" class="cont rise" style="animation-delay:.35s" data-play="${l[0]}">
    <div class="row"><span class="play">${I.play}</span><div style="min-width:0">
      <div class="k">${big ? 'أكمل من حيث توقفت' : 'تابع'}</div>
      <div class="t">${esc(x.b.title)}، الدرس ${AR(l[1])}</div>
      <div class="s">${esc(title(l))}${l[3] && at ? `، بقي ${mins(l[3] - at)}` : ''}</div></div></div>
    <div class="bar"><i style="width:${p.toFixed(1)}%"></i></div></button>`;
}
const hasScn = b => b.exps.some(e => e.lessons.some(l => SCN[l[0]]));
function bookCard(b, i) {
  const all = b.exps[0].lessons, done = all.filter(l => heard.has(l[0])).length;
  return `<a class="card rise" style="animation-delay:${(.1 + i * .05).toFixed(2)}s" href="/book/${b.id}/">
    <span class="c">${esc(b.cat)}${hasScn(b) ? `<span class="scb">${I.scn} بالمشاهد</span>` : ''}</span><span class="t">${esc(b.title)}</span>
    ${done ? `<span class="bar"><i style="width:${(done / all.length * 100).toFixed(1)}%"></i></span>` : ''}
    <span class="m"><span>${dars(b.count)}</span><span class="${b.ongoing ? 'on' : ''}">${b.ongoing ? 'يُشرح الآن' : 'آخر درس ' + hyear(b.last)}</span></span></a>`;
}

// The series with animated scenes, chosen from the data: the book explanation with the most lessons that have scenes.
function featured() {
  let best = null;
  for (const b of C.books) b.exps.forEach((e, ei) => {
    const ls = e.lessons.filter(l => SCN[l[0]]);
    if (ls.length && (!best || ls.length > best.ls.length)) best = { b, ei, ls };
  });
  if (best) best.next = best.ls.find(l => !heard.has(l[0])) || best.ls[0];
  return best;
}
const BOARD = `<svg class="board" viewBox="0 0 96 120" aria-hidden="true"><rect x="2" y="2" width="92" height="116" rx="12" fill="#f2e9d6"/>
  <rect x="10" y="10" width="76" height="44" rx="4" fill="#fbfbf6" stroke="#d8d2c4" stroke-width="2"/>
  <path class="ln" d="M74 24H40" stroke="#cf2638"/><path class="ln l2" d="M74 38H52" stroke="#1c5cc4"/><path class="ln l3" d="M46 38H24" stroke="#cf2638"/>
  <rect x="22" y="50" width="52" height="11" rx="5.5" fill="#7b1e2c"/>
  <path class="ln l4" d="M76 78H20" stroke="#1e2b47" opacity=".55"/><path class="ln l5" d="M70 92H26" stroke="#1e2b47" opacity=".55"/><path class="ln l6" d="M64 104H32" stroke="#7b1e2c" opacity=".8"/></svg>`;
function scnHero(f) {
  const n = f.ls.length, all = f.b.exps[f.ei].lessons.length;
  return `<div class="scn-hero rise" style="animation-delay:.35s">${BOARD}
    <div class="tx"><div class="k">جديد · بالمشاهد</div><div class="t">${esc(f.b.title)}</div>
      <div class="s">${n === all ? (n > 2 ? `${AR(n)} ${n <= 10 ? 'دروس' : 'درساً'} ` : dars(n) + ' ') : `${dars(n)} من الشرح `}تُرسم فيها كلمات الشيخ على السبورة وأنت تستمع، مشهداً مشهداً.</div>
      <div class="act"><button class="go" type="button" data-scn-at="${f.next[0]}">${I.play} ${f.next === f.ls[0] && !resume[f.next[0]] ? 'ابدأ' : 'تابع'} ${esc(title(f.next))}</button>
      <a href="${bookUrl(f.b.id, f.ei)}">كل الدروس ←</a></div></div></div>`;
}
// The library at a glance, counted from the catalog (rebuilt daily), so it grows with every new lesson.
const tamyiz = (n, few, many, sing) => { const r = n % 100; return r <= 2 ? sing : r <= 10 ? few : many; };
const grp = n => AR(n.toLocaleString('en-US')).replace(/,/g, '٬');
function stats() {
  const ls = C.books.flatMap(b => b.exps.flatMap(e => e.lessons)), hrs = Math.floor(ls.reduce((s, l) => s + (l[3] || 0), 0) / 3600);
  const f = (n, w) => `<span><b>${grp(n)}</b> ${w}</span>`;
  return `<div class="stats rise" style="animation-delay:.3s"><a href="/lessons/">${f(ls.length, tamyiz(ls.length, 'دروس', 'درساً', 'درس'))}</a>
    ${f(hrs, tamyiz(hrs, 'ساعات', 'ساعة', 'ساعة'))}${f(C.books.length, tamyiz(C.books.length, 'شروح وسلاسل', 'شرحاً وسلسلة', 'شرح وسلسلة'))}</div>`;
}
let catFilter = 'الكل', bookSort = 'cat', bookStatus = 'all';
function home() {
  const x = current(), feat = featured();
  setHero(`<div class="hero"><div class="who">
      <small class="rise">دروس فضيلة الشيخ</small>
      <h1 class="rise" style="animation-delay:.12s">عمر بن حَمَد الحَرْكان</h1>
      <div class="line draw" aria-hidden="true"></div>
      <p class="rise" style="animation-delay:.25s">شروح المتون العلمية مرتبة كتاباً كتاباً؛ تستمع، وتكمل من حيث توقفت.</p>
      ${stats()}</div>
    ${x ? contCard(x, true) : feat ? scnHero(feat) : ''}</div>`);
  const nl = VID[C.latest[0]?.[0]];
  const cats = ['الكل', ...C.cats.map(c => c.name)];
  let books = C.books.filter(b => (catFilter === 'الكل' || b.cat === catFilter) && (bookStatus === 'all' || (bookStatus === 'on') === b.ongoing));
  if (bookSort === 'count') books = [...books].sort((a, b) => b.count - a.count);
  if (bookSort === 'last') books = [...books].sort((a, b) => (b.last || '').localeCompare(a.last || ''));
  if (bookSort === 'abc') books = [...books].sort((a, b) => a.title.replace(/^(ال|كتاب |التعليق على )/g, '').localeCompare(b.title.replace(/^(ال|كتاب |التعليق على )/g, ''), 'ar'));
  const big = books.filter(b => b.count >= 10), small = books.filter(b => b.count < 10);
  const ongoing = C.books.filter(b => b.ongoing);
  main.innerHTML = `
    <div id="dj-live"></div>
    ${nl ? `<div class="strip rise" style="animation-delay:.45s"><span class="k">${nl.l[4] === C.updated ? 'جديد اليوم' : 'أحدث درس'}</span>
      <a class="t" href="/book/${nl.b.id}/">${esc(nl.b.title)}: ${esc(title(nl.l))}</a><span class="d">${hijri(nl.l[4])}، ${mins(nl.l[3])}</span>
      <button class="go" type="button" data-play="${nl.l[0]}">استمع ←</button></div>` : ''}
    ${x && feat && !feat.ls.every(l => heard.has(l[0])) ? `<div class="strip scn-strip rise" style="animation-delay:.5s"><span class="k">${I.scn} بالمشاهد</span>
      <a class="t" href="${bookUrl(feat.b.id, feat.ei)}">${esc(feat.b.title)}: ${dars(feat.ls.length)} مرسومة مشهداً مشهداً</a>
      <button class="go" type="button" data-scn-at="${feat.next[0]}">شاهد ←</button></div>` : ''}
    ${catFilter === 'الكل' ? `<section class="block"><div class="head"><div><h2>يُشرح الآن</h2><div class="n">شروح قائمة تُضاف إليها الدروس</div></div></div>
      <div class="grid">${ongoing.map(bookCard).join('')}</div></section>` : ''}
    <section class="block" id="all"><div class="head"><div><h2>الشروح</h2><div class="n">${AR(books.length)} من ${AR(C.books.length)} شرحاً وسلسلة</div></div>
      <div class="chips" role="group" aria-label="الفن">${cats.map(c => `<button class="chip" type="button" data-cat="${esc(c)}" aria-pressed="${c === catFilter}">${esc(c)}</button>`).join('')}</div></div>
      <div class="filters" style="padding:0 0 18px">
        <label class="fl"><span>الترتيب</span><select id="bsort">${[['cat', 'حسب الفن'], ['count', 'الأكثر دروساً'], ['last', 'آخر درس أولاً'], ['abc', 'أبجدياً']].map(([v, t]) => `<option value="${v}"${v === bookSort ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
        <label class="fl"><span>الحالة</span><select id="bstat">${[['all', 'الكل'], ['on', 'يُشرح الآن'], ['done', 'شروح سابقة']].map(([v, t]) => `<option value="${v}"${v === bookStatus ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
        <a class="btn" href="/lessons/" style="display:inline-flex;align-items:center;text-decoration:none;align-self:end">تصفّح كل الدروس ←</a>
      </div>
      <div class="grid">${big.map(bookCard).join('') || '<p class="empty">لا توجد شروح بهذه التصفية</p>'}</div>
      ${small.length ? `<h3 style="font-family:var(--f-title);font-size:24px;margin:40px 0 8px">رسائل ودروس قصيرة</h3>
        <ul class="small-list">${small.map(b => `<li><a href="/book/${b.id}/"><span>${esc(b.title)}</span><span>${dars(b.count)}</span></a></li>`).join('')}</ul>` : ''}
    </section>`;
}

/* ---------- lesson lists: search, filters, sort and pages, all kept in the address (?q=&sort=&page=…) ---------- */
const Q = () => Object.fromEntries(new URLSearchParams(location.search));
function setQ(patch, push) {
  const p = { ...Q(), ...patch };
  if (!('page' in patch)) delete p.page;
  for (const k of Object.keys(p)) if (p[k] === '' || p[k] == null || p[k] === 'all') delete p[k];
  const qs = new URLSearchParams(p).toString();
  const url = location.pathname + (qs ? '?' + qs : '');
  setTimeout(() => go(url, !push, true));  // after the current change/blur events finish
}
const HY = new Map();
const hYear = iso => { if (!iso) return 0; const y = iso.slice(0, 7); if (!HY.has(y)) { let v = 0; try { v = +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { year: 'numeric' }).format(new Date(iso + 'T12:00:00')).replace(/\D/g, ''); } catch { } HY.set(y, v); } return HY.get(y); };
const LENS = { s: ['أقل من ٢٠ دقيقة', 0, 1200], m: ['٢٠–٤٥ دقيقة', 1200, 2700], l: ['أكثر من ٤٥ دقيقة', 2700, 1e9] };
const STS = { scn: 'بالمشاهد', unheard: 'لم أسمعه', progress: 'بدأته ولم أكمله', heard: 'سمعته', new: 'جديد منذ آخر زيارة' };
function applyFilters(rows, q) {
  if (q.q) { const ws = norm(q.q).trim().split(/\s+/).filter(Boolean);
    rows = rows.filter(r => { const t = r.n || (r.n = norm(title(r.l) + ' ' + r.b.title + ' ' + r.l[1])); return ws.every(w => t.includes(w)); }); }
  if (q.cat) rows = rows.filter(r => r.b.cat === q.cat);
  if (q.book) rows = rows.filter(r => r.b.id === q.book);
  if (q.year) rows = rows.filter(r => String(hYear(r.l[4])) === q.year);
  if (q.len && LENS[q.len]) { const [, a, z] = LENS[q.len]; rows = rows.filter(r => r.l[3] >= a && r.l[3] < z); }
  if (q.st === 'scn') rows = rows.filter(r => SCN[r.l[0]]);
  if (q.st === 'unheard') rows = rows.filter(r => !heard.has(r.l[0]));
  if (q.st === 'heard') rows = rows.filter(r => heard.has(r.l[0]));
  if (q.st === 'progress') rows = rows.filter(r => !heard.has(r.l[0]) && resume[r.l[0]]);
  if (q.st === 'new') rows = rows.filter(r => isNew(r.l));
  return rows;
}
const SORTS = {
  num: ['بترتيب الدروس', (a, b) => a.i - b.i], numd: ['بترتيب الدروس، من الآخر', (a, b) => b.i - a.i],
  new: ['الأحدث أولاً', (a, b) => (b.l[4] || '').localeCompare(a.l[4] || '') || b.i - a.i], old: ['الأقدم أولاً', (a, b) => (a.l[4] || '').localeCompare(b.l[4] || '') || a.i - b.i],
  long: ['الأطول أولاً', (a, b) => b.l[3] - a.l[3]], short: ['الأقصر أولاً', (a, b) => a.l[3] - b.l[3]]
};
const sel = (name, label, opts, val) => `<label class="fl"><span>${label}</span><select data-q="${name}">${opts.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(val ?? '') ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
let fopen = innerWidth > 640;
const fbox = (q, inner) => { const n = ['cat', 'book', 'sort', 'st', 'len', 'year'].filter(k => q[k]).length;
  return `<details class="fbox"${fopen ? ' open' : ''}><summary>التصفية والترتيب${n ? ` (${AR(n)})` : ''}</summary><div class="fgrid">${inner}</div></details>`; };
document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('fbox')) fopen = e.target.open; }, true);
function pager(total, page, per) {
  const n = Math.ceil(total / per); if (n <= 1) return '';
  const nums = [...new Set([1, 2, page - 1, page, page + 1, n - 1, n].filter(x => x >= 1 && x <= n))].sort((a, b) => a - b);
  let out = '', prev = 0;
  for (const x of nums) { if (x - prev > 1) out += '<span class="gap">…</span>'; out += x === page ? `<span class="pg on" aria-current="page">${AR(x)}</span>` : `<button class="pg" type="button" data-page="${x}" aria-label="الصفحة ${AR(x)}">${AR(x)}</button>`; prev = x; }
  return `<nav class="pager" aria-label="الصفحات">
    <button class="pg w" type="button" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>السابق</button>${out}
    <button class="pg w" type="button" data-page="${page + 1}" ${page >= n ? 'disabled' : ''}>التالي</button></nav>`;
}
function lessonRow(r, opts) {
  const l = r.l, at = resume[l[0]], h = heard.has(l[0]);
  const st = [opts.book ? `<a class="bk" href="/book/${r.b.id}/">${esc(r.b.title)}</a>` : '', `<span class="nw">${hijri(l[4])}</span>`, h ? 'سمعته' : at ? `<span class="g">توقفت عند ${fmt(at)}</span>` : '', isNew(l) ? '<span class="g">جديد</span>' : ''].filter(Boolean).join('، ');
  const sc = SCN[l[0]];
  return `<li class="lesson${l[0] === opts.now ? ' now' : ''}${h ? ' heard' : ''}${sc ? ' has-scn' : ''}"><span class="no">${AR(l[1])}</span>
    <span class="tx"><span class="tt">${opts.mark ? opts.mark(title(l)) : esc(title(l))}</span><span class="ss">${st}</span>
    ${sc && sc.length ? `<button class="sc" type="button" data-scenes="${l[0]}" aria-expanded="false">${I.scn} ${scnLabel(l[0])}<span class="ch" aria-hidden="true">▾</span></button>` : ''}</span>
    <span class="du">${mins(l[3])}</span>
    ${sc ? `<button class="wsc" type="button" data-scn-at="${l[0]}" aria-label="شاهد ${esc(title(l))} بالمشاهد">${I.play}<span>بالمشاهد</span></button>` : ''}
    <button class="pl" type="button" data-play="${l[0]}" aria-label="تشغيل ${esc(title(l))}">${I.play}</button></li>`;
}
const scnLabel = v => 'المشاهد (' + AR(SCN[v].length) + ')';
const sceneAt = (v, t) => { let k = -1; (SCN[v] || []).forEach((s, i) => { if (s[0] <= t + .5) k = i; }); return k; };
// the scene list under a lesson's row: chapters that start the lesson at that scene, with the scenes open
function chapters(li, vid) {
  const nx = li.nextElementSibling;
  if (nx && nx.classList.contains('chap')) { nx.remove(); li.querySelector('.sc').setAttribute('aria-expanded', false); return; }
  const at = cur && cur.l[0] === vid && yt && yt.getCurrentTime ? yt.getCurrentTime() : (resume[vid] || 0), on = at > 5 ? sceneAt(vid, at) : -1;
  li.insertAdjacentHTML('afterend', `<li class="chap"><div class="chap-h"><button class="btn go-scn" type="button" data-scn-at="${vid}">${I.play} شاهد الدرس بالمشاهد${at > 5 ? ' من حيث توقفت' : ''}</button></div>
    <ol>${SCN[vid].map(([c, t], i) => `<li><button type="button" data-scn-at="${vid}" data-at="${c}"${i === on ? ' aria-current="true"' : ''}><span class="i">${AR(i + 1)}</span><span class="t">${esc(t)}</span><span class="c">${fmt(c)}</span></button></li>`).join('')}</ol></li>`);
  li.querySelector('.sc').setAttribute('aria-expanded', true);
}
function activeChips(q, names) {
  const on = Object.keys(names).filter(k => q[k]);
  if (!on.length) return '';
  return `<div class="active">${on.map(k => `<button class="chip x" type="button" data-clear="${k}" aria-label="إزالة ${esc(names[k](q[k]))}">${esc(names[k](q[k]))} ✕</button>`).join('')}
    ${on.length > 1 ? '<button class="chip x" type="button" data-clear="*">مسح الكل</button>' : ''}</div>`;
}
const markWords = q => s => { let out = esc(s); for (const w of (q || '').trim().split(/\s+/)) if (w.length > 1) out = out.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), m => `<mark>${m}</mark>`); return out; };
function keepFocus(fn) { const a = document.activeElement, id = a && a.id, pos = a && a.selectionStart; fn(); if (id) { const n = document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch { } } } }

// A book whose lessons have scenes says so first, with one button to start watching.
function scnCall(lessons, q) {
  const ls = lessons.filter(l => SCN[l[0]]); if (!ls.length || q.st === 'scn') return '';
  const one = ls.length === 1, l = ls.find(l => !heard.has(l[0])) || ls[0], n = SCN[l[0]].length;
  return `<div class="scn-call rise">
    <svg class="art" viewBox="0 0 64 80" aria-hidden="true"><rect x="2" y="2" width="60" height="76" rx="8" fill="#f2e9d6" stroke="#7b1e2c" stroke-width="2"/><rect x="9" y="9" width="46" height="26" rx="3" fill="#fbfbf6" stroke="#d8d2c4"/><path d="M15 18h22M15 25h30" stroke="#cf2638" stroke-width="2.4" stroke-linecap="round"/><path d="M41 18h8" stroke="#1c5cc4" stroke-width="2.4" stroke-linecap="round"/><rect x="16" y="37" width="32" height="7" rx="3.5" fill="#7b1e2c"/><path d="M14 54h36M18 62h28" stroke="#1e2b47" stroke-width="2" stroke-linecap="round" opacity=".6"/></svg>
    <div class="tx"><b>${one ? `${esc(title(l))} مشروحٌ بالمشاهد` : `${dars(ls.length)} من هذا الشرح بالمشاهد`}</b>
      <span>${one ? `${n ? count(n, 'مشهد واحد', 'مشهدان', 'مشاهد', 'مشهداً', 'مشهد') + ' ' : 'مشاهد '}مرسومة` : 'مشاهد مرسومة'} تكتب ما يشرحه الشيخ على السبورة وأنت تستمع، وتنتقل معه لحظةً بلحظة.</span></div>
    <div class="act"><button class="btn go-scn" type="button" data-scn-at="${l[0]}">${I.play} شاهد ${esc(title(l))} بالمشاهد</button>
      ${one ? '' : `<button class="btn" type="button" data-scn-only="1">اعرض الدروس التي فيها مشاهد</button>`}</div></div>`;
}
function bookPage(id, ei = 0) {
  const b = BOOK[id]; if (!b) return notFound();
  ei = Math.min(ei, b.exps.length - 1);
  const e = b.exps[ei], q = Q(), PER = 50;
  setHero(`<div class="sub-hero"><div style="display:flex;flex-wrap:wrap;gap:20px;justify-content:space-between;align-items:end">
    <div><div class="k rise">${esc(b.cat)}</div><h1 class="rise" style="animation-delay:.08s">${esc(b.title)}</h1>${b.author ? `<div class="a rise" style="animation-delay:.14s">${esc(b.author)}</div>` : ''}</div>
    ${b.exps.length > 1 ? `<nav class="tabs rise" aria-label="الشروح" style="animation-delay:.2s">${b.exps.map((x, i) =>
      `<a href="${bookUrl(id, i)}"${i === ei ? ' aria-current="page"' : ''}>${esc(x.label)} (${dars(x.lessons.length)})</a>`).join('')}</nav>` : ''}
  </div></div>`);
  const done = e.lessons.filter(l => heard.has(l[0])).length;
  let rows = applyFilters(e.lessons.map((l, i) => ({ l, b, i })), q);
  rows.sort(SORTS[q.sort] ? SORTS[q.sort][1] : SORTS.num[1]);
  if (q.q) stat.search(q.q, rows.length, id);
  const pages = Math.max(1, Math.ceil(rows.length / PER)), page = Math.min(Math.max(1, +q.page || 1), pages);
  const shown = rows.slice((page - 1) * PER, page * PER);
  const cur = current(), now = cur && cur.b === b ? cur.l[0] : null;
  const firstUnheard = e.lessons.find(l => !heard.has(l[0]));
  const years = [...new Set(e.lessons.map(l => hYear(l[4])).filter(Boolean))].sort((a, b) => b - a);
  main.innerHTML = `<div class="panel rise">
    <div class="tools">
      ${e.lessons.length <= 60 ? `<div class="beads" aria-hidden="true">${e.lessons.map(l => `<span class="${heard.has(l[0]) ? 'on' : ''}"></span>`).join('')}</div>` : ''}
      <span class="n">سمعت ${AR(done)} من ${AR(e.lessons.length)}، من ${hijri(e.from)} إلى ${hijri(e.to)}</span>
      <span class="sp"></span>
      ${firstUnheard ? `<button class="btn" type="button" data-play="${firstUnheard[0]}" style="background:var(--green);color:var(--ivory);border-color:var(--green)">${done ? 'أكمل من الدرس ' + AR(firstUnheard[1]) : 'ابدأ من الدرس ' + AR(firstUnheard[1])}</button>` : ''}
    </div>
    ${scnCall(e.lessons, q)}
    <div class="filters">
      <label class="find">${I.find}<span class="sr">ابحث في الدروس</span><input id="fq" data-q="q" type="search" placeholder="ابحث في هذا الشرح أو برقم الدرس" value="${esc(q.q || '')}"></label>
      ${fbox(q, `${sel('sort', 'الترتيب', Object.entries(SORTS).map(([k, v]) => [k === 'num' ? '' : k, v[0]]), q.sort)}
      ${sel('st', 'حالتي', [['', 'الكل'], ...Object.entries(STS)], q.st)}
      ${sel('len', 'المدة', [['', 'أي مدة'], ...Object.entries(LENS).map(([k, v]) => [k, v[0]])], q.len)}
      ${years.length > 1 ? sel('year', 'السنة', [['', 'كل السنوات'], ...years.map(y => [y, AR(y) + 'هـ'])], q.year) : ''}`)}
    </div>
    ${activeChips(q, { q: v => `«${v}»`, st: v => STS[v] || v, len: v => (LENS[v] || [v])[0], year: v => AR(v) + 'هـ' })}
    <div class="count">${rows.length === e.lessons.length ? '' : `${dars(rows.length)} مطابقة. `}${rows.length > PER ? `عرض ${AR((page - 1) * PER + 1)}–${AR(Math.min(page * PER, rows.length))} من ${AR(rows.length)}` : ''}</div>
    <ol class="lessons">${shown.map(r => lessonRow(r, { now, mark: q.q && markWords(q.q) })).join('') || '<li class="empty">لا توجد دروس مطابقة. <button class="chip" type="button" data-clear="*">مسح التصفية</button></li>'}</ol>
    ${pager(rows.length, page, PER)}
    <div style="height:16px"></div></div>`;
}

function lessonsPage() {
  const q = Q(), PER = 30;
  const all = []; for (const b of C.books) b.exps.forEach(e => e.lessons.forEach((l, i) => all.push({ l, b, i })));
  let rows = applyFilters(all, q);
  rows.sort(SORTS[q.sort] ? SORTS[q.sort][1] : SORTS.new[1]);
  if (q.q) stat.search(q.q, rows.length);
  const pages = Math.max(1, Math.ceil(rows.length / PER)), page = Math.min(Math.max(1, +q.page || 1), pages);
  const shown = rows.slice((page - 1) * PER, page * PER);
  const pool = q.cat ? C.books.filter(b => b.cat === q.cat) : C.books;
  const years = [...new Set(all.map(r => hYear(r.l[4])).filter(Boolean))].sort((a, b) => b - a);
  const nq = norm(q.q || '').trim(), books = nq ? C.books.filter(b => nq.split(/\s+/).every(w => b.norm.includes(w))) : [];
  setHero(`<div class="sub-hero"><div class="k">${q.q ? 'نتائج البحث' : 'كل الدروس'}</div><h1>${q.q ? `«${esc(q.q)}»` : 'جميع الدروس'}</h1>
    <div class="a">${dars(rows.length)}${rows.length !== all.length ? ` من ${AR(all.length)}` : ''}</div></div>`);
  main.innerHTML = `<div class="panel rise">
    <div class="filters">
      <label class="find">${I.find}<span class="sr">ابحث</span><input id="fq" data-q="q" type="search" placeholder="ابحث عن درس أو باب أو كتاب" value="${esc(q.q || '')}"></label>
      ${fbox(q, `${sel('cat', 'الفن', [['', 'كل الفنون'], ...C.cats.map(c => [c.name, c.name])], q.cat)}
      ${sel('book', 'الكتاب', [['', 'كل الكتب'], ...pool.map(b => [b.id, b.title])], q.book)}
      ${sel('sort', 'الترتيب', [['', 'الأحدث أولاً'], ['old', 'الأقدم أولاً'], ['long', 'الأطول أولاً'], ['short', 'الأقصر أولاً']], q.sort)}
      ${sel('st', 'حالتي', [['', 'الكل'], ...Object.entries(STS)], q.st)}
      ${sel('len', 'المدة', [['', 'أي مدة'], ...Object.entries(LENS).map(([k, v]) => [k, v[0]])], q.len)}
      ${sel('year', 'السنة', [['', 'كل السنوات'], ...years.map(y => [y, AR(y) + 'هـ'])], q.year)}`)}
    </div>
    ${activeChips(q, { q: v => `«${v}»`, cat: v => v, book: v => BOOK[v]?.title || v, st: v => STS[v] || v, len: v => (LENS[v] || [v])[0], year: v => AR(v) + 'هـ' })}
    ${books.length && page === 1 ? `<div style="padding:4px 26px 8px"><div class="count" style="padding:0 0 8px">كتب مطابقة</div><div class="grid">${books.slice(0, 8).map(bookCard).join('')}</div></div>` : ''}
    <div class="count">${rows.length > PER ? `عرض ${AR((page - 1) * PER + 1)}–${AR(Math.min(page * PER, rows.length))} من ${AR(rows.length)}` : ''}</div>
    <ol class="lessons">${shown.map(r => lessonRow(r, { book: true, mark: q.q && markWords(q.q) })).join('') || '<li class="empty">لم نجد دروساً مطابقة. جرّب كلمة أقصر أو أزل بعض التصفية. <button class="chip" type="button" data-clear="*">مسح التصفية</button></li>'}</ol>
    ${pager(rows.length, page, PER)}
    <div style="height:16px"></div></div>`;
}

function mine() {
  setHero(`<div class="sub-hero"><div class="k">محفوظ في هذا المتصفح</div><h1>ما أتابعه</h1></div>`);
  const items = recent.map(r => VID[r.v]).filter(Boolean);
  const seen = new Set(), books = [];
  for (const x of items) if (!seen.has(x.b.id)) { seen.add(x.b.id); books.push(x); }
  main.innerHTML = `<div class="panel" style="padding:20px 26px">${books.length ? `<div class="grid">${books.map(x => contCard(x)).join('')}</div>
    <p style="font-size:13px;color:var(--soft);margin-top:18px">يُحفظ تقدّمك على هذا الجهاز فقط.</p>` :
    '<p class="empty">لم تبدأ درساً بعد. اختر شرحاً من الصفحة الرئيسية، وسيظهر هنا لتكمل من حيث توقفت.</p>'}</div>`;
  for (const el of main.querySelectorAll('.cont')) { el.style.background = 'var(--green)'; }
}
function notFound() { setHero(''); main.innerHTML = '<p class="empty">الصفحة غير موجودة. <a href="/">العودة إلى الرئيسية</a></p>'; }

/* ---------- routing: clean paths, no # (/, /book/<id>/, /book/<id>/<n>/, /lessons/?q=&…, /mine/) ---------- */
const bookUrl = (id, ei) => `/book/${id}/${ei ? (ei + 1) + '/' : ''}`;
function go(url, replace, keepScroll) {
  history[replace ? 'replaceState' : 'pushState'](null, '', url);
  keepFocus(route);
  if (!keepScroll) scrollTo({ top: 0 });
}
function route() {
  const parts = decodeURIComponent(location.pathname).split('/').filter(Boolean);
  if (parts[0] === 'search') { history.replaceState(null, '', '/lessons/' + location.search); return route(); }
  document.querySelectorAll('[data-nav]').forEach(a => a.removeAttribute('aria-current'));
  let nav = parts[0] === 'book' && ['khutbah', 'yawm'].includes(parts[1]) ? parts[1] : ['mine', 'lessons'].includes(parts[0]) ? parts[0] : !parts.length ? 'home' : '';
  if (nav) document.querySelectorAll(`[data-nav="${nav}"]`).forEach(a => a.setAttribute('aria-current', 'page'));
  if (parts[0] !== 'lessons' && document.activeElement !== $('#q')) $('#q').value = '';
  if (!parts.length) home();
  else if (parts[0] === 'book') bookPage(parts[1], Math.max(0, (+parts[2] || 1) - 1));
  else if (parts[0] === 'lessons') { if (document.activeElement !== $('#q')) $('#q').value = Q().q || ''; lessonsPage(); }
  else if (parts[0] === 'mine') mine();
  else notFound();
  stat.view(!parts.length ? 'home' : parts[0] === 'book' && BOOK[parts[1]] ? 'book' : ['lessons', 'mine'].includes(parts[0]) ? parts[0] : '404', parts[0] === 'book' && BOOK[parts[1]] ? parts[1] : undefined);
  const bk = parts[0] === 'book' && BOOK[parts[1]], lab = bk && bk.exps.length > 1 && (bk.exps[Math.min((+parts[2] || 1) - 1, bk.exps.length - 1)] || {}).label;
  document.title = (bk ? bk.title + (lab ? ` (${lab})` : '') + ' | ' : parts[0] === 'mine' ? 'ما أتابعه | ' : parts[0] === 'lessons' ? (Q().q ? `«${Q().q}» | ` : 'كل الدروس | ') : '') + 'دروس الشيخ عمر بن حمد الحركان';
}
addEventListener('popstate', () => { keepFocus(route); arrived(); });
// After moving to another page, put keyboard and screen reader focus on its heading and say where we are.
function arrived() {
  const h = document.querySelector('#heroSlot h1, main h1, main h2');
  if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  const live = $('#live'); live.textContent = ''; setTimeout(() => { live.textContent = document.title.split(' | ')[0]; }, 50);
}

document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) return;
  const sq = location.pathname.startsWith('/lessons') && Q().q;
  if (sq && (t.dataset.play || t.dataset.scnAt || t.classList.contains('card')) && main.contains(t)) {
    const li = t.closest('li'), list = li && li.parentElement;
    stat.track('pick', { k: t.classList.contains('card') ? 'book' : 'lesson', v: norm(sq).trim().replace(/\s+/g, ' ').slice(0, 80),
      n: list ? [...list.children].indexOf(li) + 1 + ((+Q().page || 1) - 1) * 30 : null });
  }
  if (t.dataset.play || t.dataset.scnAt) playFrom = t.closest('.cont') ? 'resume' : t.closest('.strip:not(.scn-strip)') ? 'latest' : t.closest('.scn-hero,.scn-call,.chap,.scn-strip') || t.dataset.scnAt ? 'scenes'
    : sq ? 'search' : t.closest('.tools') ? 'continue' : 'list';
  if (t.dataset.cat) stat.track('filter', { k: 'cat', v: t.dataset.cat, page: 'home' });
  if (t.dataset.scnOnly) stat.track('filter', { k: 'st', v: 'scn', page: 'book' });
  if (t.dataset.clear) stat.track('filter', { k: 'clear', v: t.dataset.clear, page: location.pathname.split('/')[1] || 'home' });
  if (t.dataset.play) { play(t.dataset.play); return; }
  if (t.dataset.scnOnly) { setQ({ st: 'scn' }, true); return; }
  if (t.dataset.scenes) { chapters(t.closest('.lesson'), t.dataset.scenes); return; }
  if (t.dataset.scnAt) { const v = t.dataset.scnAt; if (t.dataset.at != null) play(v, +t.dataset.at); else if (!cur || cur.l[0] !== v) play(v); setView('scenes', true); return; }
  if (t.dataset.retry) { location.reload(); return; }
  if (t.dataset.cat) { catFilter = t.dataset.cat; home(); $('#all').scrollIntoView({ block: 'start' }); return; }
  if (t.dataset.page) { setQ({ page: t.dataset.page === '1' ? '' : t.dataset.page }, true); (main.querySelector('.filters') || main).scrollIntoView({ block: 'start' }); return; }
  if (t.dataset.clear) { if (t.dataset.clear === '*') go(location.pathname, false, true); else setQ({ [t.dataset.clear]: '' }, true); return; }
  // same-site links open without reloading the page (the player keeps playing)
  if (t.tagName === 'A' && t.origin === location.origin && !t.target && !t.hasAttribute('download') && !/\.(xml|json|txt)$/.test(t.pathname)
      && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) { e.preventDefault(); go(t.pathname + t.search); arrived(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.q || t.id === 'bsort' || t.id === 'bstat') stat.track('filter', { k: t.dataset.q || t.id, v: t.value.slice(0, 40), page: location.pathname.split('/')[1] || 'home' });
  if (t.dataset.q) { const patch = { [t.dataset.q]: t.value }; if (t.dataset.q === 'cat') patch.book = ''; setQ(patch, true); }
  if (t.id === 'bsort') { bookSort = t.value; home(); }
  if (t.id === 'bstat') { bookStatus = t.value; home(); }
});
let ft; document.addEventListener('input', e => {
  if (e.target.id !== 'fq') return;
  clearTimeout(ft); const v = e.target.value; ft = setTimeout(() => setQ({ q: v.trim() }), 250);
});
$('#searchForm').addEventListener('submit', e => { e.preventDefault(); const q = $('#q').value.trim(); go('/lessons/' + (q ? '?q=' + encodeURIComponent(q) : '')); });
let st; $('#q').addEventListener('input', () => { clearTimeout(st); st = setTimeout(() => { const q = $('#q').value.trim(); if (q.length > 1) go('/lessons/?q=' + encodeURIComponent(q), location.pathname.startsWith('/lessons'), location.pathname.startsWith('/lessons')); }, 300); });

/* ---------- player (YouTube embed: small in listen mode, large on «عرض المرئي») ---------- */
let yt = null, ytReady = false, cur = null, pendingStart = 0, tick = null;
const P = $('#player');
function loadYT() {
  if (window.YT || loadYT.once) return; loadYT.once = 1;
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
}
window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player('yt', { width: '100%', height: '100%', host: 'https://www.youtube-nocookie.com',
    playerVars: { playsinline: 1, rel: 0, modestbranding: 1, hl: 'ar' },
    events: { onReady: () => { ytReady = true; if (cur) start(); }, onStateChange: onState } });
};
function play(vid, at) {
  const x = VID[vid]; if (!x) return;
  if (at != null && cur && cur.l[0] === vid && ytReady) { yt.seekTo(at, true); yt.playVideo(); syncScenes(); return; }
  stat.listenFlush(); stat.track('play', { vid, book: x.b.id, num: x.l[1], k: playFrom }); playFrom = 'list';
  cur = x; pendingStart = at != null ? at : heard.has(vid) ? 0 : (resume[vid] || 0);
  recent = [{ v: vid, b: x.b.id, e: x.ei }, ...recent.filter(r => r.b !== x.b.id)].slice(0, 12); store.set('recent', recent);
  P.hidden = false; $('#nowT').textContent = title(x.l); $('#nowB').textContent = `— ${x.b.title}، الدرس ${AR(x.l[1])}`;
  $('#dur').textContent = fmt(x.l[3]);
  sceneFor(vid);
  if (SCN[vid] && store.get('scnPref', false) && view() !== 'scenes') setView('scenes');
  if (!ytReady) loadYT(); else start();
  document.querySelectorAll('.lesson.now').forEach(el => el.classList.remove('now'));
  document.querySelector(`[data-play="${vid}"]`)?.closest('.lesson')?.classList.add('now');
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: title(x.l), artist: 'الشيخ عمر بن حمد الحركان', album: x.b.title,
      artwork: [{ src: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`, sizes: '480x360', type: 'image/jpeg' }] });
    navigator.mediaSession.setActionHandler('nexttrack', () => { playFrom = 'next'; next(); });
    navigator.mediaSession.setActionHandler('seekbackward', () => skip(-15));
    navigator.mediaSession.setActionHandler('seekforward', () => skip(30));
  }
}
function start() {
  yt.loadVideoById({ videoId: cur.l[0], startSeconds: Math.floor(pendingStart) });
  yt.setPlaybackRate(speed);
}
function onState(ev) {
  const playing = ev.data === YT.PlayerState.PLAYING;
  syncScenes();
  $('#pp').innerHTML = playing ? I.pause : I.play; $('#pp').setAttribute('aria-label', playing ? 'إيقاف مؤقت' : 'تشغيل');
  clearInterval(tick);
  if (cur) { const t = yt.getCurrentTime ? yt.getCurrentTime() : 0, d = (yt.getDuration && yt.getDuration()) || cur.l[3]; stat.listenTick(cur, t, d); if (!playing) stat.listenFlush(); }
  if (playing) { yt.setPlaybackRate(speed); tick = setInterval(progress, 1000); }
  if (ev.data === YT.PlayerState.ENDED) { finish(); playFrom = 'auto'; next(); }
}
function progress() {
  if (!cur || !yt.getCurrentTime) return;
  const t = yt.getCurrentTime(), d = yt.getDuration() || cur.l[3];
  stat.listenTick(cur, t, d);
  $('#cur').textContent = fmt(t); $('#dur').textContent = fmt(d);
  if (d && !seeking) $('#seek').value = Math.round(t / d * 1000);
  syncScenes(); showScene(t, d);
  if (Math.floor(t) % 5 === 0) {
    if (d > 60 && (t >= d * .95 || d - t <= 30)) finish();
    else if (t > 5) { resume[cur.l[0]] = t; store.set('resume', resume); }
  }
}
function finish() {
  if (!cur || heard.has(cur.l[0])) return;
  heard.add(cur.l[0]); delete resume[cur.l[0]]; saveHeard(); store.set('resume', resume);
  stat.track('complete', { vid: cur.l[0], book: cur.b.id, num: cur.l[1] });
}
function next() {
  if (!cur) return;
  const e = cur.b.exps[cur.ei], n = e.lessons[cur.li + 1];
  if (n) play(n[0]);
}
const skip = s => { if (yt && yt.getCurrentTime) { const t = Math.max(0, yt.getCurrentTime() + s); yt.seekTo(t, true); syncScenes(); showScene(t, yt.getDuration()); } };
$('#pp').onclick = () => { if (!yt || !yt.getPlayerState) return; yt.getPlayerState() === YT.PlayerState.PLAYING ? yt.pauseVideo() : yt.playVideo(); };
$('#back').onclick = () => skip(-15); $('#fwd').onclick = () => skip(30); $('#next').onclick = () => { playFrom = 'next'; next(); };
$('#seek').oninput = e => { if (yt && yt.getDuration) { const d = yt.getDuration(), t = e.target.value / 1000 * d; yt.seekTo(t, true); syncScenes(); showScene(t, d); } };
/* Touch and mouse on the seek bar are handled here rather than by the browser's slider, which older iPhones (iOS 15)
   only move by the thumb and draw left-to-right. Tap anywhere or drag; the start of the lesson is on the right. */
let seeking = false;
(() => {
  const trk = $('.seek .trk'), inp = $('#seek');
  const at = x => { const r = inp.getBoundingClientRect(); return Math.min(1, Math.max(0, (r.right - x) / r.width)); };
  const move = (x, done) => {
    if (!yt || !yt.getDuration) return;
    const f = at(x), d = yt.getDuration() || (cur && cur.l[3]) || 0; inp.value = Math.round(f * 1000);
    $('#cur').textContent = fmt(f * d); showScene(f * d, d);
    yt.seekTo(f * d, done); if (done) syncScenes();
  };
  trk.addEventListener('pointerdown', e => { if (e.button > 0) return; seeking = true; try { trk.setPointerCapture(e.pointerId); } catch { } move(e.clientX, false); e.preventDefault(); });
  trk.addEventListener('pointermove', e => { if (seeking) move(e.clientX, false); });
  const end = e => { if (!seeking) return; seeking = false; move(e.clientX, true); };
  trk.addEventListener('pointerup', end); trk.addEventListener('pointercancel', () => { seeking = false; });
})();
const SPEEDS = [1, 1.25, 1.5, 1.75, 2];
const showSpeed = () => { const v = AR(String(speed).replace('.', '٫')) + '×'; $('#speed').textContent = v; $('#speed').setAttribute('aria-label', 'سرعة التشغيل ' + v); };
$('#speed').onclick = () => { speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; store.set('speed', speed); showSpeed(); stat.track('mode', { k: 'speed', v: String(speed) }); if (yt && yt.setPlaybackRate) yt.setPlaybackRate(speed); syncScenes(); };
/* Three views: the bar only (listen), the large video («عرض المرئي»), and the lesson's animated scenes beside the video
   («المشاهد», only for lessons that have a visuals/<id> page). The video leads; the scenes page only follows it. */
function setView(v, chosen) {
  if (chosen) store.set('scnPref', v === 'scenes');  // a choice the visitor made: remember it for the next lesson with scenes
  if (v === 'scenes' && !(cur && SCN[cur.l[0]] != null)) v = 'video';
  P.classList.toggle('big', v !== 'bar'); P.classList.toggle('scn-on', v === 'scenes');
  document.documentElement.classList.toggle('scn-open', v === 'scenes');
  $('#scrim').hidden = v === 'bar';
  $('#mode').setAttribute('aria-pressed', v === 'video'); $('#mode').textContent = v === 'video' ? 'صوت فقط' : 'عرض المرئي';
  $('#scn').setAttribute('aria-pressed', v === 'scenes'); $('#scn').textContent = v === 'scenes' ? 'إخفاء المشاهد' : 'المشاهد';
  const box = $('#scenes');
  if (v === 'scenes') { box.hidden = false; loadScenes(); }
  else if (!box.hidden) { box.hidden = true; box.innerHTML = ''; }  // unload, so nothing runs behind the bar
}
const view = () => P.classList.contains('scn-on') ? 'scenes' : P.classList.contains('big') ? 'video' : 'bar';
function setBig(on) { setView(on ? 'video' : 'bar'); }
$('#mode').onclick = () => { setView(view() === 'video' ? 'bar' : 'video', view() === 'scenes'); stat.track('mode', { k: 'view', v: view() }); };
$('#scn').onclick = () => { setView(view() === 'scenes' ? 'bar' : 'scenes', true); stat.track('mode', { k: 'view', v: view() }); };
$('#scrim').onclick = () => setView('bar');
function sceneFor(vid) {  // on every lesson change: show the button only when this lesson has scenes, and its marks on the seek bar
  const has = SCN[vid] != null, d = VID[vid].l[3] || 1;
  $('#scn').hidden = !has;
  $('#marks').innerHTML = has ? SCN[vid].slice(1).map(([c]) => `<i style="right:${(c / d * 100).toFixed(2)}%"></i>`).join('') : '';
  $('#sceneNow').textContent = ''; showScene.k = null;
  if (has && !store.get('scnHint', false)) {  // once per visitor: point at the new button
    store.set('scnHint', true); $('#scn').classList.add('hint'); setTimeout(() => $('#scn').classList.remove('hint'), 8000);
  }
  if (view() === 'scenes') { if (has) loadScenes(); else setView('video'); }
}
function frame() { return $('#scenes iframe'); }
function loadScenes() {
  const src = `/visuals/${cur.l[0]}/?embed`, f = frame();
  if (f && f.dataset.v === cur.l[0]) return syncScenes();
  $('#scenes').innerHTML = `<iframe src="${src}" data-v="${cur.l[0]}" title="مشاهد ${esc(cur.b.title)}، الدرس ${AR(cur.l[1])}" sandbox="allow-scripts allow-same-origin" referrerpolicy="same-origin"></iframe>`;
  frame().addEventListener('load', syncScenes);
}
function showScene(t, d) {  // «المشهد ٩ من ٢٣: النبأ ٣٥» under the title, for lessons with scenes
  const s = cur && SCN[cur.l[0]]; if (!s || !s.length) return;
  const k = sceneAt(cur.l[0], t); if (k === showScene.k) return; showScene.k = k;
  $('#sceneNow').textContent = k < 0 ? '' : `المشهد ${AR(k + 1)} من ${AR(s.length)}: ${s[k][1]}`;
  document.querySelectorAll(`.chap [data-scn-at="${cur.l[0]}"][data-at]`).forEach((b, i) => i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
}
function syncScenes() {  // tell the scenes page where the video is: on every state change, every second, and after a seek
  const f = frame(); if (!f || !f.contentWindow || !yt || !yt.getCurrentTime) return;
  f.contentWindow.postMessage({ source: 'lesson-player', type: 'sync', t: yt.getCurrentTime() || 0,
    playing: yt.getPlayerState() === YT.PlayerState.PLAYING, rate: yt.getPlaybackRate ? yt.getPlaybackRate() : speed }, location.origin);
}
addEventListener('message', e => {  // the scenes page may ask the video to play, pause or jump to a scene
  const f = frame();
  if (e.origin !== location.origin || !f || e.source !== f.contentWindow) return;
  const d = e.data; if (!d || d.source !== 'lesson-scenes' || !yt || !yt.getPlayerState) return;
  if (d.type === 'play') yt.playVideo();
  else if (d.type === 'pause') yt.pauseVideo();
  else if (d.type === 'seek' && isFinite(+d.t)) { yt.seekTo(Math.max(0, +d.t), true); showScene(+d.t); }
  syncScenes();
});
new ResizeObserver(() => document.documentElement.style.setProperty('--barh', $('#player .in').offsetHeight + 'px')).observe($('#player .in'));
function closePlayer() {  // keep the place, stop the sound, hide the bar
  if (cur && yt && yt.getCurrentTime) { const t = yt.getCurrentTime(); if (t > 5 && !heard.has(cur.l[0])) { resume[cur.l[0]] = t; store.set('resume', resume); } }
  stat.listenFlush(); clearInterval(tick); if (yt && yt.stopVideo) yt.stopVideo();
  setBig(false); P.hidden = true; cur = null;
  document.querySelectorAll('.lesson.now').forEach(el => el.classList.remove('now'));
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = null;
  keepFocus(route);
}
$('#close').onclick = closePlayer;

/* phones: bottom nav and the «المزيد» sheet */
const sheet = $('#sheet'), sheetBg = $('#sheetBg');
function openSheet(on) { const was = !sheet.hidden; sheet.hidden = sheetBg.hidden = !on; $('#bnMore').setAttribute('aria-expanded', on); if (on) $('#sheetX').focus(); else if (was && sheet.contains(document.activeElement) || document.activeElement === document.body) $('#bnMore').focus(); }
$('#bnMore').onclick = () => openSheet(sheet.hidden);
$('#sheetX').onclick = sheetBg.onclick = () => openSheet(false);
sheet.addEventListener('click', e => { if (e.target.closest('a')) { sheet.hidden = sheetBg.hidden = true; $('#bnMore').setAttribute('aria-expanded', false); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) openSheet(false); });
$('#bnSearch').onclick = () => { scrollTo({ top: 0, behavior: 'smooth' }); $('#q').focus(); };
addEventListener('keydown', e => { if (e.key === 'Escape') setBig(false); });
addEventListener('pagehide', () => { if (cur && yt && yt.getCurrentTime) { const t = yt.getCurrentTime(); if (t > 5 && !heard.has(cur.l[0])) { resume[cur.l[0]] = t; store.set('resume', resume); } } });

/* ---------- «شاركنا رأيك»: a short message to the site's team (only its admins can read it) ---------- */
const fb = $('#fb'), fbBg = $('#fbBg');
let fbRating = null, fbFrom = null;
function openFb(on) {
  fb.hidden = fbBg.hidden = !on;
  if (on) { fbFrom = document.activeElement; $('#fbMsg').focus(); } else if (fbFrom) fbFrom.focus();
}
$('#fbOpen').onclick = () => openFb(true);
$('#fbX').onclick = fbBg.onclick = () => openFb(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && !fb.hidden) openFb(false); });
fb.addEventListener('click', e => { const b = e.target.closest('[data-rate]'); if (!b) return;
  fbRating = +b.dataset.rate; fb.querySelectorAll('[data-rate]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
$('#fbForm').addEventListener('submit', e => {
  e.preventDefault();
  const msg = $('#fbMsg').value.trim(), out = $('#fbOut'), btn = $('#fbSend');
  if (!msg && !fbRating) { out.textContent = 'اختر إجابة أو اكتب ملاحظتك.'; return; }
  btn.disabled = true; out.textContent = 'جارٍ الإرسال…';
  fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ msg, rating: fbRating, page: location.pathname + location.search, hp: $('#fbHp').value, d: matchMedia('(pointer: coarse)').matches ? 'm' : 'd' }) })
    .then(r => r.json().catch(() => ({})).then(j => {
      if (!r.ok || !j.ok) throw new Error(j.busy ? 'busy' : 'fail');
      out.textContent = 'وصلت رسالتك، جزاك الله خيراً.'; $('#fbMsg').value = ''; fbRating = null;
      fb.querySelectorAll('[data-rate]').forEach(x => x.setAttribute('aria-pressed', false)); setTimeout(() => openFb(false), 1800);
    }))
    .catch(err => { out.textContent = err.message === 'busy' ? 'رسائل كثيرة الآن، حاول بعد دقيقة.' : 'تعذّر الإرسال، حاول مرة أخرى.'; })
    .finally(() => { btn.disabled = false; });
});

/* ---------- start ---------- */
fetch('/data/catalog.json').then(r => r.json()).then(data => {
  C = data; SCN = C.visuals || {}; for (const k in SCN) if (!Array.isArray(SCN[k])) SCN[k] = [];
  if (!Object.keys(SCN).length) delete STS.scn; index(); showSpeed();
  if (matchMedia('(max-width:400px)').matches) $('#q').placeholder = 'ابحث في الدروس';
  $('#sheetCats').innerHTML = C.cats.map(c => `<li><a href="/lessons/?cat=${encodeURIComponent(c.name)}">${esc(c.name)} <span>${dars(c.count)}</span></a></li>`).join(''); $('#pp').innerHTML = I.play;
  $('#updated').textContent = hijri(C.updated);
  route();
  store.set('visit', C.updated);
}).catch(() => { main.innerHTML = '<p class="empty">تعذّر تحميل الفهرس، تحقّق من اتصالك بالإنترنت. <button class="btn" type="button" data-retry="1">أعد المحاولة</button></p>'; });
