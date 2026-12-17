// Energy advice: one line on Home and Energy, and a sheet with the detail behind it.
// The advice itself is worked out in Home Assistant; this only shows one sensor and its attributes.
const ADVICE_TONES = { green: 'good', neutral: 'plain', amber: 'warn', red: 'bad' };
const ADVICE_CHEVRON = 'M9 5l7 7-7 7';

// What the sensor says now, in a form ready to draw.
function adviceNow(app) {
  const s = app.config.advice;
  const stateObj = app.hass?.states[s.entity];
  const bad = problem(app.hass, s.entity);
  if (bad) return { ok: false, title: 'Advice unavailable', tone: 'plain', colour: null, reason: bad, a: {} };
  const look = s.states?.[stateObj.state] || {};
  const a = stateObj.attributes;
  const named = ADVICE_TONES[look.colour];
  return {
    ok: true, state: stateObj.state, a,
    title: look.label || a.title || stateObj.state.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()),
    reason: a.reason || '',
    tone: named || (look.colour ? 'own' : 'plain'),
    colour: named ? null : look.colour || null,
  };
}

function paintTone(el, now) {
  setAttr(el, 'data-tone', now.tone);
  setStyle(el, '--own', now.colour || '');
}

// The line itself. `full` adds the reason after the title.
function adviceLine(app, { full = false, cls = '' } = {}) {
  const dot = h('span', { class: 'adv-dot', 'aria-hidden': 'true' });
  const title = h('b', {});
  const reason = full ? h('span', { class: 'adv-reason' }) : null;
  const el = h('button', { class: `adv-line ${cls}`.trim(), type: 'button', onclick: () => app.openAdvice() }, dot, title, reason, icon(ADVICE_CHEVRON, 20));
  holdHistory(el, app.config.advice.entity);
  return {
    el,
    update() {
      const now = adviceNow(app);
      paintTone(el, now);
      setText(title, now.title);
      if (reason) setText(reason, now.reason);
      setAttr(el, 'aria-label', `Energy advice: ${now.title}${now.reason ? `. ${now.reason}` : ''}. Tap for detail, hold for history.`);
    },
  };
}

const num = (v) => (v == null || v === '' || Number.isNaN(Number(v)) ? null : Number(v));
const kwhText = (v) => `${v.toFixed(1)} kWh`.replace('-', '−');
const centsText = (dollars) => `${Math.round(dollars * 1000) / 10}c`.replace('.0c', 'c');

// "7:30 am", "7:30 am tomorrow" or "7:30 am Fri".
function adviceTime(value, now = Date.now()) {
  const t = Date.parse(value);
  if (Number.isNaN(t)) return null;
  const away = Math.round((midnight(t) - midnight(now)) / DAY);
  return `${formatTime(new Date(t))}${away === 0 ? '' : away === 1 ? ' tomorrow' : away === -1 ? ' yesterday' : ` ${DAYS[new Date(t).getDay()]}`}`;
}

// The figures behind the advice, as rows: [name, value]. Only those the sensor gives.
function adviceRows(a, now = Date.now()) {
  const rows = [];
  const spare = num(a.spare_kwh);
  if (spare != null) rows.push(['Spare solar today', `${Math.round(spare)} kWh`.replace('-', '−')]);
  const margin = num(a.margin_kwh);
  const acMargin = num(a.with_ac_margin_kwh);
  if (margin != null) rows.push(['Margin above reserve', kwhText(margin)]);
  if (acMargin != null) rows.push(['With air con as usual', kwhText(acMargin)]);
  const grid = num(a.grid_kwh);
  const acGrid = num(a.with_ac_grid_kwh);
  if ((grid ?? 0) > 0 || (acGrid ?? 0) > 0) {
    const from = adviceTime(a.grid_from, now);
    rows.push(['From the grid', `${kwhText(grid ?? 0)}${acGrid != null && acGrid !== grid ? `, ${kwhText(acGrid)} with air con` : ''}${from ? `, from ${from}` : ''}`]);
  }
  const full = adviceTime(a.full_at, now);
  if (full) rows.push(['Battery full', full]);
  const takeover = adviceTime(a.takeover_at, now);
  if (takeover) rows.push(['Solar takes over', takeover]);
  const buy = num(a.buy_price);
  const sell = num(a.sell_price);
  if (buy != null || sell != null) {
    const parts = [buy != null ? `buy ${centsText(buy)}` : null, sell != null ? `feed-in ${centsText(sell)}` : null].filter(Boolean).join(', ');
    rows.push(['Prices', `${parts.replace(/^./, (c) => c.toUpperCase())}${a.tariff === 'flat' ? ', flat rate' : a.tariff ? `, ${String(a.tariff).replace(/_/g, ' ')}` : ''}`]);
  }
  return rows;
}

// Battery now against the lowest it is expected to reach, with and without the air con.
function adviceBar(app, a) {
  const s = app.config.advice;
  const level = numberOf(app.hass, s.battery);
  const size = s.battery_kwh;
  const reserve = size && num(a.reserve_kwh) != null ? num(a.reserve_kwh) / size * 100 : null;
  const lowest = num(a.lowest_pct);
  const acLowest = num(a.with_ac_lowest_pct);
  if (level == null && lowest == null) return null;
  const at = (pct) => `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`;
  const track = h('span', { class: 'adv-track', 'aria-hidden': 'true' });
  if (reserve != null) { const r = h('span', { class: 'adv-reserve' }); r.style.width = at(reserve); track.append(r); }
  if (level != null) { const f = h('span', { class: 'adv-fill' }); f.style.width = at(level); track.append(f); }
  for (const [pct, cls] of [[lowest, 'adv-low'], [acLowest, 'adv-low ac']]) {
    if (pct == null || (cls.includes('ac') && pct === lowest)) continue;
    const m = h('span', { class: cls }); m.style.left = at(pct); track.append(m);
  }
  const when = adviceTime(a.lowest_at);
  const key = (cls, text) => h('span', { class: 'adv-key' }, h('i', { class: cls }), text);
  const words = [
    level != null ? `Now ${Math.round(level)}%` : null,
    lowest != null ? `lowest ${Math.round(lowest)}%${when ? ` at ${when}` : ''}` : null,
    acLowest != null && acLowest !== lowest ? `${Math.round(acLowest)}% with air con` : null,
  ].filter(Boolean).join(', ');
  return historyTap(app, s.battery, { class: 'adv-battery', 'aria-label': `Battery: ${words}. Battery history` },
    h('div', { class: 'adv-bar-head' }, h('b', {}, 'Battery'), h('span', { class: 'mute' }, when ? `lowest before ${adviceTime(a.takeover_at) || when}` : '')),
    track,
    h('div', { class: 'adv-keys' },
      level != null ? key('k-now', `Now ${Math.round(level)}%`) : null,
      lowest != null ? key('k-low', `Lowest ${Math.round(lowest)}%`) : null,
      acLowest != null && acLowest !== lowest ? key('k-ac', `With air con ${Math.round(acLowest)}%`) : null,
      reserve != null ? key('k-res', `Reserve ${Math.round(reserve)}%`) : null));
}


// The battery forecast the sensor works out: [{ at, pct, load, solar, with_ac_pct }] in half-hours, from now.
// Drawn dotted, as it is an estimate. Without the series, the sheet just has the bar.
const ADV_CHART = { width: 536, height: 140, top: 8 };
function adviceSeries(a) {
  if (!Array.isArray(a.forecast)) return [];
  return a.forecast.map((p) => ({ at: Date.parse(p?.at ?? p?.time), pct: num(p?.pct), ac: num(p?.with_ac_pct), load: num(p?.load), solar: num(p?.solar) }))
    .filter((p) => !Number.isNaN(p.at) && (p.pct != null || p.ac != null)).sort((x, y) => x.at - y.at);
}

function adviceChart(app, a) {
  const s = app.config.advice;
  const list = adviceSeries(a);
  if (list.length < 2) return null;
  const from = list[0].at;
  const to = list.at(-1).at;
  const x = (t) => ((t - from) / (to - from) * ADV_CHART.width).toFixed(1);
  const y = (v) => (ADV_CHART.height - Math.max(0, Math.min(100, v)) / 100 * (ADV_CHART.height - ADV_CHART.top)).toFixed(1);
  const path = (name) => {
    let d = '';
    let pen = false;
    for (const p of list) {
      if (p[name] == null) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${x(p.at)} ${y(p[name])}`;
      pen = true;
    }
    return d;
  };
  const parts = [];
  const reserve = s.battery_kwh && num(a.reserve_kwh) != null ? num(a.reserve_kwh) / s.battery_kwh * 100 : null;
  if (reserve != null) {
    parts.push(svg('path', { d: `M0 ${y(reserve)}H${ADV_CHART.width}`, 'stroke-dasharray': '2 5', style: 'stroke:var(--mute)' }));
    parts.push(svg('text', { x: ADV_CHART.width, y: (Number(y(reserve)) - 5).toFixed(1), class: 'en-axis', 'text-anchor': 'end' }, 'Reserve'));
  }
  const takeover = Date.parse(a.takeover_at);
  if (takeover > from && takeover < to) parts.push(svg('path', { d: `M${x(takeover)} 0V${ADV_CHART.height}`, style: 'stroke:var(--line)', 'stroke-width': 2 }));
  for (const [name, colour, width] of [['ac', '#f2a007', 3], ['pct', 'var(--bat)', 3.5]]) {
    const d = path(name);
    if (d) parts.push(svg('path', { d, fill: 'none', 'stroke-width': width, 'stroke-linejoin': 'round', 'stroke-dasharray': '3 6', style: `stroke:${colour}` }));
  }
  parts.push(svg('path', { d: `M0 ${ADV_CHART.height}H${ADV_CHART.width}`, style: 'stroke:var(--line)' }));
  // The lowest point of each line gets a dot.
  for (const [name, colour] of [['ac', '#f2a007'], ['pct', 'var(--bat)']]) {
    const known = list.filter((p) => p[name] != null);
    if (!known.length) continue;
    const low = known.reduce((m, p) => (p[name] < m[name] ? p : m));
    if (low === known[0]) continue;
    parts.push(svg('circle', { cx: x(low.at), cy: y(low[name]), r: 6, style: `fill:${colour};stroke:var(--card);stroke-width:2px` }));
  }
  // Time marks every few hours, on the hour.
  const marks = [];
  for (let t = Math.ceil(from / HOUR) * HOUR; t < to; t += HOUR) {
    if (new Date(t).getHours() % 3 === 0 && Number(x(t)) > 16 && Number(x(t)) < ADV_CHART.width - 16) marks.push(t);
  }
  parts.push(svg('text', { x: 0, y: ADV_CHART.height + 22, class: 'en-axis' }, 'Now'));
  for (const t of marks) parts.push(svg('text', { x: x(t), y: ADV_CHART.height + 22, class: 'en-axis', 'text-anchor': 'middle' }, shortHour(t)));
  const lowest = list.filter((p) => p.pct != null).reduce((m, p) => (m == null || p.pct < m.pct ? p : m), null);
  const words = lowest ? `Battery forecast, lowest ${Math.round(lowest.pct)}% at ${formatTime(new Date(lowest.at))}` : 'Battery forecast';
  return historyTap(app, s.battery, { class: 'adv-open', 'aria-label': `${words}. Battery history` },
    svg('svg', { class: 'adv-chart', viewBox: `0 0 ${ADV_CHART.width} ${ADV_CHART.height + 30}`, role: 'img', 'aria-label': words }, parts));
}

// The sheet. Built once; drawn again only when what it shows changes.
function adviceSheet(app) {
  const s = app.config.advice;
  const head = h('div', { class: 'adv-head' });
  const body = h('div', { class: 'adv-body' });
  const close = () => { shade.hidden = true; drawn = ''; };
  const sheet = h('div', { class: 'sheet adv-sheet', role: 'dialog', 'aria-label': 'Energy advice' }, head, body,
    h('button', { type: 'button', class: 'strong', onclick: close }, 'Close'));
  const shade = h('div', { class: 'shade adv-shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  let drawn = '';

  function update() {
    if (shade.hidden || !app.hass) return;
    const now = adviceNow(app);
    const level = numberOf(app.hass, s.battery);
    const key = JSON.stringify([now, level == null ? null : Math.round(level), new Date().getDate()]);
    if (key === drawn) return;
    drawn = key;
    const badge = historyTap(app, s.entity, { class: 'adv-badge', 'aria-label': `${now.title}. Advice history` }, h('span', { class: 'adv-dot', 'aria-hidden': 'true' }), now.title);
    paintTone(badge, now);
    head.replaceChildren(badge, now.reason ? h('p', { class: 'adv-why' }, now.reason) : null);
    if (!now.ok) { body.replaceChildren(); return; }
    const rows = adviceRows(now.a);
    const chart = adviceChart(app, now.a);
    const updated = adviceTime(now.a.updated);
    body.replaceChildren(...[
      chart ? h('div', { class: 'adv-forecast' }, h('div', { class: 'adv-bar-head' }, h('b', {}, 'Battery forecast'), h('span', { class: 'mute' }, 'estimate')), chart,
        h('div', { class: 'adv-keys' }, h('span', { class: 'adv-key' }, h('i', { class: 'k-now' }), 'As things are'), adviceSeries(now.a).some((q) => q.ac != null) ? h('span', { class: 'adv-key' }, h('i', { class: 'k-ac' }), 'With air con as usual') : null, h('span', { class: 'adv-key' }, h('i', { class: 'k-res' }), 'Reserve'))) : adviceBar(app, now.a),
      rows.length ? h('div', { class: 'adv-rows' }, rows.map(([name, value]) => historyTap(app, s.entity, { class: 'adv-row' }, h('span', { class: 'mute' }, name), h('b', {}, value)))) : null,
      updated ? h('p', { class: 'adv-when' }, `Worked out at ${updated}`) : null,
      app.thinking ? h('button', { type: 'button', class: 'adv-think', onclick: () => app.openThinking() }, 'Smart AC thinking', icon(ADVICE_CHEVRON, 20)) : null,
    ].filter(Boolean));
  }
  return { el: shade, open() { shade.hidden = false; drawn = ''; update(); }, close, update };
}
