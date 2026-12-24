'use strict';
/* /stats/: the admins' page. Reads /api/admin/* (only admins get an answer) and the public catalog for names. */
const $ = (s, el = document) => el.querySelector(s);
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const grp = n => AR(Math.round(n || 0).toLocaleString('en-US')).replace(/,/g, '٬');
const hrs = s => { const h = (s || 0) / 3600; return h >= 100 ? grp(h) : AR(h.toFixed(1)).replace('.', '٫'); };
const pct = (a, b) => (b ? AR(Math.round(a / b * 100)) + '٪' : '—');
const dayFmt = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab', { day: 'numeric', month: 'short' });
const dayLong = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' });
const d2 = iso => dayFmt.format(new Date(iso + 'T12:00:00Z'));
const region = (() => { try { return new Intl.DisplayNames(['ar'], { type: 'region' }); } catch { return { of: x => x }; } })();
const today = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);  // Riyadh day, as on the server
const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);

const L = {
  src: { direct: 'مباشر (رابط محفوظ أو مكتوب)', app: 'التطبيق المثبّت', youtube: 'يوتيوب', whatsapp: 'واتساب', telegram: 'تيليجرام', google: 'جوجل', bing: 'بينج',
    x: 'إكس (تويتر)', facebook: 'فيسبوك', instagram: 'إنستغرام', snapchat: 'سناب شات' },
  page: { home: 'الرئيسية', book: 'صفحة شرح', lessons: 'كل الدروس والبحث', mine: 'ما أتابعه', 404: 'صفحة غير موجودة' },
  from: { list: 'قائمة الدروس', resume: 'بطاقة «أكمل من حيث توقفت»', latest: 'شريط «أحدث درس»', continue: 'زر «ابدأ / أكمل» في الشرح', search: 'نتائج البحث',
    scenes: 'المشاهد', next: 'زر «التالي»', auto: 'تشغيل تلقائي بعد انتهاء الدرس' },
  dev: { m: 'جوال', t: 'جهاز لوحي', d: 'حاسوب' },
  filter: { cat: 'الفن', book: 'الكتاب', sort: 'الترتيب', st: 'حالتي', len: 'المدة', year: 'السنة', bsort: 'ترتيب الشروح', bstat: 'حالة الشروح', clear: 'مسح التصفية' },
  view: { video: 'عرض المرئي', bar: 'صوت فقط', scenes: 'المشاهد' }
};
const devName = k => k ? (L.dev[k.split('-')[0]] || k) + (k.endsWith('-app') ? ' (تطبيق مثبّت)' : '') : 'غير معروف';

/* ---------- data ---------- */
let CAT = null, BOOKS = {}, VIDS = {}, ME = null, DATA = null;
const api = (path, body) => fetch('/api/admin/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {})
  .then(async r => { const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || r.status), { status: r.status }); return j; });
const catalog = () => CAT || (CAT = fetch('/data/catalog.json').then(r => r.json()).then(c => {
  for (const b of c.books) { BOOKS[b.id] = b; b.exps.forEach((e, ei) => e.lessons.forEach(l => { VIDS[l[0]] = { b, ei, l }; })); }
  return c;
}));
const bookName = id => BOOKS[id]?.title || id || '—';
const lessonName = v => { const x = VIDS[v]; return x ? `${x.b.title}، الدرس ${AR(x.l[1])}` : v; };

/* ---------- state in the address: ?tab=&days=&book= ---------- */
const Q = () => Object.fromEntries(new URLSearchParams(location.search));
function go(patch) {
  const p = { ...Q(), ...patch }; for (const k in p) if (p[k] == null || p[k] === '') delete p[k];
  history.pushState(null, '', '?' + new URLSearchParams(p)); render();
}
addEventListener('popstate', render);
const range = () => { const n = [7, 30, 90, 365].includes(+Q().days) ? +Q().days : 30, to = today(); return { n, from: addDays(to, -(n - 1)), to }; };

/* ---------- tooltip ---------- */
const tip = $('#tip');
function showTip(e, html) {
  tip.innerHTML = html; tip.hidden = false;
  const r = tip.getBoundingClientRect(), x = Math.min(innerWidth - r.width - 8, Math.max(8, e.clientX - r.width / 2)), y = e.clientY - r.height - 14;
  tip.style.left = x + 'px'; tip.style.top = (y < 8 ? e.clientY + 18 : y) + 'px';
}
const hideTip = () => { tip.hidden = true; };
document.addEventListener('pointermove', e => { const t = e.target.closest('[data-tip]'); if (t) showTip(e, t.dataset.tip); else if (!e.target.closest('svg.line')) hideTip(); });
document.addEventListener('pointerleave', hideTip);

/* ---------- small pieces ---------- */
const delta = (a, b, fmt = grp) => {
  if (!b) return `<div class="d">${a ? 'لا بيانات للفترة السابقة' : '&nbsp;'}</div>`;
  const c = Math.round((a - b) / b * 100);
  return `<div class="d"><span class="${c >= 0 ? 'up' : 'down'}">${c >= 0 ? '▲' : '▼'} ${AR(Math.abs(c))}٪</span> عن الفترة السابقة (${fmt(b)})</div>`;
};
const tile = (label, v, d) => `<div class="tile"><div class="l">${label}</div><div class="v">${v}</div>${d || ''}</div>`;
function rank(rows, name, val = r => r.c, show = r => grp(val(r))) {
  if (!rows.length) return '<p class="empty">لا بيانات بعد</p>';
  const max = Math.max(...rows.map(val)) || 1;
  return `<ul class="rank">${rows.map(r => `<li><span>${esc(name(r))}</span><span class="n">${show(r)}</span>
    <span class="track"><i style="width:${(val(r) / max * 100).toFixed(1)}%"></i></span></li>`).join('')}</ul>`;
}
const card = (title, sub, body, attrs = '') => `<section class="card"${attrs}><h2>${title}</h2>${sub ? `<p class="sub">${sub}</p>` : '<div style="height:12px"></div>'}${body}</section>`;

// hours listened per day: one line, with the days a new lesson went up marked under the axis
function lineChart(daily, from, to) {
  const days = []; for (let d = from; d <= to; d = addDays(d, 1)) days.push(d);
  const by = Object.fromEntries(daily.map(r => [r.day, r]));
  const vals = days.map(d => (by[d]?.sec || 0) / 3600), max = Math.max(1, ...vals);
  const step = max <= 2 ? .5 : max <= 5 ? 1 : max <= 20 ? 5 : max <= 50 ? 10 : max <= 200 ? 50 : 100, top = Math.ceil(max / step) * step;
  const W = innerWidth < 640 ? 420 : 760, H = innerWidth < 640 ? 260 : 240, l = 36, r = 12, t = 12, b = 44, X = i => W - r - (days.length === 1 ? (W - l - r) / 2 : i / (days.length - 1) * (W - l - r)), Y = v => t + (1 - v / top) * (H - t - b);
  const ticks = []; for (let v = 0; v <= top + 1e-9; v += step) ticks.push(v);
  const pts = vals.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`);
  const every = Math.ceil(days.length / (W < 500 ? 4 : 7));
  const added = {}; for (const v in VIDS) { const d = VIDS[v].l[4]; if (d >= from && d <= to) added[d] = (added[d] || 0) + 1; }
  return `<svg class="chart line" viewBox="0 0 ${W} ${H}" role="img" aria-label="ساعات الاستماع في كل يوم">
    <g class="grid">${ticks.map(v => `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${l - 8}" y="${Y(v) + 4}" text-anchor="end">${AR(v)}</text>`).join('')}</g>
    <line class="base" x1="${l}" x2="${W - r}" y1="${Y(0)}" y2="${Y(0)}"/>
    ${days.map((d, i) => i % every === 0 ? `<text class="ax" x="${X(i)}" y="${H - b + 18}" text-anchor="middle">${d2(d)}</text>` : '').join('')}
    ${days.map((d, i) => added[d] ? `<path class="new" d="M${X(i)} ${H - b + 26}l4 6h-8z"><title>${AR(added[d])} درس جديد</title></path>` : '').join('')}
    <path class="area" d="M${X(0)},${Y(0)}L${pts.join('L')}L${X(days.length - 1)},${Y(0)}Z"/>
    <polyline class="ln" points="${pts.join(' ')}"/>
    <line class="cross" id="cross" y1="${t}" y2="${Y(0)}" visibility="hidden"/><circle class="dot" id="cdot" r="5" visibility="hidden"/>
    <rect class="hit" id="chit" x="${l}" y="0" width="${W - l - r}" height="${H}" data-days='${JSON.stringify(days)}'/>
  </svg>
  <div class="legend"><span><i style="background:var(--green)"></i>ساعات الاستماع في اليوم</span><span><i style="background:var(--gold)"></i>يوم نُشر فيه درس جديد</span></div>`;
}
function wireLine(daily) {
  const hit = $('#chit'); if (!hit) return;
  const svg = hit.ownerSVGElement, days = JSON.parse(hit.dataset.days), by = Object.fromEntries(daily.map(r => [r.day, r]));
  const vb = svg.viewBox.baseVal, cross = $('#cross'), dot = $('#cdot');
  const pts = $('polyline.ln', svg).getAttribute('points').split(' ').map(p => p.split(',').map(Number));
  hit.addEventListener('pointermove', e => {
    const b = svg.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * vb.width;
    let i = 0, best = 1e9; pts.forEach((p, k) => { const dd = Math.abs(p[0] - x); if (dd < best) { best = dd; i = k; } });
    const [px, py] = pts[i], r = by[days[i]] || {};
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible');
    dot.setAttribute('cx', px); dot.setAttribute('cy', py); dot.setAttribute('visibility', 'visible');
    showTip(e, `<b>${dayLong.format(new Date(days[i] + 'T12:00:00Z'))}</b><br>${hrs(r.sec)} ساعة استماع<br>${grp(r.visitors)} زائر، ${grp(r.plays)} تشغيل`);
  });
  hit.addEventListener('pointerleave', () => { cross.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); hideTip(); });
}

// one book: listeners per lesson, in lesson order; the lesson that loses the most listeners is marked
function lessonBars(rows) {
  const W = innerWidth < 640 ? 420 : 760, H = 220, l = 32, r = 8, t = 10, b = 30, n = rows.length, max = Math.max(1, ...rows.map(x => x.listeners));
  const bw = (W - l - r) / n, Y = v => t + (1 - v / max) * (H - t - b);
  let drop = -1, worst = 0;
  rows.forEach((x, i) => { if (i && rows[i - 1].listeners >= 3) { const lost = (rows[i - 1].listeners - x.listeners) / rows[i - 1].listeners; if (lost > worst) { worst = lost; drop = i; } } });
  const every = Math.ceil(n / (W < 500 ? 6 : 12));
  return { drop, worst, svg: `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="المستمعون لكل درس">
    <g class="grid"><line x1="${l}" x2="${W - r}" y1="${Y(max)}" y2="${Y(max)}"/><text class="ax" x="${l - 6}" y="${Y(max) + 4}" text-anchor="end">${AR(max)}</text></g>
    <line class="base" x1="${l}" x2="${W - r}" y1="${Y(0)}" y2="${Y(0)}"/><text class="ax" x="${l - 6}" y="${Y(0) + 4}" text-anchor="end">٠</text>
    ${rows.map((x, i) => { const xr = W - r - i * bw, h = Y(0) - Y(x.listeners), w = Math.min(44, Math.max(1, bw - Math.min(4, bw * .25)));
      return `<g class="b" data-tip="<b>الدرس ${AR(x.num)}</b>${x.title ? '<br>' + esc(esc(x.title)) : ''}<br>${grp(x.listeners)} مستمع، ${grp(x.done)} أكملوه<br>${hrs(x.sec)} ساعة${x.reach != null ? '، سمعوا ' + pct(x.reach, 1) + ' منه في المتوسط' : ''}">
        <rect class="hit" x="${xr - bw}" y="${t}" width="${bw}" height="${H - t - b}"/>
        <rect class="bar${i === drop ? ' hl' : ''}" x="${xr - (bw + w) / 2}" y="${Y(x.listeners) - (h > 0 && h < 2 ? 2 - h : 0)}" width="${w}" height="${x.listeners ? Math.max(2, h) : 0}" rx="${Math.min(3, w / 2)}"/>
        ${i % every === 0 ? `<text class="ax" x="${xr - bw / 2}" y="${H - b + 16}" text-anchor="middle">${AR(x.num)}</text>` : ''}</g>`; }).join('')}
  </svg>` };
}

/* ---------- tabs ---------- */
async function overview(main) {
  const { from, to } = range(), d = DATA, h = d.head, p = d.prev;
  const topBooks = d.books.slice(0, 8);
  main.innerHTML = `
    <div class="tiles">
      ${tile('ساعات الاستماع', hrs(h.sec), delta(h.sec, p.sec, hrs))}
      ${tile('المستمعون', grp(h.listeners), delta(h.listeners, p.listeners))}
      ${tile('دروس اكتملت', grp(h.done), delta(h.done, p.done))}
      ${tile('الزوار', grp(h.visitors), delta(h.visitors, p.visitors))}
      ${tile('زوار عائدون', pct(h.ret, h.visitors), `<div class="d">${grp(h.ret)} زاروا الموقع من قبل</div>`)}
      ${tile('عمليات البحث', grp(h.searches), delta(h.searches, p.searches))}
    </div>
    ${card('الاستماع يوماً بيوم', 'ساعات الاستماع الفعلي (وقت التشغيل لا مجرد فتح الدرس).', lineChart(d.daily, from, to))}
    <div class="cols">
      ${card('أكثر الشروح استماعاً', 'بالساعات. اضغط على «الشروح والدروس» للتفاصيل.', rank(topBooks, r => bookName(r.book), r => r.sec, r => hrs(r.sec) + ' ساعة'))}
      ${card('من أين يبدأ الاستماع', 'أي زر في الموقع شغّل الدرس.', rank(d.playFrom, r => L.from[r.k] || r.k || 'غير معروف'))}
    </div>`;
  wireLine(d.daily);
}

async function books(main) {
  const q = Q();
  if (q.book && BOOKS[q.book]) return bookDetail(main, q.book);
  const rows = DATA.books, max = Math.max(1, ...rows.map(r => r.sec));
  main.innerHTML = card('الشروح مرتبة بساعات الاستماع', 'اضغط على شرح لترى أين يتوقف المستمعون درساً درساً.', rows.length ? `<div class="tbl-w"><table>
    <thead><tr><th>الشرح</th><th class="num">ساعات الاستماع</th><th class="num">التغيّر</th><th class="num">المستمعون</th><th class="num">تشغيل</th><th class="num">أكملوا درساً</th></tr></thead>
    <tbody>${rows.map(r => { const c = r.prevSec ? Math.round((r.sec - r.prevSec) / r.prevSec * 100) : null;
      return `<tr class="click" data-book="${esc(r.book)}" tabindex="0"><td>${esc(bookName(r.book))}</td>
      <td class="num">${hrs(r.sec)}<span class="hbar" style="width:${Math.max(2, r.sec / max * 90).toFixed(0)}px"></span></td>
      <td class="num">${c == null ? '<span class="pill">جديد</span>' : `<span class="${c >= 0 ? 'up' : 'down'}">${c >= 0 ? '▲' : '▼'} ${AR(Math.abs(c))}٪</span>`}</td>
      <td class="num">${grp(r.listeners)}</td><td class="num">${grp(r.plays)}</td><td class="num">${grp(r.done)}</td></tr>`; }).join('')}</tbody></table></div>`
    : '<p class="empty">لم يُستمع إلى شيء في هذه المدة بعد.</p>')
  + card('أكثر الدروس استماعاً', '', rank(DATA.lessons, r => lessonName(r.vid), r => r.sec, r => `${hrs(r.sec)} ساعة، ${grp(r.listeners)} مستمع`));
}
async function bookDetail(main, id) {
  const { from, to } = range(), b = BOOKS[id];
  main.innerHTML = `<button class="btn back" type="button" data-go-book="">→ كل الشروح</button><p class="empty">جارٍ التحميل…</p>`;
  const d = await api(`book?id=${encodeURIComponent(id)}&from=${from}&to=${to}`);
  const got = Object.fromEntries(d.lessons.map(x => [x.vid, x]));
  const parts = b.exps.map((e, ei) => {
    const rows = e.lessons.map(l => ({ vid: l[0], num: l[1], title: l[2], listeners: 0, done: 0, sec: 0, reach: null, ...got[l[0]] }));
    const any = rows.some(x => x.listeners);
    const { svg, drop, worst } = lessonBars(rows);
    const reachRows = rows.filter(x => x.reach != null && x.listeners >= 2).sort((a, c) => a.reach - c.reach).slice(0, 5);
    return { any, html: card(`${esc(b.title)}${b.exps.length > 1 ? ` <span class="pill">${esc(e.label)}</span>` : ''}`,
      `المستمعون لكل درس بترتيب الدروس. مرّر على عمود لترى التفاصيل.${drop >= 0 && worst >= .3 ? ` أكبر تراجع عند <b style="color:var(--gold)">الدرس ${AR(rows[drop].num)}</b>: فقد ${AR(Math.round(worst * 100))}٪ من مستمعي الدرس الذي قبله.` : ''}`,
      any ? svg + `<div class="legend"><span><i style="background:var(--green)"></i>مستمعون</span>${drop >= 0 && worst >= .3 ? '<span><i style="background:var(--gold)"></i>أكبر تراجع</span>' : ''}</div>
        ${reachRows.length ? `<h3 style="font-size:15px;margin:18px 0 6px">دروس يتركها المستمعون مبكراً</h3>${rank(reachRows, r => `الدرس ${AR(r.num)}${r.title ? ': ' + r.title : ''}`, r => 1 - r.reach, r => `سمعوا ${pct(r.reach, 1)} منه`)}` : ''}`
        : '<p class="empty">لم يُستمع إلى هذا الشرح في هذه المدة.</p>') };
  });
  const shown = parts.filter(x => x.any);
  main.innerHTML = `<button class="btn back" type="button" data-go-book="">→ كل الشروح</button>${(shown.length ? shown : parts.slice(0, 1)).map(x => x.html).join('')}`;
}

function search(main) {
  const d = DATA;
  main.innerHTML = `<div class="cols">
    ${card('بحث لم يجد شيئاً', 'أهم ما يُصلح: أضف هذه الكلمات إلى عناوين الدروس أو أسماء الكتب، أو أضف السلسلة الناقصة.', d.zero.length ? `<div class="tbl-w"><table>
      <thead><tr><th>ما كتبه الزائر</th><th class="num">مرات</th><th class="num">آخر مرة</th><th></th></tr></thead>
      <tbody>${d.zero.map(r => `<tr><td>${esc(r.q)}</td><td class="num">${grp(r.c)}</td><td class="num">${d2(r.last)}</td>
        <td class="num"><button class="btn" type="button" data-copy="${esc(r.q)}">نسخ</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">كل عمليات البحث وجدت نتائج.</p>')}
    ${card('أكثر ما يُبحث عنه', '', d.searches.length ? `<div class="tbl-w"><table>
      <thead><tr><th>البحث</th><th class="num">مرات</th><th class="num">النتائج</th></tr></thead>
      <tbody>${d.searches.map(r => `<tr><td>${esc(r.q)}</td><td class="num">${grp(r.c)}</td><td class="num">${grp(r.results)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">لا بحث بعد.</p>')}
    </div>
    ${card('ماذا يختار الباحثون', 'هل يفتحون درساً أم كتاباً من النتائج، وفي أي ترتيب.', pickSummary(d.features.filter(f => f.t === 'pick')))}`;
}
function pickSummary(rows) {
  if (!rows.length) return '<p class="empty">لا بيانات بعد</p>';
  const by = {}; for (const r of rows) by[r.k] = (by[r.k] || 0) + r.c;
  return rank(Object.entries(by).map(([k, c]) => ({ k, c })), r => r.k === 'book' ? 'فتحوا كتاباً' : 'شغّلوا درساً');
}

function audience(main) {
  const d = DATA, feats = d.features.filter(f => f.t !== 'pick');
  const fname = f => f.t === 'mode' ? (f.k === 'speed' ? `سرعة التشغيل ${AR(String(f.v).replace('.', '٫'))}×` : `العرض: ${L.view[f.v] || f.v}`)
    : f.t === 'install' ? (f.k === 'installed' ? 'ثُبّت الموقع كتطبيق' : 'فُتح من التطبيق المثبّت')
    : `تصفية «${L.filter[f.k] || f.k}»${f.v && f.k !== 'clear' ? ': ' + f.v : ''}`;
  main.innerHTML = `<div class="cols">
    ${card('من أين يأتي الزوار', 'أول صفحة في كل زيارة، بحسب الموقع الذي جاؤوا منه.', rank(d.sources, r => L.src[r.k] || r.k))}
    ${card('صفحة الدخول', 'أول صفحة يفتحها الزائر.', rank(d.entries, r => L.page[r.k] || r.k))}
    ${card('الأجهزة', 'عدد الزوار بحسب الجهاز.', rank(d.devices, r => devName(r.k)))}
    ${card('الدول', 'عدد الزوار، من بيانات Cloudflare.', rank(d.countries, r => { try { return region.of(r.k); } catch { return r.k; } }))}
    </div>
    ${card('الميزات المستخدمة', 'كم مرة استُخدمت، وكم زائراً استخدمها.', rank(feats.slice(0, 30), fname, r => r.c, r => `${grp(r.c)} مرة، ${grp(r.u)} زائر`))}`;
}

async function feedback(main) {
  const all = Q().all === '1', rows = await api('feedback' + (all ? '?all=1' : ''));
  const rate = { 5: 'وجد ما يبحث عنه', 3: 'إلى حدٍّ ما', 1: 'لم يجد ما يبحث عنه' };
  main.innerHTML = card('رسائل الزوار', 'من نموذج «شاركنا رأيك» أسفل كل صفحة. لا يراها إلا المشرفون.', `
    <div class="row" style="margin-bottom:8px"><button class="btn${all ? '' : ' pri'}" type="button" data-fb-all="">غير المقروءة</button><button class="btn${all ? ' pri' : ''}" type="button" data-fb-all="1">الكل</button></div>
    ${rows.length ? rows.map(m => `<div class="msg${m.read_at ? '' : ' unread'}">
      <div class="meta"><span>${dayLong.format(new Date(m.ts * 1000))}</span>${m.rating ? `<span class="pill">${rate[m.rating] || m.rating}</span>` : ''}
        ${m.page ? `<a href="${esc(m.page)}" target="_blank" rel="noopener">${esc(decodeURIComponent(m.page))}</a>` : ''}<span>${devName(m.dev)}${m.cc ? '، ' + esc((() => { try { return region.of(m.cc); } catch { return m.cc; } })()) : ''}</span>
        ${m.read_by ? `<span>قرأها ${esc(m.read_by)}</span>` : ''}</div>
      ${m.msg ? `<p>${esc(m.msg)}</p>` : '<p class="note">بلا نص</p>'}
      <div class="row">${m.read_at ? `<button class="btn" type="button" data-fb-unread="${m.id}">علّمها غير مقروءة</button>` : `<button class="btn" type="button" data-fb-read="${m.id}">علّمها مقروءة</button>`}
        <button class="btn warn" type="button" data-fb-del="${m.id}">حذف</button></div></div>`).join('') : `<p class="empty">${all ? 'لا رسائل بعد.' : 'لا رسائل جديدة.'}</p>`}`);
}

async function settings(main) {
  const [admins] = await Promise.all([api('admins')]);
  const me = ME = await api('me');
  main.innerHTML = card('ملخصي الأسبوعي', 'يصل كل جمعة صباحاً: ساعات الاستماع، أكثر الشروح، البحث الذي لم يجد نتائج، والرسائل الجديدة.', `
    <div class="set"><div class="lbl">بالبريد الإلكتروني<small>${esc(me.email)}${me.mail ? '' : ' · إرسال البريد غير مُعدّ بعد في Cloudflare'}</small></div>
      <label class="sw"><input type="checkbox" id="pEmail"${me.email_on ? ' checked' : ''}${me.mail ? '' : ' disabled'}> مفعّل</label></div>
    <div class="set"><div class="lbl">على تيليجرام<small>${!me.telegram ? 'بوت تيليجرام غير مُعدّ بعد في Cloudflare' : me.tg_linked ? 'حسابك مربوط' : 'اربط حسابك أولاً: يفتح البوت، ثم اضغط «ابدأ».'}</small></div>
      ${me.tg_linked ? `<label class="sw"><input type="checkbox" id="pTg"${me.tg_on ? ' checked' : ''}> مفعّل</label><button class="btn" type="button" id="tgUnlink">فك الربط</button>`
        : `<button class="btn pri" type="button" id="tgLink"${me.telegram ? '' : ' disabled'}>ربط تيليجرام</button>`}</div>
    <div class="set"><div class="lbl">جرّب الآن<small>يرسل ملخص آخر ٧ أيام إليك وحدك.</small></div><button class="btn" type="button" id="testSend">أرسل لي ملخصاً</button><span class="note" id="testOut"></span></div>`)
  + card('المشرفون', me.owner ? 'من تضيفه هنا يستطيع فتح هذه الصفحة وقراءة الرسائل. يدخل ببريده عبر رمز يصله من Cloudflare.' : 'يضيف المالكُ المشرفين ويحذفهم.', `
    ${admins.map(a => `<div class="set"><div class="lbl">${esc(a.name || a.email)}${a.owner ? ' <span class="pill">مالك</span>' : ''}<small>${esc(a.email)}${a.tg_linked ? ' · تيليجرام مربوط' : ''}</small></div>
      ${me.owner && !a.owner ? `<button class="btn warn" type="button" data-rm="${esc(a.email)}">إزالة</button>` : ''}</div>`).join('')}
    ${me.owner ? `<form class="set" id="addForm"><div class="lbl row" style="flex:1 1 100%"><input type="email" id="aEmail" required placeholder="البريد الإلكتروني" style="flex:1 1 220px" dir="ltr">
      <input type="text" id="aName" placeholder="الاسم (اختياري)" style="flex:1 1 160px"><button class="btn pri" type="submit">إضافة مشرف</button></div><span class="note" id="addOut"></span></form>` : ''}`);
  const prefs = () => api('prefs', { email_on: $('#pEmail')?.checked, tg_on: $('#pTg')?.checked });
  $('#pEmail')?.addEventListener('change', prefs); $('#pTg')?.addEventListener('change', prefs);
  $('#tgLink')?.addEventListener('click', async e => { e.target.disabled = true; try { const r = await api('tg/link', {}); open(r.url, '_blank', 'noopener'); e.target.textContent = 'بعد الضغط على «ابدأ» في البوت، حدّث الصفحة'; } catch (err) { e.target.textContent = 'تعذّر: ' + err.message; } });
  $('#tgUnlink')?.addEventListener('click', async () => { await api('tg/unlink', {}); render(); });
  $('#testSend').addEventListener('click', async e => { e.target.disabled = true; $('#testOut').textContent = 'جارٍ الإرسال…';
    try { const r = await api('summary/test', {}); $('#testOut').textContent = r.errors.length ? 'تعذّر: ' + r.errors.join('؛ ') : r.sent ? 'أُرسل.' : 'فعّل البريد أو تيليجرام أولاً.'; }
    catch (err) { $('#testOut').textContent = 'تعذّر: ' + err.message; } e.target.disabled = false; });
  $('#addForm')?.addEventListener('submit', async e => { e.preventDefault();
    try { await api('admins', { email: $('#aEmail').value, name: $('#aName').value }); render(); } catch (err) { $('#addOut').textContent = 'تعذّرت الإضافة: ' + err.message; } });
}

/* ---------- clicks ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('button,a,tr'); if (!t) return;
  if (t.dataset.reload) { location.reload(); return; }
  if (t.dataset.days) { go({ days: t.dataset.days === '30' ? '' : t.dataset.days }); return; }
  if (t.dataset.tab) { e.preventDefault(); go({ tab: t.dataset.tab === 'overview' ? '' : t.dataset.tab, book: '', all: '' }); return; }
  if (t.dataset.book != null) { go({ book: t.dataset.book }); scrollTo({ top: 0 }); return; }
  if (t.dataset.goBook != null) { go({ book: '' }); return; }
  if (t.dataset.copy) { navigator.clipboard?.writeText(t.dataset.copy); t.textContent = 'نُسخ'; return; }
  if (t.dataset.fbAll != null) { go({ all: t.dataset.fbAll }); return; }
  if (t.dataset.fbRead || t.dataset.fbUnread) { await api('feedback/read', { id: +(t.dataset.fbRead || t.dataset.fbUnread), unread: !!t.dataset.fbUnread }); DATA = null; render(); return; }
  if (t.dataset.fbDel && confirm('حذف هذه الرسالة نهائياً؟')) { await api('feedback/delete', { id: +t.dataset.fbDel }); DATA = null; render(); return; }
  if (t.dataset.rm && confirm(`إزالة ${t.dataset.rm} من المشرفين؟`)) { await api('admins/remove', { email: t.dataset.rm }); render(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('tr[data-book]')) e.target.click(); });

/* ---------- render ---------- */
let loaded = '';
async function render() {
  const q = Q(), tab = q.tab || 'overview', { n, from, to } = range(), main = $('#main');
  document.querySelectorAll('#range [data-days]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.days === n));
  document.querySelectorAll('#tabs [data-tab]').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#rangeT').textContent = `من ${dayLong.format(new Date(from + 'T12:00:00Z'))} إلى ${dayLong.format(new Date(to + 'T12:00:00Z'))}`;
  try {
    await catalog();
    if (!ME) { ME = await api('me'); $('#who').textContent = ME.email; }
    if (!DATA || loaded !== from + to) { main.innerHTML = '<p class="empty">جارٍ التحميل…</p>'; DATA = await api(`stats?from=${from}&to=${to}`); loaded = from + to; }
    const u = $('#unread'); u.hidden = !DATA.unread; u.textContent = AR(DATA.unread);
    await ({ overview, books, search, audience, feedback, settings }[tab] || overview)(main);
  } catch (err) {
    main.innerHTML = err.status === 403
      ? '<p class="empty">هذه الصفحة للمشرفين فقط. إن كنت مشرفاً، فاطلب من مالك الموقع إضافة بريدك.</p>'
      : `<p class="empty err">تعذّر تحميل الإحصاءات (${esc(err.message)}). <button class="btn" type="button" data-reload="1">أعد المحاولة</button></p>`;
  }
}
render();
