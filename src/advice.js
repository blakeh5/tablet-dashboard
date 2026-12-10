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
  if (spare != null) rows.push(['Spare solar today', kwhText(spare)]);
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
  const ac = num(a.ac_budget_kwh);
  if (ac != null) rows.push(['Air con allowed for', kwhText(ac)]);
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
    const updated = adviceTime(now.a.updated);
    body.replaceChildren(...[
      adviceBar(app, now.a),
      rows.length ? h('div', { class: 'adv-rows' }, rows.map(([name, value]) => historyTap(app, s.entity, { class: 'adv-row' }, h('span', { class: 'mute' }, name), h('b', {}, value)))) : null,
      updated ? h('p', { class: 'adv-when' }, `Worked out at ${updated}`) : null,
    ].filter(Boolean));
  }
  return { el: shade, open() { shade.hidden = false; drawn = ''; update(); }, close, update };
}
