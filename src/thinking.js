// Smart AC's thinking: a sheet over any page with what Smart AC wants now and why, today on a chart,
// and what it planned, did and saw changed by hand. It opens from the Smart AC box on the Air con page,
// the Smart AC line on Home's air con card and the energy advice sheet.
// All of it comes from Home Assistant: the plan sensor (`smart.plan`) for now, and the log sensor
// (`smart.log`, the last 10 of each kind) with Home Assistant's own history of it for earlier.

const THINK_KINDS = { plan: 'Plan', did: 'Smart', you: 'By hand', advice: 'Advice' };
const THINK_FILTERS = [['all', 'All'], ['plan', 'Plans'], ['did', 'Smart'], ['you', 'By hand']];
const THINK_CHART = { width: 640, phoneWidth: 400, height: 170, top: 12, left: 40, right: 40 };
const THINK_HOURS = 12; // the chart reaches back to midnight, and at least this far
const THINK_LIST_HOURS = 24; // the list of what happened reaches back this far
const THINK_POLL = 60000;

// Smart AC's settings, joined from Home's air con card and the Air con page.
function thinkingSettings(config) {
  const home = config.pages.home || {};
  const air = config.pages.aircon || {};
  const smart = { ...(home.aircon?.smart || {}), ...(air.smart || {}) };
  if (!smart.plan && !smart.log) return null;
  const names = {};
  for (const room of ['up', 'down'].flatMap((f) => asList((air.rooms || home.rooms)?.[f]))) {
    if (room?.name && room.smart !== false) names[String(room.smart_name || room.name).toLowerCase()] = room.name;
  }
  return {
    smart, names,
    entity: air.entity || home.aircon?.entity || null,
    temperature: air.temperature || home.aircon?.temperature || null,
    battery: config.advice?.battery || home.energy?.battery || null,
    advice: config.advice?.entity || null,
  };
}

// "12:19 PM" as Smart AC writes it, in the dashboard's own style, and no "House ?°" when it has no reading.
function thinkingText(text) {
  return String(text || '')
    .replace(/^\(practice\)\s*/i, '')
    .replace(/\b(\d{1,2}:\d\d)\s*([AP])M\b/gi, (m, t, x) => `${t} ${x.toLowerCase()}m`)
    .replace(/\bHouse \?°,?\s*(\w?)/g, (m, c) => c.toUpperCase())
    .replace(/(\d+\.\d\d+)°/g, (m, n) => `${Number(n).toFixed(1)}°`)
    .replace(/\s+/g, ' ').trim();
}

// One list from the log sensor's three lists: [{ at, kind, text, practice }], newest first, each once.
function thinkingEntries(attrs, into = new Map()) {
  for (const kind of ['thinking', 'did', 'you']) {
    for (const e of asList(attrs?.[kind])) {
      const at = Date.parse(e?.at);
      if (Number.isNaN(at) || !e.text) continue;
      const k = kind === 'thinking' ? 'plan' : kind;
      const key = `${k}|${Math.round(at / 1000)}|${e.text}`;
      if (!into.has(key)) into.set(key, { at, kind: k, text: thinkingText(e.text), practice: /^\(practice\)/i.test(e.text) });
    }
  }
  return into;
}

// Lines that name who made a change: "Changed by Sam: AC off (was cool 23°, fan low)." The older lines about the
// same change have no name, and may put a change made just after Smart AC's own down to Smart AC, so they give way.
const CHANGED_BY = /^Changed by ([^:]+): (.+)$/;
const SAME_CHANGE = [[/^AC /, /^(AC changed by hand|Turned the AC|Changed the AC)/], [/ damper /, / damper set to .* by hand/], [/ ceiling fan /, / ceiling fan changed by hand/], [/^Smart AC pause/, /^(Paused until|Resumed)/]];
function thinkingNamed(list) {
  const named = list.map((e) => [e, CHANGED_BY.exec(e.text)?.[2]]).filter(([, what]) => what);
  if (!named.length) return list;
  const room = (text) => text.split(/ (?:damper|ceiling fan) /)[0];
  return list.filter((e) => CHANGED_BY.test(e.text) || !named.some(([n, what]) => Math.abs(n.at - e.at) < 12000
    && SAME_CHANGE.some(([a, b], i) => a.test(what) && b.test(e.text) && (i === 0 || i === 3 || room(what) === room(e.text)))));
}

// Who last changed the air con itself, for the Air con page: "Turned off by Sam, 9:41 pm".
function lastChange(attrs) {
  const list = thinkingNamed([...thinkingEntries({ did: attrs?.did, you: attrs?.you }).values()]);
  for (const e of list.sort((a, b) => b.at - a.at)) {
    if (e.practice) continue;
    const by = CHANGED_BY.exec(e.text);
    const ac = by && /^AC (.+?)(?: \(was (.+)\))?\.?$/.exec(by[2]);
    const at = formatTime(new Date(e.at));
    if (ac) return `${ac[1] === 'off' ? 'Turned off' : ac[2] === 'off' ? 'Turned on' : 'Changed'} by ${by[1]}, ${at}`;
    const smart = /^(Turned the AC on|Turned the AC off|Changed the AC)/.exec(e.text)?.[1];
    if (smart) return `${smart.replace(' the AC', '')} by Smart AC, ${at}`;
    if (/^AC changed by hand/.test(e.text)) return `Changed by hand, ${at}`;
  }
  return '';
}

// Plans repeat every few minutes with only the readings changed: one row for each run of the same plan.
// "Wants the AC off: only some rooms off target. House 23.4°, energy tight." -> "Wants the AC off: only some rooms off target."
function thinkingFold(list) {
  const out = [];
  const head = (text) => text.split(/\.\s+House\b/)[0];
  for (const e of list) { // newest first
    const last = out.at(-1);
    // The same line twice within a few seconds is one event written twice.
    if (last && e.kind === last.kind && e.text === last.text && Math.abs((last.from ?? last.at) - e.at) < 5000) continue;
    if (last && e.kind === 'plan' && last.kind === 'plan' && head(e.text) === head(last.text) && e.practice === last.practice) {
      last.count = (last.count || 1) + 1;
      last.from = e.at;
      continue;
    }
    out.push({ ...e });
  }
  return out;
}

// What the AC is doing in plain words: "Cool to 22°", "AC off".
function thinkingWants(plan) {
  if (!plan?.mode || plan.mode === 'off') return 'AC off';
  const to = plan.setpoint != null ? ` to ${plan.setpoint}°` : '';
  return plan.mode === 'cool' ? `Cool${to}` : plan.mode === 'heat' ? `Heat${to}` : `${MODES[plan.mode] || plan.mode}${to}`;
}

function thinkingDuration(hours) {
  if (hours == null || !(hours > 0)) return null;
  const mins = Math.round(hours * 60 / 5) * 5;
  if (mins < 60) return `about ${Math.max(5, mins)} minutes`;
  const h2 = Math.round(hours * 2) / 2;
  return `about ${h2} hour${h2 === 1 ? '' : 's'}`;
}

// The reasons, as rows: [name, text, extra element]. Only those the plan sensor gives.
function thinkingReasons(s, attrs) {
  const plan = attrs?.plan || {};
  const inputs = attrs?.inputs || {};
  const energy = attrs?.energy || {};
  const rows = [];
  const mean = num(plan.mean ?? inputs.all_mean);
  const season = plan.mode === 'heat' || (plan.mode !== 'cool' && plan.season === 'heat') ? 'heat' : 'cool';
  const target = num(season === 'heat' ? plan.heat_target : plan.cool_target);
  if (mean != null) {
    const off = target != null ? mean - target : null;
    const side = off == null ? '' : Math.abs(off) < 0.05 ? `, right on the ${target}° target` : `, which is ${Math.abs(off).toFixed(1)}° ${off > 0 ? 'over' : 'under'} the ${target}° ${season} target`;
    const time = plan.mode && plan.mode !== 'off' ? thinkingDuration(num(energy.est_hours_to_target)) : null;
    rows.push(['House', `${mean.toFixed(1)}°${side}.${time ? ` ${time.replace(/^./, (c) => c.toUpperCase())} to get there.` : ''}`]);
  }
  const zones = inputs.zones && typeof inputs.zones === 'object' ? Object.entries(inputs.zones) : [];
  const votes = plan.votes || {};
  if (zones.length) {
    const nameOf = (z) => s.names[z] || z.replace(/^./, (c) => c.toUpperCase());
    const read = zones.filter(([, z]) => num(z?.temp) != null).sort((a, b) => b[1].temp - a[1].temp);
    const none = zones.filter(([, z]) => num(z?.temp) == null).map(([k]) => nameOf(k));
    const over = (t) => (target == null ? false : season === 'heat' ? t < target : t > target);
    const count = num(votes[season]);
    const needed = num(plan.votes_needed);
    const words = count != null && num(votes.zones) != null
      ? `${count} of ${votes.zones} rooms ${season === 'heat' ? 'under' : 'over'} ${target ?? ''}°.${needed != null ? ` It needs ${needed} to ${season}.` : ''}`
      : `${read.filter(([, z]) => over(z.temp)).length} of ${read.length} rooms ${season === 'heat' ? 'under' : 'over'} target.`;
    const chips = h('span', { class: 'think-rooms' },
      read.map(([k, z]) => h('span', { 'data-over': over(z.temp) ? season : '' }, `${nameOf(k)} ${Number(z.temp).toFixed(1)}°`)),
      none.length ? h('span', {}, `${none.join(', ')}: no sensor`) : null);
    rows.push(['Room vote', words, chips]);
  }
  const soc = num(energy.soc);
  const proj = num(energy.proj_pct);
  if (energy.tier || soc != null) {
    const parts = [];
    if (soc != null) parts.push(`Battery ${Math.round(soc)}% now${proj != null ? ` and ${Math.round(proj)}% by ${energy.proj_at || 'sunset'}${plan.mode && plan.mode !== 'off' ? ' with the AC on' : ''}` : ''}.`);
    const solar = num(energy.solcast_remaining_kwh);
    if (solar != null && energy.solar_hours) parts.push(`${Math.round(solar)} kWh of solar still to come today.`);
    const tier = energy.tier || plan.tier;
    rows.push(['Energy', `${tier ? `${String(tier).replace(/^./, (c) => c.toUpperCase())}. ` : ''}${parts.join(' ')}`.trim()]);
  }
  const outside = num(inputs.outdoor);
  const top = num(inputs.fmax);
  if (outside != null || top != null) rows.push(['Outside', [outside != null ? `${outside.toFixed(1)}° now` : null, top != null ? `${top.toFixed(1)}° top today` : null].filter(Boolean).join(', ') + '.']);
  if (plan.waiting) rows.push(['Waiting', 'Holding off a few minutes first: a start warning, or the AC changed recently.']);
  const missing = asList(inputs.missing);
  if (missing.length) rows.push(['Missing', `${missing.length} sensor${missing.length === 1 ? '' : 's'} not reporting, so ${missing.length === 1 ? 'it is' : 'they are'} left out.`]);
  return rows;
}

// A value at a time from a list of [time, value] changes, oldest first.
function thinkingAt(list, t) {
  let v = null;
  for (const [at, x] of list) { if (at > t) break; v = x; }
  return v;
}

function thinkingChart(app, s, data, from, to, onMark) {
  const { height, top, left, right } = THINK_CHART;
  // Narrower on the phone, so its words stay big enough to read at the phone's width.
  const width = app.stage?.hasAttribute('data-phone') ? THINK_CHART.phoneWidth : THINK_CHART.width;
  const x = (t) => left + (t - from) / (to - from) * (width - left - right);
  const temps = data.temp.filter(([, v]) => v != null);
  const lo = Math.floor(Math.min(21, ...temps.map(([, v]) => v), ...(data.target != null ? [data.target - 1] : [])));
  const hi = Math.ceil(Math.max(26, ...temps.map(([, v]) => v), ...(data.target != null ? [data.target + 1] : [])));
  const yT = (v) => height - (v - lo) / (hi - lo) * (height - top);
  const yB = (v) => height - Math.max(0, Math.min(100, v)) / 100 * (height - top);
  const line = (list, y) => {
    let d = '';
    let pen = false;
    for (const [t, v] of list) {
      if (v == null) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${x(Math.max(from, t)).toFixed(1)} ${y(v).toFixed(1)}`;
      pen = true;
    }
    return d;
  };
  // Changes become steps that run on to now.
  const steps = (list) => {
    const out = [];
    for (const [t, v] of list) { if (out.length) out.push([t, out.at(-1)[1]]); out.push([t, v]); }
    if (out.length) out.push([to, out.at(-1)[1]]);
    return out;
  };
  const parts = [];
  if (data.target != null) {
    parts.push(svg('path', { d: `M${left} ${yT(data.target).toFixed(1)}H${width - right}`, class: 'think-target' }));
  }
  for (let v = Math.ceil(lo / 2) * 2; v <= hi; v += 2) parts.push(svg('text', { x: width - right + 6, y: (yT(v) + 5).toFixed(1), class: 'en-axis' }, `${v}°`));
  for (const v of [50, 100]) parts.push(svg('text', { x: left - 6, y: (yB(v) + (v === 100 ? 10 : 5)).toFixed(1), class: 'en-axis', 'text-anchor': 'end' }, `${v}%`));
  const bat = line(steps(data.battery), yB);
  if (bat) parts.push(svg('path', { d: bat, class: 'think-bat' }));
  const temp = line(steps(data.temp), yT);
  if (temp) parts.push(svg('path', { d: temp, class: 'think-temp' }));
  parts.push(svg('path', { d: `M${left} ${height}H${width - right}`, style: 'stroke:var(--line)' }));
  // When the AC ran, as a bar under the chart.
  const barY = height + 8;
  parts.push(svg('text', { x: left - 6, y: barY + 10, class: 'en-axis', 'text-anchor': 'end' }, 'AC'));
  let on = null;
  const spans = [];
  for (const [t, v] of [...data.ac, [to, null]]) {
    const running = v != null && v !== 'off' && v !== 'unavailable' && v !== 'unknown';
    if (running && on == null) on = Math.max(from, t);
    if (!running && on != null) { spans.push([on, t]); on = null; }
  }
  for (const [a, b] of spans) parts.push(svg('rect', { x: x(a).toFixed(1), y: barY, width: Math.max(3, x(b) - x(a)).toFixed(1), height: 10, rx: 3, class: 'think-ac' }));
  // Markers for what Smart AC did to the AC itself and for changes by hand, each with its row.
  const marks = [];
  for (const e of data.entries) {
    if (e.at < from || e.at > to) continue;
    const label = e.kind === 'you' ? (/^AC changed|^Paused|^Resumed|^Changed by [^:]+: (AC|Smart AC)/.test(e.text) ? 'Hand' : null)
      : e.kind === 'did' ? (/Turned the AC on/.test(e.text) ? 'On' : /Turned the AC off/.test(e.text) ? 'Off' : /Changed the AC/.test(e.text) ? 'Set' : null) : null;
    if (!label) continue;
    if (marks.some((m) => m.label === label && Math.abs(m.at - e.at) < 10 * 60000)) continue;
    marks.push({ at: e.at, label, entry: e });
  }
  marks.sort((a, b) => a.at - b.at);
  let lastX = -99;
  for (const m of marks) {
    const mx = x(m.at);
    const g = svg('g', { class: 'think-mark', 'data-kind': m.label === 'Hand' ? 'you' : 'did', role: 'button', tabindex: '0', 'aria-label': `${m.label} at ${formatTime(new Date(m.at))}` },
      svg('path', { d: `M${mx.toFixed(1)} ${barY + 12}V${height - 14}` }),
      mx - lastX > 26 ? svg('text', { x: mx.toFixed(1), y: height - 18, 'text-anchor': 'middle' }, m.label) : null);
    if (mx - lastX > 26) lastX = mx;
    g.addEventListener('click', () => onMark(m.entry));
    parts.push(g);
  }
  // Now, and the hours.
  parts.push(svg('path', { d: `M${x(to).toFixed(1)} 0V${barY + 10}`, class: 'think-now' }));
  for (let t = threeHourly(from); t <= to; t += 3 * HOUR) {
    if (x(to) - x(t) < 30) continue;
    parts.push(svg('text', { x: x(t).toFixed(1), y: barY + 34, class: 'en-axis', 'text-anchor': 'middle' }, shortHour(t)));
  }
  parts.push(svg('text', { x: x(to).toFixed(1), y: barY + 34, class: 'en-axis', 'text-anchor': 'middle' }, 'Now'));
  const tempNow = temps.at(-1)?.[1];
  const words = `Today: house temperature${tempNow != null ? ` now ${tempNow.toFixed(1)}°` : ''}, battery and when the AC ran`;
  return svg('svg', { class: 'think-chart', viewBox: `0 0 ${width} ${barY + 40}`, role: 'img', 'aria-label': words }, parts);
}

function thinkingSheet(app) {
  const s = thinkingSettings(app.config);
  if (!s) return null;
  let filter = 'all';
  let lit = null; // the entry picked on the chart
  let past = null; // from Home Assistant's history: { entries, temp, battery, ac, advice, from, logKept }
  let drawn = '';
  let busy = false;

  const flags = h('div', { class: 'think-flags' });
  const wantsLabel = h('p', { class: 'think-label' });
  const wants = h('b', {});
  const why = h('span', { class: 'mute' });
  const reasons = h('div', { class: 'think-reasons' });
  const advice = s.advice ? h('button', { type: 'button', class: 'think-advice', onclick: () => { close(); app.openAdvice(); } }) : null;
  const now = h('div', { class: 'think-now-side' }, flags, h('div', {}, wantsLabel, h('div', { class: 'think-wants' }, wants, why)), reasons, advice);

  const chartBox = h('div', { class: 'think-chartbox' });
  const keys = h('div', { class: 'adv-keys' },
    h('span', { class: 'adv-key' }, h('i', { class: 'k-temp' }), 'House temperature'),
    h('span', { class: 'adv-key' }, h('i', { class: 'k-now' }), 'Battery'),
    h('span', { class: 'adv-key' }, h('i', { class: 'k-target' }), 'Target'),
    h('span', { class: 'adv-key' }, h('i', { class: 'k-ac' }), 'AC running'));
  const chips = h('div', { class: 'think-chips' }, THINK_FILTERS.map(([v, name]) => h('button', { type: 'button', 'data-f': v, onclick: () => { filter = v; drawList(); } }, name)));
  const list = h('div', { class: 'think-list' });
  const right = h('div', { class: 'think-right' }, h('div', { class: 'think-chartcard' }, chartBox, keys),
    h('div', { class: 'think-listhead' }, h('p', { class: 'think-label' }, 'What happened'), chips), list);

  const close = () => { shade.hidden = true; drawn = ''; lit = null; poll.stop(); };
  // On the tablet a sheet with Close; on the phone a page of its own, with Back at the top and one column that scrolls.
  const cols = h('div', { class: 'think-cols' }, now, right);
  const sheet = h('div', { class: 'sheet think-sheet', role: 'dialog', 'aria-label': 'Smart AC thinking' },
    h('div', { class: 'think-head' },
      h('button', { type: 'button', class: 'think-back', 'aria-label': 'Back', onclick: close }, icon('M15 5l-7 7 7 7', 24), 'Back'),
      h('h2', {}, 'Smart AC and energy'), h('button', { type: 'button', class: 'strong', onclick: close }, 'Close')),
    cols);
  const shade = h('div', { class: 'shade think-shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);

  const smartOn = () => !s.smart.enabled || app.hass.states[s.smart.enabled]?.state === 'on';
  const pausedUntil = () => {
    const t = app.hass.states[s.smart.paused_until]?.attributes.timestamp * 1000;
    return t > Date.now() ? new Date(t) : null;
  };

  // Home Assistant's history: readings since midnight (or the last 12 hours, if longer) for the chart,
  // and every copy of the log over the last 24 hours for the list.
  let fullCopy = null;
  async function load() {
    const end = Date.now();
    const from = Math.min(midnight(end), end - THINK_HOURS * HOUR);
    const listFrom = Math.min(from, end - THINK_LIST_HOURS * HOUR);
    const plain = [s.temperature, s.battery, s.entity].filter((id) => id && app.hass.states[id]);
    const full = [s.smart.log, s.advice].filter((id) => id && app.hass.states[id]);
    const ask = (ids, attrs) => (ids.length ? app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(attrs ? listFrom : from).toISOString(), end_time: new Date(end).toISOString(),
      entity_ids: ids, minimal_response: !attrs, no_attributes: !attrs, significant_changes_only: false,
    }) : Promise.resolve({}));
    // The log's 24 hours of copies are large, so they are asked for again only when the log or the
    // advice has changed, or every 10 minutes; the readings for the chart come every minute.
    const stamp = JSON.stringify(full.map((id) => app.hass.states[id]?.last_updated));
    const fresh = !fullCopy || stamp !== fullCopy.stamp || end - fullCopy.at > 10 * 60000;
    const [a, b] = await Promise.all([ask(plain, false), fresh ? ask(full, true) : Promise.resolve(fullCopy.b)]);
    if (fresh) fullCopy = { stamp, at: end, b };
    const changes = (id, read = (x) => x.s) => (a[id] || b[id] || []).map((x) => [(x.lu ?? x.lc) * 1000, read(x)]);
    const number = (x) => { const n = Number(x.s); return Number.isFinite(n) ? n : null; };
    const entries = new Map();
    const copies = b[s.smart.log] || [];
    for (const x of copies) thinkingEntries(x.a, entries);
    // Energy advice: a row each time its advice changed.
    const adviceRows = [];
    let was = null;
    for (const x of b[s.advice] || []) {
      const title = x.a?.title || x.s;
      if (!title || x.s === 'unavailable' || title === was) continue;
      if (was != null) adviceRows.push({ at: (x.lu ?? x.lc) * 1000, kind: 'advice', text: `Energy advice changed to ${title}${x.a?.reason ? `: ${x.a.reason}` : '.'}` });
      was = title;
    }
    past = {
      from, listFrom, entries, advice: adviceRows, logKept: copies.length > 1,
      temp: s.temperature ? changes(s.temperature, number) : [],
      battery: s.battery ? changes(s.battery, number) : [],
      ac: s.entity ? changes(s.entity) : [],
    };
    drawn = '';
    update();
    return true;
  }
  const poll = poller(app, async () => { if (busy) return true; busy = true; try { return await load(); } finally { busy = false; } }, THINK_POLL);

  // Everything to list: the history's copies, the sensor as it is now, and advice changes.
  function allEntries() {
    const map = new Map(past?.entries || []);
    thinkingEntries(app.hass.states[s.smart.log]?.attributes, map);
    const from = past?.listFrom ?? Date.now() - THINK_LIST_HOURS * HOUR;
    return [...thinkingNamed([...map.values()]), ...(past?.advice || [])].filter((e) => e.at >= from).sort((x, y) => y.at - x.at);
  }

  function drawList() {
    for (const b of chips.children) setAttr(b, 'aria-pressed', b.dataset.f === filter);
    const rows = thinkingFold(allEntries().filter((e) => filter === 'all' || e.kind === filter || (filter === 'plan' && e.kind === 'advice')));
    const today = midnight(Date.now());
    let day = null;
    const out = [];
    for (const e of rows) {
      const d = midnight(e.at);
      if (d !== day) { day = d; out.push(h('p', { class: 'think-day' }, d === today ? 'Today' : d === today - DAY ? 'Yesterday' : DAYS[new Date(d).getDay()])); }
      const when = e.count ? `${formatTime(new Date(e.from))} to ${formatTime(new Date(e.at))}` : formatTime(new Date(e.at));
      const by = CHANGED_BY.exec(e.text); // the name goes in the tag
      const row = h('div', { class: 'think-row', 'data-kind': e.kind, 'data-lit': lit && lit.at === e.at && lit.text === e.text ? 'true' : 'false' },
        h('time', {}, formatTime(new Date(e.at)).replace(/ ([ap]m)$/, ' $1')),
        h('span', { class: 'think-tag', 'data-kind': e.kind }, by ? by[1].replace(/^the /, '').replace(/^./, (c) => c.toUpperCase()) : THINK_KINDS[e.kind]),
        h('span', { class: 'think-text' }, e.practice ? h('b', { class: 'think-practice' }, 'Practice ') : null, by ? by[2] : e.text,
          e.count ? h('small', {}, `${e.count} plans the same, ${when}`) : null));
      out.push(row);
    }
    if (!rows.length) out.push(h('p', { class: 'think-empty' }, filter === 'all' ? 'Nothing recorded in the last 24 hours.' : 'None of these in the last 24 hours.'));
    else if (past && !past.logKept && s.smart.log) out.push(h('p', { class: 'think-empty' }, 'Home Assistant keeps only the latest 10 of each here, so earlier ones are missing.'));
    list.replaceChildren(...out);
    const litRow = list.querySelector('[data-lit=true]');
    if (litRow) litRow.scrollIntoView?.({ block: 'nearest' });
  }

  function drawChart() {
    if (!past || (!past.temp.length && !past.battery.length && !past.ac.length)) { chartBox.replaceChildren(h('p', { class: 'think-empty' }, past ? 'No readings to draw.' : 'Loading today…')); return; }
    const plan = app.hass.states[s.smart.plan]?.attributes?.plan || {};
    const target = num(plan.mode === 'heat' || (plan.mode !== 'cool' && plan.season === 'heat') ? plan.heat_target : plan.cool_target);
    const nowT = Date.now();
    const add = (list, id, read) => {
      const v = read(id);
      return id && v != null ? [...list, [nowT, v]] : list;
    };
    const data = {
      target,
      temp: add(past.temp, s.temperature, (id) => numberOf(app.hass, id)),
      battery: add(past.battery, s.battery, (id) => numberOf(app.hass, id)),
      ac: add(past.ac, s.entity, (id) => app.hass.states[id]?.state),
      entries: allEntries(),
    };
    const pick = (e) => { lit = lit && lit.at === e.at && lit.text === e.text ? null : e; filter = 'all'; drawList(); };
    chartBox.replaceChildren(historyTap(app, s.temperature, { class: 'think-open', 'aria-label': 'House temperature history' }, thinkingChart(app, s, data, past.from, nowT, pick)));
    // The markers are inside the history button: a tap on one picks its row instead.
    for (const m of chartBox.querySelectorAll('.think-mark')) m.addEventListener('click', (e) => e.stopPropagation());
  }

  function drawNow() {
    const { hass } = app;
    const attrs = hass.states[s.smart.plan]?.attributes;
    const control = s.smart.control ? hass.states[s.smart.control] : null;
    const on = smartOn();
    const until = on ? pausedUntil() : null;
    const out = [];
    if (control?.state === 'dry_run') out.push(h('div', { class: 'think-flag practice' }, h('span', {}, h('b', {}, 'Practice mode. '), 'Smart AC still plans, but sends nothing to the air con.')));
    if (!on) out.push(h('div', { class: 'think-flag off' }, h('span', {}, h('b', {}, 'Smart AC is off. '), 'The air con only changes when you change it.')));
    else if (until) {
      out.push(h('div', { class: 'think-flag paused' }, h('span', {}, h('b', {}, `Paused until ${formatTime(until)}. `), (attrs?.plan?.safety ?? attrs?.plan?.force) ? `You are in control until then, except that it still runs the AC now: ${attrs.plan.reason || 'a room is past its limit'}.` : 'You are in control until then.'),
        pushButton({}, () => (app.handback ? app.openHandback() : runFor(app, 'Smart AC', asList(s.smart.resume))), app.handback ? 'Hand back…' : 'Hand back now')));
    }
    const holds = asList(control?.attributes?.damper_holds).filter((x) => x?.zone);
    if (holds.length) out.push(h('div', { class: 'think-flag holds' }, h('span', {}, `Left alone by hand: ${holds.map((x) => `${x.zone} damper until ${String(x.until || '').replace(/\s*([AP])M$/i, (m, y) => ` ${y.toLowerCase()}m`)}`).join(', ')}.`),
      !until && s.smart.resume_manual && app.handback ? pushButton({}, () => app.openHandback(), 'Hand back…') : null));
    flags.replaceChildren(...out);
    const plan = attrs?.plan;
    if (!plan) {
      setText(wantsLabel, '');
      setText(wants, problem(hass, s.smart.plan || '') ? 'No plan from Smart AC' : 'No plan yet');
      setText(why, '');
      reasons.replaceChildren();
    } else {
      setText(wantsLabel, !on ? 'If it were on, it would want' : until ? ((plan?.safety ?? plan?.force) ? 'Even while paused, it wants' : 'When it takes over, it wants') : control?.state === 'dry_run' ? 'It would' : 'It wants');
      setText(wants, thinkingWants(plan));
      setText(why, plan.reason ? thinkingText(plan.reason) : '');
      reasons.replaceChildren(...thinkingReasons(s, attrs).map(([name, text, extra]) => h('div', { class: 'think-reason' }, h('b', {}, name), h('span', {}, text, extra || null))));
    }
    if (advice) {
      const a = app.config.advice ? adviceNow(app) : null;
      if (!a) { advice.hidden = true; return; }
      advice.hidden = false;
      const at = a.a || {};
      const lowest = num(at.with_ac_lowest_pct);
      const grid = num(at.with_ac_grid_kwh);
      paintTone(advice, a);
      advice.replaceChildren(h('b', {}, `Energy advice: ${a.title}`), a.reason ? h('span', {}, a.reason) : null,
        lowest != null ? h('span', { class: 'mute' }, `With the air con as usual, the battery would get down to ${Math.round(lowest)}%${grid > 0 ? ` and need ${grid.toFixed(1)} kWh from the grid` : ''}.`) : null);
    }
  }

  function update() {
    if (shade.hidden || !app.hass) return;
    const plan = app.hass.states[s.smart.plan];
    const log = app.hass.states[s.smart.log];
    const key = JSON.stringify([plan?.last_updated ?? plan?.attributes, log?.last_updated ?? log?.attributes, app.hass.states[s.smart.control]?.last_updated, app.hass.states[s.smart.paused_until]?.state, app.hass.states[s.smart.enabled]?.state, s.advice && app.hass.states[s.advice]?.last_updated, app.connected, Math.floor(Date.now() / 60000)]);
    if (key === drawn) return;
    drawn = key;
    drawNow();
    drawChart();
    drawList();
  }

  return {
    el: shade,
    open() { shade.hidden = false; drawn = ''; filter = 'all'; lit = null; list.scrollTop = 0; cols.scrollTop = 0; update(); poll.start(); },
    close,
    update,
  };
}
