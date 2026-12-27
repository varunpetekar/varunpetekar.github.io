{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const now = new Date(), thisMonth = now.getFullYear() * 12 + now.getMonth();
const ym = s => { if (!s) return thisMonth; const [y, m] = s.split('-').map(Number); return y * 12 + m - 1; };
const nice = s => s ? `${MONTHS[+s.slice(5) - 1]} ${s.slice(0, 4)}` : 'present';
const span = (a, b) => { const n = ym(b) - ym(a) + 1, y = Math.floor(n / 12), m = n % 12;
  return [y && `${y} year${y > 1 ? 's' : ''}`, m && `${m} month${m > 1 ? 's' : ''}`].filter(Boolean).join(' '); };
const money = v => v >= 9999.5 ? `$${+(v / 1000).toFixed(1)}K` : `$${Math.round(v).toLocaleString('en-US')}`;

/* ---------- Icons ---------- */
const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8.5 7V5.5A2.5 2.5 0 0 1 11 3h2a2.5 2.5 0 0 1 2.500 2.500V7M3 12.500h18"/>',
  chart: '<path d="M4 20V11M10 20V4M16 20v-6M21 20H3"/>',
  sliders: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7.500 9 3 3-3 3M13 15h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 5.500L20 8"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  github: '<path d="M9 19c-4.300 1.400-4.300-2.500-6-3m12 5v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12.300 12.300 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V21"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5.500M8 7.600v.01M12 16.500V11M12 13.500c0-3.400 4.500-3.400 4.500 0v3"/>',
  moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M5 19l1.400-1.400M17.600 6.400 19 5"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/>',
  left: '<path d="m14.5 6-6 6 6 6"/>',
  right: '<path d="m9.5 6 6 6-6 6"/>',
  chat: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 11h.01M12 11h.01M16 11h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.100.8 3.500 2.700 3.500 5.500"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.500h.01M7 16.500h.01"/>',
  down: '<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M4 20h16"/>',
  filter: '<path d="M4 5h16l-6.500 7.500V19l-3-1.500v-5z"/>',
  scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"/>',
  window: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.500h.01M10 6.500h.01"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>',
  more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  db: '<ellipse cx="12" cy="5.500" rx="8" ry="3"/><path d="M4 5.500v13c0 1.700 3.600 3 8 3s8-1.300 8-3v-13M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
  spark: '<path d="M12 3c.6 5 3.500 8.400 9 9-5.500.6-8.400 4-9 9-.6-5-3.500-8.400-9-9 5.500-.6 8.400-4 9-9z"/>',
  shield: '<path d="M12 3 5 6v5.500c0 4.500 3 8 7 9.500 4-1.500 7-5 7-9.500V6zM9 12l2.200 2.200L15.500 10"/>',
  music: '<circle cx="7" cy="17.500" r="3"/><circle cx="17" cy="15.500" r="3"/><path d="M10 17.500V6l10-2v11.500"/>',
  inbox: '<path d="M4 13 6.500 5h11L20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 13h5l1 2.500h4L15 13h5"/>',
  sync: '<path d="M20 11A8 8 0 0 0 6 6.500L4 8.500M4 4v4.500h4.500M4 13a8 8 0 0 0 14 4.500l2-2M20 20v-4.500h-4.500"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4M9 13.500v1M15 13.500v1M2 13v3M22 13v3"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9.500 5 2.500-5 2.500z"/>'
};
const icon = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
$$('[data-i]').forEach(e => { e.outerHTML = icon(e.dataset.i); });
const PICON = { mcp: 'spark', migration: 'db', rights: 'layers', bids: 'chart', royalty: 'shield', charts: 'music', societies: 'inbox', concord: 'sync', bots: 'bot', content: 'video', redline: 'video' };

/* ---------- Motion ----------
   Blocks wait until they scroll into view, then get .rise and .enter; the CSS animates whatever is inside.
   .enter is removed afterwards so redraws (resizing, dragging a slider) do not replay it. */
const phone = matchMedia('(max-width:860px),(max-height:500px)'), stacked = matchMedia('(max-width:1180px)'); // the same limits as in styles.css
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finals = new WeakMap();
const easeOut = p => 1 - (1 - p) ** 4, easeBoth = p => p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
const easeSoft = p => (p + p * p * (3 - 2 * p)) / 2; // gentle start and stop
const tween = (el, ms, fn, ease = easeBoth) => { // a new tween on the same element takes over from the old one
  const run = el.run = {}, t0 = performance.now(); if (still) return fn(1);
  const step = t => { if (el.run !== run) return; const p = Math.max(0, Math.min(1, (t - t0) / ms)); fn(ease(p)); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const NUM = /\d[\d,]*(\.\d+)?/, val = s => +s.match(NUM)[0].replace(/,/g, '');
const countUp = (el, to) => { // counts up from 0, or from the number on screen when given a new value
  const node = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.data)); if (!node) return;
  const from = to == null ? 0 : val(node.data), text = to ?? finals.get(node) ?? node.data, num = text.match(NUM)[0], end = val(text), dp = (num.split('.')[1] || '').length;
  const live = el.closest('[aria-live]');
  finals.set(node, text); live?.setAttribute('aria-busy', 'true'); // screen readers hear only the final number
  tween(el, to == null ? 1000 : 800, p => { const v = from + (end - from) * p;
    node.data = p === 1 ? text : text.replace(num, num.includes(',') ? Math.round(v).toLocaleString('en-US') : v.toFixed(dp));
    if (p === 1) live?.removeAttribute('aria-busy'); }, to == null ? easeOut : easeBoth);
};
const PARTS_SEL = '.fit a,.kit li,.bar,.meter,.row,.plist>a,.used li,.rows li,.steps li,.role li,.chips button,.node,.lane,.pdetail>*,.schema dt,.schema dd,.result tbody tr', COUNT_SEL = '.kpi strong,.fit strong,.nums dd,.num,.big,#labSave';
const play = (el, delay = 0, fresh) => {
  if (still || !el) return;
  clearTimeout(el.timer); if (!fresh) { el.classList.remove('enter'); void el.offsetWidth; } // restart only when it may already be running
  el.style.setProperty('--d', `${delay}ms`);
  let parent, n = 0; $$(PARTS_SEL, el).forEach(e => { if (e.parentNode !== parent) { parent = e.parentNode; n = [...parent.children].indexOf(e); } e.style.setProperty('--n', Math.min(n++, 16)); });
  el.classList.add('enter'); $$(COUNT_SEL, el).forEach(e => countUp(e));
  el.timer = setTimeout(() => el.classList.remove('enter', 'rise'), 2400 + delay);
};
const seen = still ? null : new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
  seen.unobserve(e.target); e.target.classList.remove('wait'); e.target.classList.add('rise'); play(e.target, i * 70, true);
}));
// Endless animations run only while their part of the page can be seen
const whileSeen = (el, get) => new IntersectionObserver(es => { const on = el.seen = es[es.length - 1].isIntersecting; get().forEach(x => on ? x.play() : x.pause()); }).observe(el);
const reveal = view => {
  if (still) return;
  seen.disconnect(); $$('.wait').forEach(e => e.classList.remove('wait'));
  $$('.head,.chips,.plist,.card', view).forEach(e => { clearTimeout(e.timer); e.classList.remove('enter', 'rise'); e.classList.add('wait'); seen.observe(e); });
};

/* ---------- Tooltip ---------- */
const tip = $('#tip');
const showTip = (text, x, y) => {
  tip.textContent = text; tip.hidden = false;
  const r = tip.getBoundingClientRect();
  tip.style.transform = `translate(${Math.max(8, Math.min(x + 14, innerWidth - r.width - 8))}px,${y - r.height - 12 < 8 ? y + 18 : y - r.height - 12}px)`;
};
const hideTip = () => { tip.hidden = true; };
let chartOff = null; // clears the crosshair a finger left on a chart
const point = e => { const t = e.target.closest?.('[data-tip]'), touch = e.pointerType === 'touch';
  if (!e.target.closest?.('[data-live]')) { chartOff?.(); if (t && !(touch && t.matches('button'))) showTip(t.dataset.tip, e.clientX, e.clientY - (touch ? 24 : 0)); else hideTip(); } };
document.addEventListener('pointermove', point); document.addEventListener('pointerdown', point);
document.addEventListener('focusin', e => { const t = e.target.closest?.('[data-tip]'); if (t && t.matches(':focus-visible')) { const r = t.getBoundingClientRect(); showTip(t.dataset.tip, r.left + r.width / 2, r.top); } });
let touched = -1e4; // a tap moves the focus too, which must not close the reading it just opened
addEventListener('pointerdown', e => { if (e.pointerType === 'touch') touched = performance.now(); }, true);
document.addEventListener('focusout', () => { if (performance.now() - touched > 800) hideTip(); });
addEventListener('scroll', () => { hideTip(); chartOff?.(); }, { passive: true, capture: true });

/* ---------- Chart card: chart, table twin, link to its SQL ---------- */
const tableHTML = (cols, rows) => {
  const num = cols.map((_, i) => rows.length > 0 && rows.every(r => r[i] == null || typeof r[i] === 'number'));
  const cls = i => num[i] ? ' class="n"' : '';
  return `<table><thead><tr>${cols.map((c, i) => `<th scope="col"${cls(i)}>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((v, i) => `<td${cls(i)}>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
};
const card = (el, { title, desc, table, preset, link = '', draw }) => {
  el.innerHTML = `<h2>${title}</h2><p class="desc">${desc}</p><div class="plot"></div><div class="plot scroll" hidden></div>
    <div class="tools"><button type="button">Show table</button>${preset ? `<a href="#query/${preset}">Run the SQL</a>` : ''}${link}<div class="pager" hidden><span aria-live="polite"></span><button type="button" data-d="-1" aria-label="Previous page">${icon('left')}</button><button type="button" data-d="1" aria-label="Next page">${icon('right')}</button></div></div>`;
  const [plot, tab] = $$('.plot', el), btn = $('.tools button', el);
  const pager = $('.pager', el); let room = 0, page = 0, pages = [];
  const turn = () => {
    const rows = $$('tbody tr', tab), [a, b] = pages[page]; rows.forEach((r, i) => { r.hidden = i < a || i >= b; });
    $('span', pager).textContent = `${a + 1} to ${b} of ${rows.length}`;
    $$('button', pager).forEach(x => x.setAttribute('aria-disabled', !pages[page + +x.dataset.d]));
  };
  const fill = () => { // split the rows into pages no taller than the chart, so opening the table never stretches the card
    const t = table(); tab.innerHTML = tableHTML(t.cols, t.rows); tab.style.minHeight = `${room}px`;
    const space = room - $('thead', tab).offsetHeight; let used = 0; pages = [[0, 0]];
    $$('tbody tr', tab).forEach((r, i) => { const h = r.offsetHeight, p = pages[pages.length - 1]; if (used + h > space + 1 && i - p[0] >= 4) { pages.push([i, i + 1]); used = h; } else { p[1] = i + 1; used += h; } });
    page = Math.min(page, pages.length - 1); pager.hidden = pages.length < 2; turn();
  };
  pager.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !pages[page + +b.dataset.d]) return; page += +b.dataset.d; turn();
    if (!still) $('tbody', tab).animate({ opacity: [0, 1], transform: [`translateX(${b.dataset.d * 14}px)`, 'none'] }, { duration: 260, easing: 'ease-out' }); });
  btn.addEventListener('click', () => { const on = tab.hidden; if (on) room = plot.offsetHeight; tab.hidden = !on; plot.hidden = on; if (on) { page = 0; fill(); } else pager.hidden = true; btn.textContent = on ? 'Show chart' : 'Show table'; if (!on) play(plot); });
  let last = 0;
  const redraw = (w = plot.clientWidth) => { if (w) { last = w; draw(plot, w); } else last = 0; if (!tab.hidden) fill(); };
  new ResizeObserver(es => { const w = Math.round(es[es.length - 1].contentRect.width); if (w && w !== last) redraw(w); }).observe(plot);
  redraw();
  return () => redraw(last); // reuse the known width: measuring on every slider step forces a layout
};

/* ---------- Bars ---------- */
const bars = (rows, tag = 'div') => {
  const max = Math.max(...rows.map(r => r.v)) || 1;
  return `<div class="bars">${rows.map(r => `<${tag} class="bar"${tag === 'button' ? ` type="button" data-go="${esc(r.k)}"` : ''} data-tip="${esc(r.tip || `${r.k}: ${r.v}`)}"><span>${esc(r.k)}</span><span class="track"><i style="width:${r.v / max * 100}%"></i><b>${esc(r.label || r.v)}</b></span></${tag}>`).join('')}</div>`;
};

/* ---------- Line chart ---------- */
const niceMax = v => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 4, 6, 8, 10].map(m => m * p).find(m => m >= v); };
let chartId = 0;
const lineChart = (el, w, { xs, series, xName, xTicks, label, marker, h = 280, fmt = money, xLabel = v => v, top, straight }) => {
  const L = 52, R = 14, T = 12, B = 46;
  let max = niceMax(top || Math.max(...series.flatMap(s => s.ys), 4)); const x0 = xs[0], x1 = xs[xs.length - 1];
  const X = v => L + (v - x0) / (x1 - x0) * (w - L - R), Y = v => h - B - v / max * (h - T - B);
  const xpx = xs.map(v => X(v).toFixed(1));
  const path = ys => { // monotone curve: smooth, and never overshoots the data
    if (straight) { let d = ''; for (let i = 0; i < ys.length; i++) d += `${i ? 'L' : 'M'}${xpx[i]},${Y(ys[i]).toFixed(1)}`; return d; }
    const d = ys.slice(1).map((y, i) => (y - ys[i]) / (xs[i + 1] - xs[i])), m = ys.map((_, i) => i === 0 ? d[0] : i === d.length ? d[i - 1] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
    return ys.map((y, i) => { if (!i) return `M${X(xs[0]).toFixed(1)},${Y(y).toFixed(1)}`; const g = (xs[i] - xs[i - 1]) / 3;
      return `C${[[xs[i - 1] + g, ys[i - 1] + m[i - 1] * g], [xs[i] - g, y - m[i] * g], [xs[i], y]].map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')}`; }).join('');
  }, uid = `p${++chartId}`;
  const dot = s => `<circle r="5" style="fill:${s.color};stroke:var(--bg)" stroke-width="2"/>`;
  el.innerHTML = `<div class="legend">${series.map(s => `<span style="--c:${s.color}">${s.name}</span>`).join('')}</div>
  <svg data-live height="${h}" viewBox="0 0 ${w} ${h}" tabindex="0" role="img" aria-label="${esc(label)} Use the arrow keys to read values.">
    <defs><linearGradient id="${uid}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hot)" stop-opacity=".34"/><stop offset="1" style="stop-color:var(--hot)" stop-opacity="0"/></linearGradient></defs>
    ${[0, 1, 2, 3, 4].map(i => max * i / 4).map(t => `<line class="gridl" x1="${L}" x2="${w - R}" y1="${Y(t)}" y2="${Y(t)}"/><text class="ax ay" x="${L - 8}" y="${Y(t) + 4}" text-anchor="end">${fmt(t)}</text>`).join('')}
    ${xTicks.map(t => `<text class="ax" x="${X(t)}" y="${h - B + 20}" text-anchor="middle">${xLabel(t)}</text>`).join('')}
    <text class="ax" x="${(L + w - R) / 2}" y="${h - 4}" text-anchor="middle">${xName}</text>
    <g class="wipe">${series.map(s => `${s.area ? `<path d="${path(s.ys)}L${X(x1)},${Y(0)}L${X(x0)},${Y(0)}Z" fill="url(#${uid}g)"/>` : ''}<path d="${path(s.ys)}" fill="none" style="stroke:${s.color}" stroke-width="${s.area ? 2.4 : 1.8}" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}</g>
    ${marker ? series.filter(s => s.area).map(s => `<g class="here" transform="translate(${X(marker)},${Y(s.ys[xs.indexOf(marker)])})">${dot(s)}</g>`).join('') : ''}
    <g class="cross" visibility="hidden"><line y1="${T}" y2="${h - B}" style="stroke:var(--soft)"/>${series.map(dot).join('')}</g>
  </svg>`;
  const svg = $('svg', el), cross = $('.cross', el); let at = xs.length;
  const now = series.map(s => s.ys);
  let spot = marker;
  // Slide every line (and the marker) from where it is now to its new values. With fit, the scale may change too:
  // the labels switch and the lines glide on from the same place on screen. It changes only when it has to, so it does not flicker.
  el.morph = (next, text, { fit, mark = marker, ms = 800, ease } = {}) => {
    const peak = Math.max(...next.flat(), 4), fresh = fit && (peak > max || peak < max * .4) ? niceMax(peak) : max;
    if (fresh !== max) { now.forEach((y, q) => { now[q] = y.map(v => v * fresh / max); }); max = fresh;
      $$('.ay', svg).forEach((t, q) => { t.textContent = fmt(max * q / 4); if (!still) t.animate({ opacity: [0, 1] }, 300); }); }
    const from = now.map(y => [...y]), lines = $$('.wipe path', svg), here = $('.here', svg), was = spot;
    series.forEach((s, k) => { s.ys = next[k]; }); svg.setAttribute('aria-label', `${text} Use the arrow keys to read values.`);
    tween(svg, ms, p => { let n = 0; series.forEach((s, k) => {
      now[k] = from[k].map((v, q) => v + (next[k][q] - v) * p); const d = path(now[k]);
      if (s.area) lines[n++].setAttribute('d', `${d}L${X(x1)},${Y(0)}L${X(x0)},${Y(0)}Z`);
      lines[n++].setAttribute('d', d); });
      if (here) { spot = was + (mark - was) * p; const ys = now[series.findIndex(s => s.area)], f = spot - x0, q = Math.min(Math.floor(f), ys.length - 2);
        here.setAttribute('transform', `translate(${X(spot)},${Y(ys[q] + (ys[q + 1] - ys[q]) * (f - q))})`); } }, ease);
  };
  const show = (i, px, py) => {
    at = Math.max(0, Math.min(xs.length - 1, i)); const x = X(xs[at]), ln = $('line', cross);
    cross.setAttribute('visibility', 'visible'); ln.setAttribute('x1', x); ln.setAttribute('x2', x);
    $$('circle', cross).forEach((c, k) => { c.setAttribute('cx', x); c.setAttribute('cy', Y(series[k].ys[at])); });
    const r = svg.getBoundingClientRect();
    showTip(`${xName}: ${xLabel(xs[at])}\n` + series.map(s => `${s.name}: ${fmt(s.ys[at])}`).join('\n'), px ?? r.left + x, py ?? r.top + 40);
  };
  const off = () => { cross.setAttribute('visibility', 'hidden'); hideTip(); chartOff = null; };
  const read = e => { const touch = e.pointerType === 'touch'; if (touch) { if (chartOff !== off) chartOff?.(); chartOff = off; } show(Math.round((e.clientX - svg.getBoundingClientRect().left - L) / (w - L - R) * (xs.length - 1)), e.clientX, e.clientY - (touch ? 30 : 0)); };
  svg.addEventListener('pointermove', read); svg.addEventListener('pointerdown', read);
  // A finger leaves the reading on screen until the next tap or scroll
  svg.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') off(); }); svg.addEventListener('pointercancel', off); svg.addEventListener('blur', off);
  svg.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(at + d); } });
};

/* ---------- Overview: platform map ----------
   id: [name, stage 0-4, lane 0-3, short fact, project, note]. Stages run across on wide screens and down on phones. */
const STAGES = ['Sources', 'Pipelines', 'Storage and CRM', 'AI access', 'Used in'];
const NODES = {
  pg:      ['PostgreSQL',   0, 0, 'Royalty platform', 'royalty', 'Feeds Power BI and the royalty platform alongside BigQuery.'],
  sql:     ['SQL Server',   0, 1, '500 GB+ tables', 'migration', '10 tables of 500 GB+ each, restored from .bak backups and moved to BigQuery.'],
  concord: ['Concord',      0, 2, 'Agreements', 'concord', 'Client and agreement records. Synced to HubSpot nightly, and open to Claude through MCP.'],
  mlc:     ['The MLC',      0, 3, 'Music rights', 'mcp', 'A third-party music rights source that Claude can look up through MCP.'],
  py:      ['Python',       1, 1, 'Data loads', 'migration', 'Batch loads and streaming, with schema mapping and row-count validation.'],
  run:     ['Cloud Run',    1, 2, 'Nightly sync', 'concord', 'A containerized ETL that syncs 5,000+ records at 12:00 AM ET, with logging and email alerts.'],
  bq:      ['BigQuery',     2, 1, '5+ TB moved', 'migration', 'The warehouse: 5+ TB migrated, partitioned and clustered. Spend is down about 30%.'],
  hub:     ['HubSpot',      2, 2, 'CRM', 'concord', 'Mapped CRM fields that used to be typed in by hand.'],
  mcp:     ['MCP',          3, 2, '73 tools', 'mcp', 'Three servers with 73 tools that let Claude work with company data, with read-only queries and cost checks on the warehouse.'],
  pbi:     ['Power BI',     4, 0, '10 dashboards', null, '10 dashboards with star schemas and row-level security, including the quarterly income view used for budget planning.'],
  claude:  ['Claude',       4, 2, '30+ users', 'mcp', 'Reports that took days now take minutes, for 30+ users.']
};
const LINKS = [['sql','py'],['py','bq'],['concord','run'],['run','hub'],['bq','pbi'],['pg','pbi'],['bq','mcp'],['hub','mcp'],['concord','mcp'],['mlc','mcp'],['mcp','claude']];
{
  const box = $('#flow'), note = $('#flowNote'); let picked = 'bq', lastW = 0;
  // Concord and The MLC have no logo in the icon set, so they get a plain icon
  const mark = id => LOGOS[id] ? `<path d="${LOGOS[id][1]}" fill="currentColor"/>` : `<g class="plain">${ICONS[id === 'mlc' ? 'music' : 'file']}</g>`;
  const tint = id => `--b:${LOGOS[id]?.[0] || 'var(--soft)'}`;
  // One comet per connection. They all follow the same clock, one beat per stage, so data visibly passes from
  // system to system and each box lights up as its data lands. Only transform and opacity change, so this costs the page nothing.
  const BEAT = 950, CYCLE = BEAT * 4 + 1200; let pulses = [];
  const runPulses = () => {
    pulses.forEach(p => p.cancel()); pulses = []; if (still) return;
    const o = { duration: CYCLE, iterations: Infinity }, at = t => Math.min(1, t / CYCLE);
    LINKS.forEach(([a, b], i) => {
      const line = $(`g[data-link="${i}"] .link`, box), len = line.getTotalLength(), t0 = NODES[a][1] * BEAT + 200, t1 = NODES[b][1] * BEAT + 60, N = 28;
      const steps = Array.from({ length: N + 1 }, (_, k) => { const s = easeSoft(k / N) * len, q = line.getPointAtLength(s), u = line.getPointAtLength(Math.max(0, s - 9)), v = line.getPointAtLength(Math.min(len, s + 3));
        return { offset: at(t0 + (t1 - t0) * k / N), opacity: 1, transform: `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) rotate(${(Math.atan2(v.y - u.y, v.x - u.x) * 180 / Math.PI).toFixed(1)}deg)` }; });
      const first = steps[0].transform, last = steps[N].transform;
      pulses.push($(`.comet[data-link="${i}"]`, box).animate([{ transform: first, opacity: 0, offset: 0 }, { transform: first, opacity: 0, offset: steps[0].offset }, ...steps, { transform: last, opacity: 0, offset: at(t1 + 110) }, { transform: last, opacity: 0, offset: 1 }], o));
    });
    $$('.glow', box).forEach(n => { const t = NODES[n.dataset.glow][1] * BEAT;
      pulses.push(n.animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: at(t) }, { opacity: 1, offset: at(t + 180) }, { opacity: 0, offset: at(t + 1150) }, { opacity: 0, offset: 1 }], o)); });
    if (!box.seen) pulses.forEach(p => p.pause());
  };
  whileSeen(box, () => pulses);
  const reach = (id, a, b, seen = new Set()) => { LINKS.forEach((l, i) => { if (l[a] === id && !seen.has(i)) { seen.add(i); reach(l[b], a, b, seen); } }); return seen; };
  const trace = id => {
    const links = new Set(id ? [...reach(id, 0, 1), ...reach(id, 1, 0)] : LINKS.keys()), on = new Set(id ? [id] : Object.keys(NODES));
    links.forEach(i => LINKS[i].forEach(n => on.add(n)));
    $$('[data-link]', box).forEach(p => p.classList.toggle('dim', !links.has(+p.dataset.link)));
    $$('.node', box).forEach(n => { n.classList.toggle('dim', !on.has(n.dataset.id)); n.setAttribute('aria-pressed', picked === n.dataset.id); });
    $$('.glow', box).forEach(n => n.classList.toggle('dim', !on.has(n.dataset.glow)));
    const n = NODES[id];
    note.innerHTML = n ? `<svg class="logo-t" viewBox="0 0 24 24" style="${tint(id)}" aria-hidden="true">${mark(id)}</svg><p><strong>${n[0]}</strong>${n[5]}</p>${n[4] ? `<a class="pill" href="#projects/${n[4]}">See the project</a>` : ''}` : '<p>Every system and connection is shown. Select one to trace its data.</p>';
  };
  const draw = () => {
    const w = box.clientWidth; if (!w || w === lastW) return; lastW = w;
    const tall = w < 860, nw = tall ? Math.min(172, (w - (w < 320 ? 12 : 24)) / 4) : Math.min(172, (w - 200) / 5), small = nw < 130, nh = small ? 74 : 60, head = tall ? 0 : 38;
    const pitch = tall ? nh + 50 : 86, h = head + (tall ? pitch * 4 + nh : pitch * 3 + nh), hm = (tall ? nh : nw) / 2, hc = (tall ? nw : nh) / 2, k = small ? .8 : 1;
    // m runs along the stages, c across the lanes
    const M = s => tall ? nh / 2 + s * pitch : nw / 2 + s * (w - nw) / 4, C = l => tall ? nw / 2 + l * (w - nw) / 3 : head + nh / 2 + l * pitch;
    const pt = (m, c) => tall ? `${c.toFixed(1)},${m.toFixed(1)}` : `${m.toFixed(1)},${c.toFixed(1)}`;
    const bend = (m1, c1, m2, c2) => `C${pt((m1 + m2) / 2, c1)} ${pt((m1 + m2) / 2, c2)} ${pt(m2, c2)}`;
    const ports = [], gap = M(1) - M(0) - 2 * hm;
    const curve = ([a, b]) => {
      const [, s1, l1] = NODES[a], [, s2, l2] = NODES[b], [o, i] = { bqpbi: [-9, 9], pgpbi: [-9, -9], bqmcp: [9, -18], hubmcp: [-6, -6], concordmcp: [12, 6], mlcmcp: [0, 18] }[a + b] || [0, 0];
      const m1 = M(s1) + hm, m2 = M(s2) - hm, c1 = C(l1) + o * k, c2 = C(l2) + i * k; ports.push([m1, c1], [m2, c2]);
      if (a + b === 'concordmcp') { const g = C(2.5) + 2; return `M${pt(m1, c1)}${bend(m1, c1, m1 + gap, g)}L${pt(m2 - gap, g)}${bend(m2 - gap, g, m2, c2)}`; }
      if (a + b === 'mlcmcp') return `M${pt(m1, c1)}L${pt(m2 - gap, c1)}${bend(m2 - gap, c1, m2, c2)}`;
      if (a + b === 'bqpbi') return `M${pt(m1, c1)}${bend(m1, c1, m1 + gap, c2)}L${pt(m2, c2)}`;
      return `M${pt(m1, c1)}${c1 === c2 ? `L${pt(m2, c2)}` : bend(m1, c1, m2, c2)}`;
    };
    const lines = LINKS.map(curve);
    const spot = n => [(tall ? C(n[2]) : M(n[1])) - nw / 2, (tall ? M(n[1]) : C(n[2])) - nh / 2];
    box.innerHTML = `<svg class="wires" viewBox="0 0 ${w} ${h}" height="${h}" aria-hidden="true">
      ${lines.map((d, i) => `<g data-link="${i}"><path class="link" d="${d}"/>${ports.slice(i * 2, i * 2 + 2).map(([m, c]) => { const [x, y] = pt(m, c).split(','); return `<circle class="port" cx="${x}" cy="${y}" r="3"/>`; }).join('')}</g>`).join('')}</svg>
      <div class="fx" aria-hidden="true">${LINKS.map((_, i) => `<b class="comet" data-link="${i}"></b>`).join('')}</div>
      <svg class="over" viewBox="0 0 ${w} ${h}" height="${h}" role="group" aria-label="Map of the systems I have connected">
      ${tall ? '' : STAGES.map((s, i) => `<text class="stage" x="${M(i)}" y="14">${s}</text>`).join('')}
      ${Object.entries(NODES).map(([id, n]) => { const [x, y] = spot(n), t = small ? 32 : 36, tx = small ? x + (nw - t) / 2 : x + 12, ty = small ? y + 9 : y + 12;
        return `<g class="node" data-id="${id}" tabindex="0" role="button" aria-label="${esc(`${n[0]}, ${n[3]}`)}" style="${tint(id)}"><rect class="box" x="${x}" y="${y}" width="${nw}" height="${nh}" rx="16"/><rect class="tile-b" x="${tx}" y="${ty}" width="${t}" height="${t}" rx="10"/><svg class="mk" x="${tx + t * .22}" y="${ty + t * .22}" width="${t * .56}" height="${t * .56}" viewBox="0 0 24 24">${mark(id)}</svg>${small ? `<text class="nm" x="${x + nw / 2}" y="${y + 60}" text-anchor="middle" style="font-size:12px${nw < 66 ? ';letter-spacing:-.045em' : ''}">${nw < 74 ? n[0].replace('PostgreSQL', 'Postgres') : n[0]}</text>` : `<text class="nm" x="${tx + t + 10}" y="${y + 27}">${n[0]}</text><text class="sb" x="${tx + t + 10}" y="${y + 44}">${n[3]}</text>`}</g>`; }).join('')}</svg>
      <div class="fx" aria-hidden="true">${Object.entries(NODES).map(([id, n]) => { const [x, y] = spot(n); return `<b class="glow" data-glow="${id}" style="left:${x}px;top:${y}px;width:${nw}px;height:${nh}px"></b>`; }).join('')}</div>`;
    $$('.node', box).forEach(n => { const id = n.dataset.id, pick = () => { picked = picked === id ? null : id; trace(picked); pulses.forEach(p => { p.currentTime = 0; }); };
      n.addEventListener('click', pick); n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      n.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') trace(id); }); n.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') trace(picked); }); });
    trace(picked); runPulses();
  };
  draw(); new ResizeObserver(draw).observe(box);
}

card($('#cImpact'), { title: 'Overall impact', desc: 'Approximate change, from my resume.', preset: 'impact',
  table: () => ({ cols: ['Metric', 'Change'], rows: DATA.impact.map(d => [d.metric, `${d.pct}% ${d.dir}`]) }),
  draw: el => { el.innerHTML = bars(DATA.impact.map(d => ({ k: d.metric, v: d.pct, label: `${d.pct}% ${d.dir}`, tip: `${d.metric}: ${d.dir} about ${d.pct}%\n${d.org}` }))); } });

/* ---------- Cost model ---------- */
const PARTS = 24, PRICE = 6.25;
const LAB = [
  ['size', 'Table size', 100, 2000, 50, v => v >= 1000 ? `${v / 1000} TB` : `${v} GB`],
  ['q', 'Queries per day', 1, 100, 1, v => `${v}`],
  ['m', 'Months each query needs', 1, 24, 1, v => `${v} of 24`],
  ['p', 'Queries that filter by month', 0, 100, 5, v => `${v}%`]
];
const DEF = { size: 500, q: 20, m: 6, p: 60 }, lab = { ...DEF };
const bill = tib => Math.max(0, tib - 1) * PRICE; // first TiB each month is free
const upto = n => Array.from({ length: n }, (_, i) => i + 1);
const model = s => {
  const daily = s.size * 1e9 / 2 ** 40 * s.q, share = m => 1 - s.p / 100 * (1 - m / PARTS), days = upto(30), ms = upto(PARTS);
  return { days, ms, full: days.map(d => bill(daily * d)), part: days.map(d => bill(daily * d * share(s.m))), sweep: ms.map(m => bill(daily * 30 * share(m))) };
};
const glideChart = (el, w, o) => {
  if (el.morph && el.drawn === w) return el.morph(o.series.map(s => s.ys), o.label, { fit: true, mark: o.marker, ms: 450, ease: easeOut });
  el.drawn = w; lineChart(el, w, { ...o, straight: true });
};
const pair = (a, b) => [{ name: 'Full table scans', ys: a, color: 'var(--mute)' }, { name: 'Partitioned by month', ys: b, color: 'var(--mark)', area: true }];
const costCard = (s, tall) => ({
  table: () => { const m = model(s); return { cols: ['Day', 'Full scans ($)', 'Partitioned ($)'], rows: m.days.filter(d => d === 1 || d % 5 === 0).map(d => [d, Math.round(m.full[d - 1]), Math.round(m.part[d - 1])]) }; },
  draw: (el, w) => { const m = model(s); glideChart(el, w, { h: innerWidth < 560 ? 230 : tall && innerWidth >= 1000 ? 320 : 280, xs: m.days, series: pair(m.full, m.part), xName: 'Day of month', xTicks: [1, 10, 20, 30], label: `Cumulative monthly BigQuery cost. Full scans reach ${money(m.full[29])}, partitioned reaches ${money(m.part[29])}.` }); }
});
const reCost = card($('#cCost'), { title: 'Cost building up over a month', desc: 'On-demand query cost, US dollars.', ...costCard(lab) });
const reSweep = card($('#cSweep'), { title: 'Monthly cost by how much history queries read', desc: 'The dot marks your current setting.',
  table: () => { const m = model(lab); return { cols: ['Months read', 'Full scans ($)', 'Partitioned ($)'], rows: m.ms.filter(x => x === 1 || x % 4 === 0).map(x => [x, Math.round(m.full[29]), Math.round(m.sweep[x - 1])]) }; },
  draw: (el, w) => { const m = model(lab); glideChart(el, w, { xs: m.ms, marker: lab.m, series: pair(m.ms.map(() => m.full[29]), m.sweep), xName: 'Months read', xTicks: [1, 6, 12, 18, 24], label: 'Monthly cost by months of history read.' }); } });
$('#labForm').innerHTML = LAB.map(([k, n, a, b, st, f]) => `<div><label for="lab-${k}"><span>${n}</span><output id="out-${k}" for="lab-${k}"></output></label><div class="ruler"><i></i><i class="on"></i><input type="range" id="lab-${k}" name="${k}" min="${a}" max="${b}" step="${st}" value="${DEF[k]}"></div><div class="ends" aria-hidden="true"><span>${k === 'm' ? a : f(a)}</span><span>${k === 'm' ? b : f(b)}</span></div></div>`).join('') + '<button class="btn quiet" type="reset">Reset</button>';
let labDue = 0;
const syncLab = () => {
  LAB.forEach(([k, , min, max, , f]) => {
    const text = f(lab[k]), out = $(`#out-${k}`), inp = $(`#lab-${k}`); if (out.textContent === text) return;
    out.innerHTML = text.replace(/^([\d.]+)(.*)$/, '$1<small>$2</small>'); inp.setAttribute('aria-valuetext', text);
    inp.parentNode.style.setProperty('--p', (lab[k] - min) / (max - min));
  });
  const m = model(lab), a = m.full[29], b = m.part[29];
  $('#labSave').textContent = `${a ? Math.round((1 - b / a) * 100) : 0}% less`;
  $('#labLine').textContent = `${money(a)} a month becomes ${money(b)}`;
  const sql = `CREATE TABLE royalties.statements_v2
PARTITION BY DATE_TRUNC(statement_date, MONTH)
CLUSTER BY publisher_id, song_id
OPTIONS (require_partition_filter = TRUE)
AS SELECT * FROM royalties.statements;

SELECT publisher_id, SUM(net_amount) AS income
FROM royalties.statements_v2
WHERE statement_date >= DATE_SUB(
  DATE_TRUNC(CURRENT_DATE(), MONTH),
  INTERVAL ${lab.m - 1} MONTH)
GROUP BY publisher_id;`;
  if ($('#labSql').textContent !== sql) $('#labSql').textContent = sql;
  labDue ||= requestAnimationFrame(() => { labDue = 0; reCost(); reSweep(); });
};
$('#labForm').addEventListener('input', e => { lab[e.target.name] = +e.target.value; $$('#view-cost .enter').forEach(x => x.classList.remove('enter')); syncLab(); });
$('#labForm').addEventListener('reset', () => { Object.assign(lab, DEF); setTimeout(syncLab); });
$('#labForm').addEventListener('submit', e => e.preventDefault());
syncLab();

/* ---------- Power BI demo (invented numbers) ---------- */
const bidDemo = box => {
  const { months, sectors } = DATA.demoBids, names = Object.keys(sectors), sum = a => a.reduce((x, y) => x + y, 0), rate = (w, b) => Math.round(sum(w) / sum(b) * 100);
  let sector = null, last = 0, bids, won, text;
  const top = Math.max(...months.map((_, i) => sum(names.map(n => sectors[n].bids[i])))); // one scale for every filter, so lines really move lower or higher
  box.innerHTML = `<div class="demo-top"><h2>Try a small version <span class="badge">Sample data</span></h2>
    <div class="seg" role="group" aria-label="Filter the demo by sector">${[null, ...names].map(n => `<button type="button" data-s="${esc(n)}">${esc(n ? n.replace('Complex construction', 'Construction') : 'All')}</button>`).join('')}</div></div>
    <dl class="nums"></dl><div class="plot line"></div><h4>Win rate by sector</h4>${bars(names.map(n => ({ k: n, v: rate(sectors[n].won, sectors[n].bids), label: `${rate(sectors[n].won, sectors[n].bids)}%` })))}<p class="desc">Invented numbers, not client data. Rebuilt for the web in the style of the report.</p>`;
  const el = $('.line', box);
  const draw = () => { const w = el.clientWidth; if (!w) return; last = w;
    lineChart(el, w, { xs: upto(12), series: [{ name: 'Bids submitted', ys: bids, color: 'var(--mute)' }, { name: 'Bids won', ys: won, color: 'var(--hot)', area: true }], xName: 'Month', xTicks: w < 460 ? [1, 4, 7, 10, 12] : upto(12), xLabel: v => months[v - 1], fmt: v => String(v), h: 250, top, label: text }); };
  const update = () => {
    const total = k => months.map((_, i) => sum((sector ? [sector] : names).map(n => sectors[n][k][i])));
    bids = total('bids'); won = total('won'); text = `Sample data. ${sum(bids)} bids submitted and ${sum(won)} won over the year.`;
    $$('[data-s]', box).forEach(b => b.setAttribute('aria-pressed', (b.dataset.s || null) === sector));
    const nums = [['Submitted', `${sum(bids)}`], ['Won', `${sum(won)}`], ['Win rate', `${rate(won, bids)}%`]], dds = $$('.nums dd', box);
    if (dds.length) dds.forEach((d, i) => countUp(d, nums[i][1])); else $('.nums', box).innerHTML = nums.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    if (el.morph) el.morph([bids, won], text); else draw();
  };
  $('.seg', box).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { sector = b.dataset.s || null; update(); } });
  update(); new ResizeObserver(() => { if (el.clientWidth && el.clientWidth !== last) draw(); }).observe(el);
};

/* ---------- Overview: what I can do, by role ---------- */
{
  const box = $('#fit'); let at = 0;
  // glyph() is defined with the project steps below, so this is drawn from there
  box.start = glyph => {
    box.innerHTML = `<div class="demo-top"><div><h2>What I can do for your team</h2><p class="desc">Pick the role you are hiring for.</p></div><div class="seg" role="group" aria-label="Choose a role">${DATA.fit.map((f, i) => `<button type="button" data-f="${i}">${f.role}</button>`).join('')}</div></div>
      <div aria-live="polite"><p class="say"></p><div class="fit">${DATA.fit[0].results.map(r => `<a><span class="ft"></span><strong>${r[0]}</strong><span class="tx"></span>${icon('arrow')}</a>`).join('')}</div></div>
      <h3>Tools I use for this</h3><ul class="kit"></ul>`;
    const draw = first => {
      const f = DATA.fit[at]; $$('[data-f]', box).forEach((x, i) => x.setAttribute('aria-pressed', i === at));
      $('.say', box).textContent = f.say;
      $$('.fit a', box).forEach((x, i) => { const [num, text, link, ic] = f.results[i]; x.href = link; $('.ft', x).innerHTML = icon(ic); $('.tx', x).textContent = text; if (!first) countUp($('strong', x), num); });
      $('.kit', box).innerHTML = Object.entries(f.tools).map(([k, n]) => `<li>${glyph(k)}${n}</li>`).join('');
      if (!first && !still) { $$('.say,.tx,.ft>svg', box).forEach(x => x.animate({ opacity: [0, 1] }, 400));
        $$('.kit li', box).forEach((x, i) => x.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 350, delay: i * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })); }
    };
    box.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b && +b.dataset.f !== at) { at = +b.dataset.f; draw(); } });
    draw(true);
  };
}

/* ---------- Gauge: measured before and after ---------- */
{
  const box = $('#gauge'), short = ['Data billed', 'Page load', 'Lookups'], N = 45; let at = 0;
  box.innerHTML = `<h2>Measured improvements</h2><div class="seg" role="group" aria-label="Choose a result">${short.map((s, i) => `<button type="button" data-g="${i}">${s}</button>`).join('')}</div><div class="out" aria-live="polite"></div><div class="ba"></div>`;
  const pctOf = b => Math.round((1 - b.after / b.before) * 100);
  $('.out', box).innerHTML = `<svg class="g" viewBox="0 0 260 140" aria-hidden="true">${upto(N).map(i => `<path stroke="currentColor" stroke-width="3" stroke-linecap="round" style="--n:${i}"/>`).join('')}</svg><p class="num">${pctOf(DATA.benchmarks[0])}%</p><p></p><p class="what"></p><p class="how"></p>`;
  const ticks = $$('.g path', box); let level = 0;
  const fillTo = v => { level = v; ticks.forEach((t, i) => { const f = i / (N - 1), g = Math.PI * (1 - f), on = f <= v / 100, r = on ? 92 : 100;
    t.setAttribute('d', `M${130 + r * Math.cos(g)},${134 - r * Math.sin(g)}L${130 + 120 * Math.cos(g)},${134 - 120 * Math.sin(g)}`); t.setAttribute('opacity', on ? 1 : .28); }); };
  const draw = () => {
    const b = DATA.benchmarks[at], pct = pctOf(b), from = level;
    $$('[data-g]', box).forEach((x, i) => x.setAttribute('aria-pressed', i === at));
    if (from) { tween($('.g', box), 800, p => fillTo(from + (pct - from) * p)); countUp($('.num', box), `${pct}%`); } else fillTo(pct);
    $('.num+p', box).textContent = b.unit === 's' ? 'faster' : 'less data'; $('.what', box).textContent = b.what; $('.how', box).textContent = b.how;
    $('.ba', box).innerHTML = `<span><small>Before</small>${b.before} ${b.unit}</span>${icon('arrow')}<span><small>After</small>${b.after} ${b.unit}</span>`;
    if (from && !still) $$('.what,.how,.ba>span', box).forEach(x => x.animate({ opacity: [0, 1] }, 350));
  };
  box.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { at = +b.dataset.g; draw(); } });
  draw();
}

/* ---------- Projects ---------- */
const toolCount = {}; DATA.projects.forEach(p => p.tools.forEach(t => { toolCount[t] = (toolCount[t] || 0) + 1; }));
const ranked = Object.entries(toolCount).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])), common = ranked.filter(([, n]) => n > 1);
let tool = null, proj = DATA.projects[0].id;
// The steps of a project as a line of tiles, with a pulse that travels from the first to the last and lights each one
const glyph = k => LOGOS[k] ? `<svg viewBox="0 0 24 24" style="color:${LOGOS[k][0]}" aria-hidden="true"><path d="${LOGOS[k][1]}" fill="currentColor"/></svg>` : icon(k);
$('#fit').start(glyph);
const stepsHTML = p => `<ol class="steps" aria-label="Data flow">${p.flow.map((s, i) => { const g = p.icons[i].split(' '); return `<li><span class="st${g.length > 1 ? ' many' : ''}"><b class="halo"></b>${g.map(glyph).join('')}</span><span class="lb">${esc(s)}</span>${i < p.flow.length - 1 ? '<span class="rail"><b></b></span>' : ''}</li>`; }).join('')}</ol>`;
const runSteps = ol => {
  if (still) return;
  const all = [], hop = 850, n = ol.children.length, total = n * hop + 900, at = t => Math.min(1, t / total);
  [...ol.children].forEach((li, i) => {
    const hit = i * hop, o = { duration: total, delay: 700, iterations: Infinity };
    all.push($('.halo', li).animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: at(hit) }, { opacity: 1, offset: at(hit + 180) }, { opacity: 0, offset: at(hit + 1100) }, { opacity: 0, offset: 1 }], o));
    const go = $('.rail b', li); if (!go) return;
    const pos = k => `translate(calc(var(--h) * ${k}%), calc(var(--v) * ${k}%))`;
const a = at(hit + 200), z = at(hit + hop + 60); // leaves one tile as it lights and lands as the next one does
    all.push(go.animate([{ transform: pos(-82), opacity: 0, offset: 0 }, { transform: pos(-82), opacity: 0, offset: a }, { transform: pos(-82), opacity: 1, offset: a, easing: 'cubic-bezier(.45,0,.55,1)' }, { transform: pos(-14), opacity: 1, offset: z }, { transform: pos(-14), opacity: 0, offset: at(hit + hop + 250) }, { transform: pos(-14), opacity: 0, offset: 1 }], o));
  });
  whileSeen(ol, () => all);
};
// On a phone the chips are one row that slides sideways: keep the chosen one in the middle
const centre = (box, smooth) => { const b = $('[aria-pressed=true]', box); if (b) box.scrollTo({ left: b.offsetLeft - box.offsetLeft - (box.clientWidth - b.offsetWidth) / 2, behavior: smooth && !still ? 'smooth' : 'auto' }); };
const renderProjects = () => {
  const slid = $('#toolFilter').scrollLeft;
  const shown = DATA.projects.filter(p => !tool || p.tools.includes(tool));
  if (!shown.some(p => p.id === proj)) proj = shown[0].id;
  $('#toolFilter').innerHTML = [null, ...common.map(([t]) => t)].map(t => `<button type="button" data-tool="${esc(t)}" aria-pressed="${t === tool}">${t ? `${esc(t)} (${toolCount[t]})` : `All (${DATA.projects.length})`}</button>`).join(''); $('#toolFilter').scrollLeft = slid;
  $('#projList').classList.remove('enter'); $('#projList').innerHTML = shown.map(p => `<a href="#projects/${p.id}"${p.id === proj ? ' aria-current="true"' : ''}>${icon(PICON[p.id], 'tile')}<span><strong>${esc(p.name)}</strong><small>${p.kind} project</small></span>${icon('right', 'go')}</a>`).join('');
  const p = DATA.projects.find(x => x.id === proj), next = shown[(shown.indexOf(p) + 1) % shown.length];
  $('#projDetail').innerHTML = `<a class="back" href="#projects">${icon('left')}All projects</a><h2 tabindex="-1">${esc(p.name)}</h2><div class="pbox ember"><p class="big">${esc(p.figure)}</p><p>${esc(p.unit)}</p></div>${p.text.map(t => `<p class="t">${esc(t)}</p>`).join('')}
    ${stepsHTML(p)}<ul class="used" aria-label="Built with">${p.tools.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${p.link ? `<p class="acts"><a class="btn" href="${p.link.url}" target="_blank" rel="noopener">${p.link.label}</a></p>` : ''}${p.demo ? '<div class="demo" id="demo"></div>' : ''}${next !== p ? `<a class="next" href="#projects/${next.id}"><span><small>Next project</small><strong>${esc(next.name)}</strong></span>${icon('right')}</a>` : ''}`;
  runSteps($('#projDetail .steps'));
  if (p.demo) bidDemo($('#demo'));
};
$('#toolFilter').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; 
  const was = new Map($$('#projList a').map(x => [x.hash, x.offsetTop])), old = proj; tool = b.dataset.tool || null; renderProjects();
  if (!still) $$('#projList a').forEach(x => x.animate(was.has(x.hash) ? { transform: [`translateY(${was.get(x.hash) - x.offsetTop}px)`, 'none'] } : { opacity: [0, 1] }, { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' }));
  if (proj !== old) play($('#projDetail')); $('#toolFilter [aria-pressed=true]').focus({ preventScroll: true }); centre($('#toolFilter'), true); });
renderProjects();
const openTool = t => { tool = t; renderProjects(); hideTip(); location.hash = 'projects'; };
$('#navCount').textContent = DATA.projects.length;
$('#ovProjects').innerHTML = ['mcp', 'rights', 'migration', 'royalty', 'charts'].map(id => DATA.projects.find(p => p.id === id)).map(p => `<a class="row" href="#projects/${p.id}">${icon(PICON[p.id], 'tile')}<span><strong>${esc(p.name)}</strong><small>${esc(p.tools.slice(0, 4).join(', '))}</small></span><span><strong>${esc(p.figure)}</strong><small>${esc(p.unit.split(',')[0])}</small></span>${icon('arrow')}</a>`).join('');
$('#ovTools').innerHTML = common.slice(0, 6).map(([k, v]) => `<button type="button" class="meter" data-go="${esc(k)}"><span>${esc(k)}<em>${v} of ${DATA.projects.length}</em></span><i style="--w:${v / DATA.projects.length * 100}%"></i></button>`).join('');
$('#ovTools').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) openTool(b.dataset.go); });

/* ---------- Career ---------- */
const job = DATA.roles[0];
$('#tenure').textContent = `${span(job.start, job.end)} at ${job.org}, after an internship and a B.Sc. in Information Technology.`;
$('#roles').innerHTML = DATA.roles.map(r => `<article class="card role"><div><h2>${esc(r.org)}</h2><p>${esc(r.title)}<br>${nice(r.start)} to ${nice(r.end)}<br>${span(r.start, r.end)}</p></div><ul>${r.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></article>`).join('');
$('#certs').innerHTML = DATA.certs.map(c => `<li><a href="${c.url}" target="_blank" rel="noopener">${esc(c.name)}</a><span>${c.org}, ${nice(c.date)}</span></li>`).join('') + '<li>Next certification<span>In progress</span></li>';
$('#edu').innerHTML = DATA.education.map(c => `<li><a href="${c.url}" target="_blank" rel="noopener">${esc(c.name)}</a><span>${esc(c.org)}, ${nice(c.start)} to ${nice(c.end)}</span></li>`).join('');
const lanes = [
  ...[...DATA.education].reverse().map(e => ({ k: e.name, a: e.start, b: e.end, c: 'var(--mute)' })),
  ...[...DATA.roles].reverse().map(r => ({ k: `${r.org}, ${r.title}`, a: r.start, b: r.end, c: 'var(--mark)' }))
];
card($('#cTimeline'), { title: 'From commerce to data engineering', desc: 'Work in orange, study in grey, certifications as dots.', preset: 'timeline',
  table: () => ({ cols: ['What', 'Start', 'End'], rows: [...lanes.map(l => [l.k, nice(l.a), nice(l.b)]), ...DATA.certs.map(c => [`${c.short} certificate`, nice(c.date), ''])] }),
  draw: (el, w) => {
    const a = ym('2019-07'), b = thisMonth + 2, X = v => (v - a) / (b - a) * w, row = w > 560 ? 74 : 50, h = (lanes.length + 1) * row + 26, cy = lanes.length * row + 26;
    const years = []; for (let y = 2020; y * 12 <= b; y++) years.push(y);
    el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" height="${h}" role="group" aria-label="Career timeline from 2019 to now">
      ${years.map(y => `<line class="gridl" x1="${X(y * 12)}" x2="${X(y * 12)}" y1="0" y2="${h - 22}"/><text class="ax" x="${X(y * 12)}" y="${h - 4}" text-anchor="middle">${(w < 480 && y % 2) || X(y * 12) > w - 16 ? '' : y}</text>`).join('')}
      ${lanes.map((l, i) => { const x = X(ym(l.a)), e = X(ym(l.b) + 1), y = i * row, end = x > w * .5, d = `${nice(l.a)} to ${nice(l.b)}`;
        return `<g class="lane" tabindex="0" role="img" aria-label="${esc(`${l.k}, ${d}`)}" data-tip="${esc(`${l.k}\n${d}\n${span(l.a, l.b)}`)}"><rect x="${x}" y="${y}" width="${Math.max(e - x, 24)}" height="42" fill="transparent"/><rect x="${x}" y="${y + 22}" width="${Math.max(e - x - 2, 4)}" height="14" rx="7" class="tb" style="fill:${l.c}"/><text class="key" x="${end ? e - 2 : x}" y="${y + 14}" text-anchor="${end ? 'end' : 'start'}">${esc(w < 560 ? l.k.split(',')[0] : l.k)}</text></g>`; }).join('')}
      ${[...DATA.certs].reverse().map(c => { const x = X(ym(c.date) + .5);
        return `<g class="cert" tabindex="0" role="img" aria-label="${esc(`${c.name}, ${nice(c.date)}`)}" data-tip="${esc(`${c.name}\n${c.org}, ${nice(c.date)}`)}"><circle cx="${x}" cy="${cy}" r="12" fill="transparent"/><circle cx="${x}" cy="${cy}" r="${w < 480 ? 3.5 : 5}" style="fill:var(--mark);stroke:var(--bg)" stroke-width="${w < 480 ? 1 : 2}"/></g>`; }).join('')}
      <text class="key" x="${X(ym('2025-01')) - 12}" y="${cy + 4}" text-anchor="end">Certifications</text></svg>`;
  } });

/* ---------- Skills ---------- */
card($('#cTools'), { title: `${ranked[0][0]} runs through ${toolCount[ranked[0][0]] === DATA.projects.length ? 'all' : `${toolCount[ranked[0][0]]} of`} ${DATA.projects.length} projects`, desc: `Select a bar to see its projects. The table lists all ${ranked.length} tools.`, preset: 'tools',
  table: () => ({ cols: ['Tool', 'Projects'], rows: ranked }),
  draw: el => { el.innerHTML = bars(common.map(([k, v]) => ({ k, v, tip: `${k}\n${DATA.projects.filter(p => p.tools.includes(k)).map(p => p.short).join(', ')}` })), 'button'); } });
$('#cTools').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) openTool(b.dataset.go); });
card($('#cMatrix'), { title: 'Where each tool was used', desc: 'Filled cells mark tools used in that project.', preset: 'overlap',
  table: () => ({ cols: ['Project', 'Tools'], rows: DATA.projects.map(p => [p.short, p.tools.join(', ')]) }),
  draw: el => { el.innerHTML = `<table class="matrix"><thead><tr><td></td>${DATA.projects.map(p => `<th scope="col"><span>${esc(p.short)}</span></th>`).join('')}</tr></thead><tbody>${common.map(([t], j) => `<tr><th scope="row">${esc(t)}</th>${DATA.projects.map((p, i) => { const y = p.tools.includes(t); return `<td><i class="${y ? 'y' : ''}" style="--n:${i + j}" role="img" aria-label="${y ? 'Used' : 'Not used'}" data-tip="${esc(`${p.short}: ${y ? 'uses' : 'does not use'} ${t}`)}"></i></td>`; }).join('')}</tr>`).join('')}</tbody></table>`; } });
$('#skillGroups').innerHTML = Object.entries(DATA.skills).map(([g, s]) => `<div class="card"><dt>${g}</dt><dd><ul class="used">${s.map(x => `<li>${esc(x)}</li>`).join('')}</ul></dd></div>`).join('');

/* ---------- SQL console ---------- */
const TABLES = {
  projects: [['id', 'name', 'kind', 'headline'], DATA.projects.map(p => [p.id, p.name, p.kind, `${p.figure} ${p.unit}`])],
  project_tools: [['project_id', 'tool'], DATA.projects.flatMap(p => p.tools.map(t => [p.id, t]))],
  roles: [['org', 'title', 'start_date', 'end_date'], DATA.roles.map(r => [r.org, r.title, r.start, r.end])],
  education: [['name', 'school', 'start_date', 'end_date'], DATA.education.map(r => [r.name, r.org, r.start, r.end])],
  certifications: [['name', 'issuer', 'earned'], DATA.certs.map(c => [c.name, c.org, c.date])],
  skills: [['skill', 'category'], Object.entries(DATA.skills).flatMap(([g, s]) => s.map(x => [x, g]))],
  benchmarks: [['what', 'before', 'after', 'unit'], DATA.benchmarks.map(b => [b.what, b.before, b.after, b.unit])],
  impact: [['metric', 'change_pct', 'org'], DATA.impact.map(i => [i.metric, i.dir === 'down' ? -i.pct : i.pct, i.org])]
};
const PRESETS = {
  tools: ['Most-used tools', `SELECT tool, COUNT(*) AS projects\nFROM project_tools\nGROUP BY tool\nHAVING COUNT(*) > 1\nORDER BY projects DESC, tool;`],
  impact: ['Overall impact', `SELECT metric, change_pct, org\nFROM impact\nORDER BY ABS(change_pct) DESC;`],
  benchmarks: ['Before and after', `SELECT what, before, after, unit,\n       ROUND(100.0 * (before - after) / before) AS pct_saved\nFROM benchmarks\nORDER BY pct_saved DESC;`],
  bigquery: ['BigQuery projects', `SELECT p.name, p.headline\nFROM projects AS p\nJOIN project_tools AS t ON t.project_id = p.id\nWHERE t.tool = 'BigQuery';`],
  timeline: ['Career timeline', `WITH steps AS (\n  SELECT title AS what, org AS place, start_date, end_date FROM roles\n  UNION ALL\n  SELECT name, school, start_date, end_date FROM education\n)\nSELECT what, place, start_date,\n       COALESCE(end_date, 'present') AS end_date\nFROM steps\nORDER BY start_date DESC;`],
  overlap: ['Projects that share tools', `SELECT a.project_id || ' + ' || b.project_id AS pair,\n       COUNT(*) AS shared_tools\nFROM project_tools AS a\nJOIN project_tools AS b\n  ON a.tool = b.tool AND a.project_id < b.project_id\nGROUP BY pair\nHAVING shared_tools > 2\nORDER BY shared_tools DESC, pair;`]
};
$('#presets').innerHTML = Object.entries(PRESETS).map(([k, [n]]) => `<button type="button" data-p="${k}" aria-pressed="false">${n}</button>`).join('');
$('#schema').innerHTML = Object.entries(TABLES).map(([t, [c]]) => `<dt>${t}</dt><dd>${c.join(', ')}</dd>`).join('');
const execSql = (SQL, tables, sql) => {
  const db = new SQL.Database(); // fresh copy each run, so edits never stick
  try {
    for (const [t, [cols, rows]] of Object.entries(tables)) { db.run(`CREATE TABLE ${t} (${cols.join(', ')})`); rows.forEach(r => db.run(`INSERT INTO ${t} VALUES (${cols.map(() => '?')})`, r)); }
    const t0 = performance.now(), res = db.exec(sql).pop();
    return { ms: performance.now() - t0, columns: res && res.columns, values: res && res.values };
  } finally { db.close(); }
};
const ENGINE = 'vendor/sql-asm.js', noEngine = () => new Error('The SQL engine did not load. Check your connection and run the query again.');
let engine = null, queryNo = 0;
const loadEngine = () => engine ||= location.protocol === 'file:'
  ? new Promise((ok, no) => { const s = document.createElement('script'); s.src = ENGINE; s.onload = () => initSqlJs().then(SQL => ok(sql => execSql(SQL, TABLES, sql)), no); s.onerror = () => { engine = null; s.remove(); no(noEngine()); }; document.head.append(s); })
  : new Promise((ok, no) => {
      const code = `const execSql = ${execSql}; let SQL; try { importScripts(${JSON.stringify(new URL(ENGINE, document.baseURI).href)}); SQL = initSqlJs(); SQL.then(() => postMessage({ ready: 1 })); } catch { postMessage({ ready: 0 }); }
        onmessage = async e => { const { id, tables, sql } = e.data; try { postMessage({ id, res: execSql(await SQL, tables, sql) }); } catch (x) { postMessage({ id, err: x.message }); } };`;
      const w = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))), open = new Map(); let id = 0;
      const fail = () => { engine = null; w.terminate(); no(noEngine()); open.forEach(o => o.no(noEngine())); };
      w.onerror = fail;
      w.onmessage = ({ data: d }) => { if (d.ready === 0) return fail(); if (d.ready) return ok(sql => new Promise((y, n) => { open.set(++id, { ok: y, no: n }); w.postMessage({ id, tables: TABLES, sql }); }));
        const o = open.get(d.id); open.delete(d.id); if (d.err) o.no(new Error(d.err)); else o.ok(d.res); };
    });
$$('a[href^="#query"]').forEach(x => x.addEventListener('pointerenter', () => loadEngine().catch(() => {}), { once: true }));
const runSql = async () => {
  const st = $('#qStatus'), out = $('#qResult'), ch = $('#qChart'), no = ++queryNo, sql = $('#sql').value; st.className = 'status';
  try {
    if (!engine) { st.textContent = 'Loading the SQL engine…'; if (!still && location.protocol === 'file:') await new Promise(r => setTimeout(r, 450)); }
    const { ms, columns, values: v } = await (await loadEngine())(sql);
    if (no !== queryNo) return; // a newer query has been started
    out.innerHTML = ch.innerHTML = '';
    if (!v) { st.textContent = 'The query ran and returned no rows.'; return; }
    st.textContent = `${v.length} row${v.length === 1 ? '' : 's'} in ${ms.toFixed(1)} ms${v.length > 200 ? ', showing the first 200' : ''}`;
    out.innerHTML = tableHTML(columns, v.slice(0, 200));
    if (columns.length === 2 && v.length > 1 && v.length <= 20 && v.every(r => typeof r[0] === 'string' && typeof r[1] === 'number' && r[1] >= 0)) ch.innerHTML = bars(v.map(r => ({ k: r[0], v: r[1] })));
    const panel = $('.result'); if (!panel.classList.contains('wait')) play(panel);
  } catch (e) { if (no !== queryNo) return; st.className = 'status err'; st.textContent = e.message; out.innerHTML = ch.innerHTML = ''; }
};
const usePreset = k => { $('#sql').value = PRESETS[k][1]; $$('#presets button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === k)); centre($('#presets'), true); return runSql(); };
// Where the results sit below the fold, go to them
const toResult = () => { const r = $('.result'); if (stacked.matches && r.getBoundingClientRect().top > innerHeight * .6) r.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); };
$('#presets').addEventListener('click', e => { const b = e.target.closest('button'); if (b) usePreset(b.dataset.p); });
$('#run').addEventListener('click', () => runSql().then(toResult));
$('#sql').addEventListener('input', () => $$('#presets button').forEach(b => b.setAttribute('aria-pressed', 'false')));
$('#sql').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runSql(); } });

/* ---------- Contact clock ---------- */
const tick = () => { $('#clock').textContent = `${new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(new Date())} local time`; };
tick(); setInterval(tick, 30000);

/* ---------- Theme ---------- */
const root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)'), dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches;
const labelTheme = () => { $('#theme').innerHTML = icon(dark() ? 'sun' : 'moon'); $('#theme').setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode'); $('meta[name=theme-color]').content = dark() ? '#0e0b0a' : '#fbfaf9'; };
$('#theme').addEventListener('click', () => {
  const to = dark() ? 'light' : 'dark', apply = () => { root.dataset.theme = to; labelTheme(); };
  try { localStorage.setItem('theme', to); } catch {}
  if (still || !document.startViewTransition) return apply();
  // The new theme opens as a circle from the button until it covers the farthest corner
  const b = $('#theme').getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.65,0,.3,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
});
mq.addEventListener('change', labelTheme); labelTheme();

/* ---------- Search ---------- */
{
  const dlg = $('#palette'), inp = $('#palInput'), list = $('#palList'); let at = 0;
  const items = [...$$('#nav a').map(a => ({ n: a.textContent.replace(/\d+$/, '').trim(), t: 'Page', h: a.hash, i: 'grid', w: '' })),
    ...DATA.projects.map(p => ({ n: p.name, t: 'Project', h: `#projects/${p.id}`, i: PICON[p.id], w: p.tools.join(' ') })),
    ...ranked.map(([k, v]) => ({ n: k, t: `${v} project${v > 1 ? 's' : ''}`, tool: k, h: '#projects', i: 'chart', w: '' }))];
  const mark = () => $$('a', list).forEach((a, i) => { a.classList.toggle('on', i === at); if (i === at) a.scrollIntoView({ block: 'nearest' }); });
  const draw = () => { const q = inp.value.trim().toLowerCase(), hit = items.filter(x => `${x.n} ${x.w}`.toLowerCase().includes(q)).slice(0, q ? 20 : 12); at = 0;
    list.innerHTML = hit.map(x => `<a href="${x.h}"${x.tool ? ` data-tool="${esc(x.tool)}"` : ''}>${icon(x.i)}<span>${esc(x.n)}</span><small>${x.t}</small></a>`).join('') || '<p>No matches. Try a tool, such as BigQuery.</p>'; mark(); };
  const open = () => { if (!dlg.open) { inp.value = ''; draw(); dlg.showModal(); inp.focus(); } };
  $('#openSearch').addEventListener('click', open);
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); } });
  inp.addEventListener('input', draw);
  inp.addEventListener('keydown', e => { const as = $$('a', list), d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d && as.length) { e.preventDefault(); at = (at + d + as.length) % as.length; mark(); } if (e.key === 'Enter') { e.preventDefault(); as[at]?.click(); } });
  list.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; dlg.close(); if (a.dataset.tool) { e.preventDefault(); openTool(a.dataset.tool); } });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
}

/* ---------- Phone: header edge and the More sheet ---------- */
addEventListener('scroll', () => root.classList.toggle('scrolled', scrollY > 8), { passive: true });
{
  const dlg = $('#more');
  $('#moreBtn').addEventListener('click', () => dlg.showModal());
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('a,button')) dlg.close(); });
}

/* ---------- Logo and tab icon ----------
   Browsers do not animate a tab icon themselves, so it is drawn frame by frame from the same two lines as the logo. */
const drawLogo = still ? () => {} : (() => {
  const mark = $('.logo'), link = $('link[rel=icon]'), rest = link.href, N = 18, frames = []; let timer = 0;
  const [top, left] = $$('clipPath path', mark).map(p => new Path2D(p.getAttribute('d')));
  const lines = [['.lg-v', '#ff9d68', left], ['.lg-p', '#f9540f', null]].map(([s, color, clip]) => {
    const d = $(s, mark).getAttribute('d'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d);
    return { path: new Path2D(d), len: p.getTotalLength(), color, clip }; });
  const frame = p => {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 64; g.scale(2, 2); g.lineWidth = 4.2; g.clip(top);
    lines.forEach((l, i) => { const q = Math.max(0, Math.min(1, i ? (p - .3) / .7 : p / .3)); if (!q) return;
      g.save(); if (l.clip) g.clip(l.clip); g.strokeStyle = l.color; g.setLineDash([l.len * q, l.len * 2]); g.stroke(l.path); g.restore(); });
    return c.toDataURL();
  };
  const tabIcon = (i = 1) => { clearTimeout(timer); if (i > N) { link.href = rest; return; } link.href = frames[i] ||= frame(easeBoth(i / N)); timer = setTimeout(tabIcon, 55, i + 1); };
  const go = () => { mark.classList.remove('draw'); void mark.getBoundingClientRect(); mark.classList.add('draw'); };
  $('.brand').addEventListener('pointerenter', go);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { go(); tabIcon(); } }); // also when someone comes back to the tab
  return () => { go(); tabIcon(); };
})();

/* ---------- Tabs (each has its own link; old section links still work) ---------- */
let current = null;
const pillEl = document.createElement('i'); pillEl.className = 'glide'; $('#nav').prepend(pillEl);
const glide = () => { let a = $('#nav [aria-current]'); const more = a && !a.offsetWidth; $('#moreBtn').classList.toggle('on', !!more); if (more) a = $('#moreBtn'); if (a) Object.assign(pillEl.style, { width: `${a.offsetWidth}px`, height: `${a.offsetHeight}px`, transform: `translate(${a.offsetLeft}px,${a.offsetTop}px)` }); };
{ const ro = new ResizeObserver(glide); ro.observe($('#nav')); $$('#nav a,#moreBtn').forEach(a => ro.observe(a)); }
let listY = 0; // where the project list was when a project was opened on a small screen
const scroller = () => phone.matches ? document.scrollingElement : $('#main');
const ALIAS = { about: 'overview', hero: 'overview', experience: 'career', certs: 'career', langs: 'contact' };
const route = () => {
  let [tab, sub] = location.hash.slice(1).split('/'); tab = ALIAS[tab] || tab;
  if (tab === 'main' && current) return;
  if (!$$('.view').some(v => v.id === `view-${tab}`)) tab = 'overview';
  const same = tab === current; hideTip();
  if (!same) {
    $$('.view').forEach(v => { v.hidden = v.id !== `view-${tab}`; });
    $$('#nav a').forEach(a => { const on = a.hash === `#${tab}`; if (on) { a.setAttribute('aria-current', 'page'); } else a.removeAttribute('aria-current'); });
    if (current) { scrollTo(0, 0); $('#main').scrollTop = 0; const h = $(`#view-${tab} h1`); h.tabIndex = -1; h.focus({ preventScroll: true }); }
    current = tab; drawLogo(); glide(); requestAnimationFrame(() => pillEl.classList.add('on')); reveal($(`#view-${tab}`));
  }
  const p = tab === 'projects' && DATA.projects.find(x => x.id === sub);
  // Small screens show the list or one project, never both
  const split = $('#view-projects'), was = split.classList.contains('reading'), y = scroller().scrollTop; split.classList.toggle('reading', !!p);
  if (!same && !p) listY = 0;
  if (p) {
    const had = $('#projList').contains(document.activeElement);
    proj = p.id; if (tool && !p.tools.includes(tool)) tool = null; renderProjects(); if (same) play($('#projDetail'));
    if (stacked.matches) { if (same && !was) listY = y; scroller().scrollTop = 0; if (same) $('#projDetail h2').focus({ preventScroll: true }); }
    else if (had) $('#projList [aria-current]').focus({ preventScroll: true });
  } else if (same && was && stacked.matches) { play($('#projList')); $('#projList [aria-current]')?.focus({ preventScroll: true }); scroller().scrollTop = listY; }
  if (tab === 'projects') centre($('#toolFilter'));
  if (tab === 'query') { if (PRESETS[sub]) usePreset(sub); else if (!$('#sql').value) usePreset('tools'); }
};
addEventListener('hashchange', route); route();
}
