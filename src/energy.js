// The Energy page: the house with its energy lines, a replay of the day, and tabs of figures.
const CHART = { width: 704, height: 150, top: 10 };
const ENERGY_TABS = { solar: 'Solar', battery: 'Battery', use: 'Use' };
const PANEL_W = 346; // the tab panel's inside width
const SHEET_W = 536; // a pop-up's inside width
const ARRAY_COLOURS = ['use', 'solar', 'bat', 'mute'];
const BANDS = [[40, 'good', 'Over 40 kWh'], [20, 'fair', '20 to 40 kWh'], [-Infinity, 'low', 'Under 20 kWh']]; // daily solar, kWh

const shortHour = (time) => { const t = new Date(time).getHours(); return `${t % 12 || 12} ${t < 12 ? 'am' : 'pm'}`; };
const kwh = (n) => (n == null ? 'No data' : `${n.toFixed(1)} kWh`);
const kw = (n) => (n == null ? '–' : `${n.toFixed(1)} kW`);
const signed = (n) => `${n > 0.05 ? '+' : n < -0.05 ? '−' : ''}${Math.abs(n).toFixed(1)}`;
// Forecasts are whole numbers: a decimal place claims more than a forecast knows.
const kwhWhole = (n) => (n == null ? 'No data' : `${Math.round(n)} kWh`);
const signedWhole = (n) => { const r = Math.round(n); return `${r > 0 ? '+' : r < 0 ? '−' : ''}${Math.abs(r)}`; };
const round1 = (n) => (n == null ? null : Math.round(n * 10) / 10);
const bandOf = (value) => BANDS.find(([from]) => value >= from);

function figure(app, id, big, small) { return historyTap(app, id, { class: 'en-figure' }, h('div', { class: 'en-big' }, big), h('div', { class: 'mute' }, small)); }
function factRows(app, list) { return h('div', { class: 'en-rows' }, list.map(([name, value, id]) => historyTap(app, id, { class: 'en-row' }, h('span', { class: 'mute' }, name), h('b', {}, value)))); }

// Scales for a small chart over time: x across `width`, y from `low` to `high` up `height`.
function chartScale({ from, to, width, height, low = 0, high, top = 8 }) {
  const x = (t) => (t - from) / (to - from) * width;
  const y = (v) => height - (Math.max(low, Math.min(high, v)) - low) / (high - low) * (height - top);
  // A line through [[time, value]], broken where a value is missing.
  const path = (points) => {
    let d = '';
    let pen = false;
    for (const [t, v] of points) {
      if (v == null || t < from || t > to) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v).toFixed(1)}`;
      pen = true;
    }
    return d;
  };
  return { x, y, path };
}

// A smooth line through [[x, y]] points (null breaks it), using monotone curves so it never overshoots.
// With `base`, the shape is closed down to that y, for a filled area.
function smoothPath(points, base) {
  const runs = [];
  let run = [];
  for (const p of points) { if (p) run.push(p); else if (run.length) { runs.push(run); run = []; } }
  if (run.length) runs.push(run);
  let d = '';
  for (const r of runs) {
    if (r.length < 2) continue;
    const n = r.length;
    const slope = r.slice(1).map((p, i) => (p[1] - r[i][1]) / (p[0] - r[i][0]));
    const m = r.map((_p, i) => (i === 0 ? slope[0] : i === n - 1 ? slope[n - 2] : slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2));
    let part = `M${r[0][0].toFixed(1)} ${r[0][1].toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {
      const dx = (r[i + 1][0] - r[i][0]) / 3;
      part += `C${(r[i][0] + dx).toFixed(1)} ${(r[i][1] + m[i] * dx).toFixed(1)} ${(r[i + 1][0] - dx).toFixed(1)} ${(r[i + 1][1] - m[i + 1] * dx).toFixed(1)} ${r[i + 1][0].toFixed(1)} ${r[i + 1][1].toFixed(1)}`;
    }
    if (base != null) part += `L${r[n - 1][0].toFixed(1)} ${base}L${r[0][0].toFixed(1)} ${base}Z`;
    d += part;
  }
  return d;
}

// Hour labels every `every` hours, kept clear of the edges.
function hourMarks(from, to, every, x, width, y) {
  const out = [];
  for (let t = nextHour(from); t < to; t += HOUR) {
    const at = x(t);
    if (new Date(t).getHours() % every === 0 && at > 24 && at < width - 24) out.push(svg('text', { x: at.toFixed(1), y, class: 'en-axis', 'text-anchor': 'middle' }, shortHour(t)));
  }
  return out;
}

const chartLine = (d, colour, width = 3, dash = '') => (d ? svg('path', { d, fill: 'none', 'stroke-width': width, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': dash || 'none', style: `stroke:${colour}` }) : null);
const keyItem = (cls, colour, text) => { const i = h('i', { class: cls }); if (colour) i.style.background = colour; return h('span', { class: 'adv-key' }, i, text); };

function energyPage(app, page, settings) {
  const home = app.config.pages.home || {};
  const source = home.energy;
  if (!source) return basicPage(app, page, settings);
  const capacity = settings.battery_kwh;
  const state = { day: 'today', at: null, tab: 'solar', battery: 'ahead' }; // at: the moment being replayed, or null for now
  let today = null;
  let yesterday = null;
  let week = null; // { typical, days }
  let weekFor = 0;
  let arrayData = null;
  let whole = false;
  let weather = [];
  let failed = false;
  let version = 0;
  let playing = 0;

  // ---- Data
  const history = poller(app, async () => {
    const now = Date.now();
    const start = midnight(now);
    try {
      const [a, b, c] = await Promise.all([
        loadDay(app.hass, source, start, now),
        whole && yesterday?.start === midnight(now, -1) ? yesterday : loadDay(app.hass, source, midnight(now, -1), now),
        weekFor === start ? week : loadWeek(app.hass, source, now),
      ]);
      [today, yesterday, week, weekFor, failed] = [a, b, c, start, false];
      // Soon after midnight yesterday's last few minutes may not be recorded yet, so read it again next time.
      whole = now - start > 15 * 60000;
    } catch (err) { console.warn('Tablet Dashboard:', err); failed = true; }
    version++;
    update();
    return !failed;
  }, SLOT);
  const skies = poller(app, async () => { weather = await loadWeather(app.hass, home.weather, Date.now(), home.rain); update(); return weather.length > 0 || !home.weather; }, 15 * 60000, 60000);

  const adviceAttrs = () => { const s = app.config.advice; return s && !problem(app.hass, s.entity) ? app.hass.states[s.entity].attributes : null; };

  // The rest of today, and the battery up to 8 am, following the advice sensor's forecast when it has one.
  // Worked out again every 5 minutes or when either forecast changes.
  let ahead = { key: '', list: [], until: 0, made: 0 };
  function forecast() {
    const { hass } = app;
    const now = Date.now();
    const from = Math.floor(now / SLOT) * SLOT;
    const level = numberOf(hass, source.battery);
    const ids = settings.forecast || [];
    const key = JSON.stringify([from, version, level == null ? null : Math.round(level), ids.map((id) => hass.states[id]?.last_updated)]);
    const sensor = hass.states[app.config.advice?.entity];
    if (key === ahead.key && sensor === ahead.sensor) return ahead;
    const eight = [0, 1].map((d) => new Date(midnight(now, d)).setHours(8)).find((t) => t - now > 6 * HOUR) ?? new Date(midnight(now, 1)).setHours(8);
    const typical = week?.typical;
    let list = typical && capacity && level != null && ids.length
      ? project({ from, to: Math.max(eight, midnight(now, 1)), level, solarAt: solarForecast(hass, ids), typical, capacity, reserve: settings.reserve_kwh ?? 0, standby: settings.standby_kw ?? 0.1 }) : [];
    const a = adviceAttrs();
    const series = a ? adviceSeries(a) : [];
    // `later` is the rest of today, after the sensor's own forecast ends.
    if (series.length >= 2) list = follow(list, [...series, ...adviceSeries({ forecast: a.later })], { level, now, capacity, reserve: settings.reserve_kwh ?? 0 });
    // `made` changes each time the list does, so the day chart knows to redraw.
    ahead = { key, sensor, list, until: eight, made: ahead.made + 1 };
    return ahead;
  }

  const dayStart = () => midnight(Date.now(), state.day === 'today' ? 0 : -1);
  const dayEnd = () => midnight(dayStart(), 1);
  const recorded = () => { const d = state.day === 'today' ? today : yesterday; return d?.start === dayStart() ? d : null; };

  // A reading for one moment: recorded, else forecast.
  function reading(time) {
    const now = Date.now();
    if (time > now) { const { list } = forecast(); return list[Math.floor((time - list[0]?.at) / SLOT)] || null; }
    const slots = recorded()?.slots;
    const i = Math.floor((time - dayStart()) / SLOT);
    // The newest few minutes aren't recorded yet.
    return slots?.[i] || (now - time < 4 * SLOT ? slots?.slice(Math.max(0, i - 4), i).reverse().find(Boolean) : null) || null;
  }

  // ---- House
  // Today's totals under the labels on the picture: solar from solar_today unless set, battery from charged_today and discharged_today.
  const totals = { solar: settings.solar_today, charged: settings.charged_today, discharged: settings.discharged_today, ...(settings.today || {}) };
  const scene = createScene(app, { ...home, front_lights: null, today: Object.values(totals).some(Boolean) ? totals : null });
  const when = h('div', { class: 'en-when' });
  const title = h('div', { class: 'scene-title' }, h('h1', {}, page.name), when);

  // ---- Day chart
  const drawing = svg('svg', { class: 'en-chart', viewBox: `0 0 ${CHART.width} 176`, role: 'img', 'aria-label': 'Solar, house use and battery level through the day' });
  const cursor = svg('path', { 'stroke-width': 3, style: 'stroke:var(--ink)' });
  const scrub = h('input', { type: 'range', class: 'scrub', min: 0, step: 1, 'aria-label': 'Time of day', oninput: () => { state.at = dayStart() + scrub.value * SLOT; stop(); } });
  const other = h('button', { class: 'quick', type: 'button', onclick: () => { stop(); pickDay(state.day === 'today' ? 'yesterday' : 'today'); } }, 'Yesterday');
  const play = h('button', { class: 'quick', type: 'button', onclick: () => (playing ? stop() : start()) });
  const nowButton = h('button', { class: 'quick', type: 'button', onclick: () => { stop(); reset(); } }, 'Now');
  const note = h('div', { class: 'en-note mute' });
  // The chart's key opens the history of each line.
  const key = (name, colour, id) => { const dash = h('i', {}); dash.style.background = `var(--${colour})`; return historyTap(app, id, { class: 'en-key', 'aria-label': `${name} history` }, dash, name); };

  function reset() { state.day = 'today'; state.at = null; if (app.hass) update(); }
  function pickDay(day) {
    state.day = day;
    const clock = new Date();
    state.at = day === 'today' ? null : new Date(dayStart()).setHours(clock.getHours(), clock.getMinutes(), 0, 0);
    update();
  }
  function stop() { clearInterval(playing); playing = 0; if (app.hass) update(); }
  // The whole day in about 24 seconds.
  function start() {
    const last = dayEnd() - SLOT;
    if (state.at == null || state.at >= last) state.at = dayStart();
    playing = setInterval(() => {
      if (!app.connected || document.hidden) return stop();
      state.at = Math.min(dayEnd() - SLOT, state.at + SLOT);
      if (state.at >= dayEnd() - SLOT) stop(); else update();
    }, 83);
    update();
  }

  let drawn = '';
  function drawChart() {
    const from = dayStart();
    const to = dayEnd();
    const past = recorded()?.slots || [];
    const next = state.day === 'today' ? forecast().list.filter((r) => r.at < to) : [];
    const id = JSON.stringify([from, version, failed, next.length, state.day === 'today' && ahead.made]);
    if (id === drawn) return;
    drawn = id;
    const x = (t) => (t - from) / (to - from) * CHART.width;
    const all = [...past.filter(Boolean), ...next];
    const most = Math.max(4, ...all.flatMap((r) => [r.solar ?? 0, r.load ?? 0]));
    const y = (v, of) => CHART.height - v / of * (CHART.height - CHART.top);
    const base = CHART.height;
    const line = (points, name, of) => {
      let d = '';
      let pen = false;
      for (const [t, r] of points) {
        const v = r?.[name];
        if (v == null) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v, of).toFixed(1)}`;
        pen = true;
      }
      return d;
    };
    const before = past.map((r, i) => [from + (i + 0.5) * SLOT, r]);
    // The forecast carries on from the last reading.
    const last = before.filter(([, r]) => r).pop();
    const after = next.length ? [...(last && next[0].at - last[0] < 4 * SLOT ? [last] : []), ...next.map((r) => [r.at + SLOT / 2, r])] : [];
    const parts = [];
    const scale = [];
    const sun = before.filter(([, r]) => r?.solar != null);
    if (sun.length) parts.push(svg('path', { d: `M${x(sun[0][0]).toFixed(1)} ${base}${sun.map(([t, r]) => `L${x(t).toFixed(1)} ${y(r.solar, most).toFixed(1)}`).join('')}V${base}Z`, style: 'fill:var(--solarfill)' }));
    for (let kw = 5; kw < most; kw += 5) {
      parts.push(svg('path', { d: `M0 ${y(kw, most).toFixed(1)}H${CHART.width}`, style: 'stroke:var(--line)' }));
      scale.push(svg('text', { x: 0, y: (y(kw, most) + 5).toFixed(1), class: 'en-axis en-scale' }, `${kw} kW`));
    }
    for (const [name, of, colour] of [['solar', most, 'solar'], ['load', most, 'use'], ['battery', 100, 'bat']]) {
      for (const [points, dash] of [[before, ''], [after, '3 6']]) {
        const d = line(points, name, of);
        if (d) parts.push(svg('path', { d, fill: 'none', 'stroke-width': name === 'battery' ? 3 : 2.5, 'stroke-linejoin': 'round', 'stroke-dasharray': dash || 'none', style: `stroke:var(--${colour})` }));
      }
    }
    parts.push(svg('path', { d: `M0 ${base}H${CHART.width}`, style: 'stroke:var(--line)' }));
    for (const hour of [0, 6, 12, 18, 24]) {
      const t = hour === 24 ? to : new Date(from).setHours(hour);
      parts.push(svg('text', { x: x(t).toFixed(1), y: 171, class: 'en-axis', 'text-anchor': hour === 0 ? 'start' : hour === 24 ? 'end' : 'middle' }, shortHour(t)));
    }
    drawing.replaceChildren(...parts, ...scale, cursor);
    setText(note, failed ? (all.length ? 'History not updating' : 'History unavailable') : all.length ? '' : recorded() ? 'Nothing recorded' : 'Loading');
  }

  // ---- Figures. Each tab gives plain values first, and is only drawn again when they change.
  const missing = (id) => problem(app.hass, id) || 'No data';
  const reservePct = () => (capacity ? (settings.reserve_kwh ?? 0) / capacity * 100 : 0);

  // Recorded battery levels from yesterday morning to now, as [[time, %]].
  function batteryPast(from, every) {
    const out = [];
    for (const day of [yesterday, today]) {
      (day?.slots || []).forEach((r, i) => {
        const t = day.start + (i + 0.5) * SLOT;
        if (t >= from && i % every === 0 && r?.battery != null) out.push([t, round1(r.battery)]);
      });
    }
    return out;
  }

  const TABS = {
    solar: {
      ready: () => settings.solar_today,
      read() {
        const { hass } = app;
        const now = Date.now();
        const ids = settings.forecast || [];
        return {
          now: round1(kilowatts(hass, source.solar)), nowWhy: missing(source.solar),
          made: round1(numberOf(hass, settings.solar_today)), why: missing(settings.solar_today),
          expect: round1(numberOf(hass, ids[0])), soFar: ids[0] ? round1(solarSoFar(hass, ids[0], now)) : null,
          days: ids.slice(1).map((id, i) => ({ id, day: i === 0 ? 'Tomorrow' : DAYS[new Date(midnight(now, i + 1)).getDay()], value: round1(numberOf(hass, id)) })),
          arrays: arrayList(),
        };
      },
      draw({ now, nowWhy, made, why, expect, soFar, days, arrays }) {
        const ids = settings.forecast || [];
        const out = [h('div', { class: 'en-pair' },
          figure(app, source.solar, now == null ? nowWhy : kw(now), 'solar now'),
          figure(app, settings.solar_today, made == null ? why : kwh(made), 'today so far'))];
        if (expect != null) {
          // Today's total as a bar inside the day's forecast, with a mark where the forecast says it should be by now.
          const track = h('span', { class: 'en-track en-progress-track', 'aria-hidden': 'true' });
          const fill = h('span', {});
          fill.style.width = `${Math.min(100, (made ?? 0) / Math.max(expect, 0.1) * 100).toFixed(1)}%`;
          fill.style.background = 'var(--solar)';
          track.append(fill);
          if (soFar != null) { const mark = h('i', { class: 'en-due' }); mark.style.left = `${Math.min(100, soFar / Math.max(expect, 0.1) * 100).toFixed(1)}%`; track.append(mark); }
          const gap = made != null && soFar != null ? made - soFar : null;
          out.push(historyTap(app, ids[0], { class: 'en-progress', 'aria-label': `Forecast ${kwhWhole(expect)} today${gap == null ? '' : `, ${signedWhole(gap)} kWh against forecast so far`}. Forecast history` },
            h('div', { class: 'en-row' }, h('span', { class: 'mute' }, 'Forecast today'), h('b', {}, kwhWhole(expect))), track,
            gap == null ? null : h('div', { class: 'en-row' }, h('span', { class: 'mute' }, 'Against forecast so far'), h('b', { class: gap <= -0.5 ? 'en-behind' : '' }, `${signedWhole(gap)} kWh`))));
        }
        if (days.length) {
          // Bars: tomorrow widest, narrowing further out as the forecast is less certain. Colour by band.
          const H = 140;
          const top = Math.max(50, ...days.map((d) => d.value ?? 0)) * 1.05;
          const widths = [3, 2.4, 1.9, 1.5, 1.2, 1, 0.85];
          const sizes = [20, 18, 16, 15, 14, 13, 13];
          const lines = [20, 40].map((kwhAt) => { const el = h('i', { class: 'en-fc-line', 'aria-hidden': 'true' }); el.style.bottom = `${(30 + kwhAt / top * H).toFixed(1)}px`; return el; });
          out.push(h('h2', {}, 'Solar forecast'), h('div', { class: 'en-fc' }, ...lines, days.map((d, i) => {
            const [, cls, word] = d.value == null ? [0, 'none', 'No forecast'] : bandOf(d.value);
            const bar = h('span', { class: `en-fc-bar band-${cls}`, 'aria-hidden': 'true' });
            bar.style.height = `${d.value == null ? 0 : Math.max(3, d.value / top * H).toFixed(1)}px`;
            const label = h('span', { class: 'en-fc-day' }, i === 0 ? 'Tom' : d.day);
            label.style.fontSize = `${sizes[i] ?? 15}px`;
            const col = historyTap(app, d.id, { class: 'en-fc-col', 'aria-label': `${i === 0 ? 'Tomorrow' : d.day}: ${word}${d.value == null ? '' : `, ${Math.round(d.value)} kWh`}. Forecast history` }, bar, label);
            col.style.flexGrow = String(widths[i] ?? 1);
            return col;
          })), h('p', { class: 'en-band-key mute' }, 'Lines at 20 and 40 kWh'));
        }
        if (arrays.length) {
          out.push(h('button', { type: 'button', class: 'en-more', onclick: () => openSheet('arrays') },
            h('b', {}, 'Arrays'), h('span', { class: 'mute' }, arrays.map((a) => `${a.name} ${a.text}`).join(', ')), icon(ADVICE_CHEVRON, 20)));
        }
        return out;
      },
    },
    battery: {
      ready: () => capacity,
      read() {
        const { hass } = app;
        const now = Date.now();
        const a = adviceAttrs();
        const fromAdvice = a ? adviceSeries(a) : [];
        const { list, until } = forecast();
        const takeover = Date.parse(a?.takeover_at);
        const to = takeover > now + HOUR && takeover < now + 30 * HOUR ? takeover : until;
        const own = list.filter((r) => r.at <= to);
        const ahead = fromAdvice.length >= 2
          ? { level: fromAdvice.map((p) => [p.at, p.pct]), ac: fromAdvice.some((p) => p.ac != null && p.ac !== p.pct) ? fromAdvice.map((p) => [p.at, p.ac]) : [] }
          : { level: own.filter((_r, i) => i % 3 === 0 || i === own.length - 1).map((r) => [r.at + SLOT / 2, round1(r.battery)]), ac: [] };
        const level = numberOf(hass, source.battery);
        const marginAdvice = num(a?.margin_kwh);
        const margin = marginAdvice ?? numberOf(hass, settings.margin);
        const lowest = num(a?.lowest_pct) ?? (ahead.level.length ? Math.min(...ahead.level.map(([, v]) => v).filter((v) => v != null)) : null);
        const lowestAt = a?.lowest_at ? adviceTime(a.lowest_at, now) : null;
        const value = (id, unit) => { const n = numberOf(hass, id); return n == null ? missing(id) : unit === '%' ? `${Math.round(n)}%` : kwh(n); };
        const past = state.battery === 'past';
        return {
          view: state.battery, level: level == null ? null : round1(level), why: missing(source.battery), to, waiting: !week && !failed,
          margin: round1(margin), marginId: marginAdvice != null ? app.config.advice.entity : settings.margin,
          ahead, past: batteryPast(now - (past ? DAY : 3 * HOUR), past ? 2 : 1), now: Math.floor(now / 60000) * 60000,
          facts: [
            lowest != null ? ['Lowest ahead', `${Math.round(lowest)}%${lowestAt ? `, ${lowestAt}` : ''}`, a ? app.config.advice.entity : source.battery] : null,
            ...[['Charged today', settings.charged_today], ['Used today', settings.discharged_today], ['Battery health', settings.health, '%']].filter(([, id]) => id).map(([name, id, unit]) => [name, value(id, unit), id]),
          ].filter(Boolean),
        };
      },
      draw({ view, level, why, to, waiting, margin, marginId, ahead, past, now, facts }) {
        const out = [h('div', { class: 'en-pair' },
          margin == null ? figure(app, source.battery, level == null ? why : `${Math.round(level)}%`, level == null ? '' : `${(level / 100 * capacity).toFixed(1)} kWh stored`)
            : figure(app, marginId, kwh(margin), 'margin above reserve'),
          margin == null ? null : figure(app, source.battery, level == null ? why : `${Math.round(level)}%`, level == null ? '' : `${(level / 100 * capacity).toFixed(1)} kWh stored`))];
        const views = [['ahead', 'Ahead'], ['past', 'Past 24 h']].map(([id, name]) => h('button', { type: 'button', 'aria-pressed': String(view === id), onclick: () => { state.battery = id; update(); } }, name));
        out.push(h('div', { class: 'en-head' }, h('h2', {}, `Battery to ${shortHour(to)}`), h('div', { class: 'segments en-switch' }, views)));
        if (!past.length && !ahead.level.length) { out.push(h('p', { class: 'en-empty mute' }, waiting ? 'Loading' : 'No forecast')); out.push(factRows(app, facts)); return out; }
        const H = 170;
        const from = now - (view === 'past' ? DAY : 3 * HOUR);
        const sc = chartScale({ from, to: Math.max(to, now + HOUR), width: PANEL_W, height: H, high: 100 });
        const reserve = reservePct();
        const parts = [];
        // The reserve, hatched, and the margin above it as a band up to where the forecast bottoms out.
        if (reserve > 0) parts.push(svg('rect', { x: 0, y: sc.y(reserve).toFixed(1), width: PANEL_W, height: (H - sc.y(reserve)).toFixed(1), class: 'en-reserve' }));
        if (margin != null && margin > 0) {
          const topPct = reserve + margin / capacity * 100;
          parts.push(svg('rect', { x: sc.x(now).toFixed(1), y: sc.y(topPct).toFixed(1), width: (PANEL_W - sc.x(now)).toFixed(1), height: (sc.y(reserve) - sc.y(topPct)).toFixed(1), class: 'en-margin' }));
        }
        for (const pct of [20, 40, 60, 80]) {
          parts.push(svg('path', { d: `M0 ${sc.y(pct).toFixed(1)}H${PANEL_W}`, 'stroke-dasharray': '2 5', style: 'stroke:var(--mute);opacity:.6' }));
          parts.push(svg('text', { x: 2, y: (sc.y(pct) - 4).toFixed(1), class: 'en-axis en-scale' }, `${pct}%`));
        }
        parts.push(svg('path', { d: `M0 ${H}H${PANEL_W}`, style: 'stroke:var(--line)' }));
        // Actual solid; forecast dotted, carrying on from now.
        const start = level != null ? [[now, level]] : [];
        parts.push(chartLine(sc.path(past), 'var(--bat)', 3.5));
        parts.push(chartLine(sc.path([...start, ...ahead.ac.filter(([t]) => t > now)]), '#f2a007', 3, '3 6'));
        parts.push(chartLine(sc.path([...start, ...ahead.level.filter(([t]) => t > now)]), 'var(--bat)', 3.5, '3 6'));
        parts.push(svg('path', { d: `M${sc.x(now).toFixed(1)} 0V${H}`, style: 'stroke:var(--ink)', 'stroke-width': 2 }));
        if (level != null) parts.push(svg('circle', { cx: sc.x(now).toFixed(1), cy: sc.y(level).toFixed(1), r: 6, style: 'fill:var(--bat);stroke:var(--card);stroke-width:2px' }));
        const nowX = sc.x(now);
        parts.push(svg('text', { x: nowX.toFixed(1), y: H + 21, class: 'en-axis', 'text-anchor': nowX < 30 ? 'start' : 'middle' }, 'Now'));
        parts.push(...hourMarks(from, to, view === 'past' ? 6 : 3, sc.x, PANEL_W, H + 21).filter((el) => Math.abs(Number(el.getAttribute('x')) - nowX) > 40));
        const words = `Battery ${level == null ? 'unknown' : `${Math.round(level)}%`} now${margin == null ? '' : `, margin ${kwh(margin)} above reserve`}`;
        out.push(historyTap(app, source.battery, { class: 'en-open', 'aria-label': `${words}. Battery history` }, svg('svg', { class: 'en-ahead', viewBox: `0 0 ${PANEL_W} ${H + 28}`, role: 'img', 'aria-label': words }, parts.filter(Boolean))));
        out.push(h('div', { class: 'adv-keys' }, keyItem('k-now', null, 'Actual'), keyItem('k-dot', null, 'Forecast'), ahead.ac.length ? keyItem('k-dot ac', null, 'With air con') : null, margin != null ? keyItem('k-margin', null, 'Margin') : null, keyItem('k-res', null, 'Reserve')));
        out.push(factRows(app, facts));
        return out;
      },
    },
    use: {
      ready: () => true,
      read() {
        const { hass } = app;
        const now = Date.now();
        // Half-hour averages in kW (48 a day); a half hour needs most of its readings.
        const halves = (values) => Array.from({ length: 48 }, (_, i) => {
          const known = values.slice(i * 6, i * 6 + 6).filter((v) => v != null);
          return known.length >= 3 ? Math.round(known.reduce((a, b) => a + b, 0) / known.length * 100) / 100 : null;
        });
        const loads = (day) => (day ? halves(day.slots.map((r) => r?.load)) : []);
        return {
          load: round1(kilowatts(hass, source.load)), why: missing(source.load), waiting: !today && !failed,
          today: today && round1(energyOf(today, 'load', now)), halves: loads(today), before: loads(yesterday), usual: week?.typical ? halves(week.typical) : [],
          days: (week?.days || []).map((d) => ({ day: DAYS[new Date(d.start).getDay()], kwh: round1(d.kwh) })),
        };
      },
      draw({ load, why, waiting, today: made, halves: todayHalves, before, usual, days }) {
        const out = [h('div', { class: 'en-pair' },
          figure(app, source.load, load == null ? why : kw(load), 'house now'),
          figure(app, source.load, waiting ? '–' : kwh(made), 'used today'))];
        // Today's use as a smooth curve, with yesterday faint behind it and the last week's average dashed.
        const H = 130;
        const most = Math.max(1, ...[...todayHalves, ...before, ...usual].filter((v) => v != null));
        const step = PANEL_W / 48;
        const y = (v) => H - v / most * (H - 8);
        const pts = (list) => list.map((v, i) => (v == null ? null : [(i + 0.5) * step, y(v)]));
        const parts = [];
        for (let kwStep = 1; y(kwStep) > 18; kwStep += most > 5 ? 2 : 1) {
          parts.push(svg('path', { d: `M0 ${y(kwStep).toFixed(1)}H${PANEL_W}`, style: 'stroke:var(--line)' }));
          parts.push(svg('text', { x: 2, y: (y(kwStep) - 4).toFixed(1), class: 'en-axis en-scale' }, `${kwStep} kW`));
        }
        const back = smoothPath(pts(before));
        if (back) parts.push(svg('path', { d: back, fill: 'none', 'stroke-width': 1.5, style: 'stroke:var(--mute);opacity:.3' }));
        const usualLine = smoothPath(pts(usual));
        if (usualLine) parts.push(svg('path', { d: usualLine, fill: 'none', 'stroke-width': 2, 'stroke-dasharray': '6 5', style: 'stroke:var(--ink);opacity:.55' }));
        const todayLine = smoothPath(pts(todayHalves));
        if (todayLine) {
          parts.push(svg('path', { d: smoothPath(pts(todayHalves), H), style: 'fill:var(--use);opacity:.2' }));
          parts.push(svg('path', { d: todayLine, fill: 'none', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', style: 'stroke:var(--use)' }));
        }
        parts.push(svg('path', { d: `M0 ${H}H${PANEL_W}`, style: 'stroke:var(--line)' }));
        for (const hr of [0, 6, 12, 18]) parts.push(svg('text', { x: (hr * 2 * step).toFixed(1), y: H + 21, class: 'en-axis', 'text-anchor': hr ? 'middle' : 'start' }, shortHour(new Date(2000, 0, 1, hr))));
        out.push(h('h2', {}, 'Today'),
          historyTap(app, source.load, { class: 'en-open', 'aria-label': 'House use through today, with yesterday and the last week\'s average. House use history' }, svg('svg', { class: 'en-ahead en-use-chart', viewBox: `0 0 ${PANEL_W} ${H + 28}`, role: 'img', 'aria-label': 'House use through today' }, parts)),
          h('div', { class: 'adv-keys' }, keyItem('k-use', null, 'Today'), keyItem('k-avg', null, '7-day average'), keyItem('k-before', null, 'Yesterday')));
        // The last week's daily totals, and today so far.
        const list = [...days.slice(-6), { day: 'Today', kwh: made, today: true }];
        const top = Math.max(1, ...list.map((d) => d.kwh ?? 0));
        out.push(h('h2', {}, 'Each day'), historyTap(app, source.load, { class: 'en-days', 'aria-label': `Daily use: ${list.map((d) => `${d.day} ${d.kwh == null ? 'no data' : kwh(d.kwh)}`).join(', ')}. House use history` },
          list.map((d) => {
            const bar = h('span', { class: `en-column${d.today ? ' now' : ''}`, 'aria-hidden': 'true' });
            bar.style.height = `${Math.round((d.kwh ?? 0) / top * 70)}px`;
            return h('span', { class: 'en-day-column' }, h('b', {}, d.kwh == null ? '–' : `${Math.round(d.kwh)}`), bar, h('span', { class: 'mute' }, d.day));
          })), h('p', { class: 'en-band-key mute' }, 'kWh, today so far'));
        return out;
      },
    },
  };

  // Each array's power now: in kW when a `power` sensor is given, otherwise the array's own reading.
  function arrayList() {
    const { hass } = app;
    return (settings.arrays || []).map((a, i) => {
      const id = a.power || a.entity;
      const own = hass.states[id]?.attributes.unit_of_measurement || '';
      const power = a.power || ['W', 'kW', 'MW'].includes(own); // an array given in W is still shown in kW
      const value = power ? kilowatts(hass, id) : numberOf(hass, id);
      const unit = power ? 'kW' : own;
      return { name: a.name, id, colour: ARRAY_COLOURS[i % ARRAY_COLOURS.length], unit, value: round1(value), text: value == null ? missing(id) : unit === 'kW' ? kw(value) : `${Math.round(value)}${unit}` };
    });
  }

  // ---- Pop-ups: the arrays, and prices.
  const SHEETS = {
    arrays: {
      title: 'Solar arrays',
      read: () => ({ arrays: arrayList(), data: arrayData, from: midnight(Date.now()), now: Math.floor(Date.now() / SLOT) * SLOT }),
      draw({ arrays, data, from, now }) {
        const out = [h('h2', {}, 'Solar arrays')];
        out.push(h('div', { class: 'en-array-now' }, arrays.map((a) => {
          const dash = h('i', {}); dash.style.background = `var(--${a.colour})`;
          return historyTap(app, a.id, { class: 'en-array', 'aria-label': `${a.name} ${a.text}. History` }, h('span', { class: 'en-key-name' }, dash, a.name), h('b', { class: a.value == null ? 'en-none' : 'en-big' }, a.text), h('span', { class: 'mute' }, 'now'));
        })));
        if (!data) { out.push(h('p', { class: 'en-empty mute' }, 'Loading')); return out; }
        const H = 200;
        const to = midnight(from, 1);
        const units = new Set(arrays.map((a) => a.unit));
        const high = Math.max(units.has('%') && units.size === 1 ? 100 : 1, ...arrays.flatMap((a) => (data[a.id] || []).map(([, v]) => v ?? 0)));
        const sc = chartScale({ from, to, width: SHEET_W, height: H, high });
        const parts = [];
        if (units.size === 1) {
          const unit = [...units][0];
          const gap = unit === '%' ? 25 : high > 8 ? 2 : 1;
          for (let v = gap; v < high; v += gap) {
            parts.push(svg('path', { d: `M0 ${sc.y(v).toFixed(1)}H${SHEET_W}`, style: 'stroke:var(--line)' }));
            parts.push(svg('text', { x: 2, y: (sc.y(v) - 4).toFixed(1), class: 'en-axis en-scale' }, `${v} ${unit}`));
          }
        }
        parts.push(svg('path', { d: `M0 ${H}H${SHEET_W}`, style: 'stroke:var(--line)' }));
        for (const a of arrays) parts.push(chartLine(sc.path(data[a.id] || []), `var(--${a.colour})`, 3));
        parts.push(svg('path', { d: `M${sc.x(now).toFixed(1)} 0V${H}`, style: 'stroke:var(--ink)', 'stroke-width': 2 }));
        parts.push(...[0, 6, 12, 18].map((hr) => svg('text', { x: sc.x(new Date(from).setHours(hr)).toFixed(1), y: H + 22, class: 'en-axis', 'text-anchor': hr ? 'middle' : 'start' }, shortHour(new Date(2000, 0, 1, hr)))));
        out.push(h('h2', {}, 'Today'), svg('svg', { class: 'adv-chart', viewBox: `0 0 ${SHEET_W} ${H + 30}`, role: 'img', 'aria-label': 'Each array through today' }, parts.filter(Boolean)));
        const none = arrays.filter((a) => !(data[a.id] || []).some(([, v]) => v != null));
        if (none.length) out.push(h('p', { class: 'adv-when' }, `No history recorded for ${none.map((a) => a.name).join(', ')}`));
        return out;
      },
    },
    prices: {
      title: 'Prices',
      read() {
        const { hass } = app;
        const s = settings.prices;
        const now = Date.now();
        const cents = (id) => { const n = numberOf(hass, id); return n == null ? null : Math.round(n * 1000) / 10; };
        const bars = (id) => (problem(hass, id) ? [] : priceBars(hass.states[id].attributes.forecasts, now, 'per_kwh').map((b) => [b.at, Math.round(b.cents * 10) / 10]));
        const sun = solarForecast(hass, settings.forecast);
        const half = 30 * 60000;
        const solar = [];
        for (let t = Math.ceil(now / half) * half; t <= now + DAY; t += half) solar.push([t, round1(sun(t))]);
        return { buyNow: cents(s.now || s.forecast), sellNow: s.feed_in ? cents(s.feed_in) : null, buy: bars(s.forecast), sell: s.feed_in ? bars(s.feed_in) : [], solar, now: Math.floor(now / half) * half };
      },
      draw({ buyNow, sellNow, buy, sell, solar, now }) {
        const s = settings.prices;
        const out = [h('h2', {}, 'Prices'), h('div', { class: 'en-pair' },
          figure(app, s.now, buyNow == null ? missing(s.now || s.forecast) : money(buyNow), 'buy now, per kWh'),
          s.feed_in ? figure(app, s.feed_in, sellNow == null ? missing(s.feed_in) : money(sellNow), 'feed-in now, per kWh') : null)];
        if (buy.length || sell.length) {
          const H = 210;
          const values = [...buy, ...sell].map(([, v]) => v);
          const highest = buy.length ? buy.reduce((a, b) => (b[1] > a[1] ? b : a)) : null;
          // Spikes are cut off at 80c, so the ordinary prices can still be read.
          const high = Math.max(20, Math.min(80, Math.max(...values)));
          const low = Math.min(0, Math.max(-20, Math.min(...values)));
          const to = now + DAY;
          const sc = chartScale({ from: now, to, width: SHEET_W, height: H, low, high, top: 26 });
          const sunTop = Math.max(2, ...solar.map(([, v]) => v ?? 0));
          const sy = (v) => H - v / sunTop * (H - 26);
          const parts = [];
          const sunny = solar.filter(([, v]) => v != null);
          if (sunny.length) parts.push(svg('path', { d: `M${sc.x(sunny[0][0]).toFixed(1)} ${H}${sunny.map(([t, v]) => `L${sc.x(t).toFixed(1)} ${sy(v).toFixed(1)}`).join('')}L${sc.x(sunny.at(-1)[0]).toFixed(1)} ${H}Z`, style: 'fill:var(--solarfill)' }));
          const gap = high > 40 ? 20 : 10;
          for (let c = Math.ceil(low / gap) * gap; c <= high; c += gap) {
            parts.push(svg('path', { d: `M0 ${sc.y(c).toFixed(1)}H${SHEET_W}`, style: c === 0 ? 'stroke:var(--mute)' : 'stroke:var(--line)' }));
            parts.push(svg('text', { x: 2, y: (sc.y(c) - 4).toFixed(1), class: 'en-axis en-scale' }, money(c)));
          }
          parts.push(svg('text', { x: SHEET_W - 2, y: 16, class: 'en-axis en-scale', 'text-anchor': 'end' }, `Solar, up to ${sunTop.toFixed(1)} kW`));
          const mid = (list) => list.map(([t, v]) => [t + 15 * 60000, v]);
          parts.push(chartLine(sc.path(mid(sell)), 'var(--bat)', 3));
          parts.push(chartLine(sc.path(mid(buy)), 'var(--use)', 3.5));
          if (highest && highest[1] > high) parts.push(svg('text', { x: Math.max(30, Math.min(SHEET_W - 30, sc.x(highest[0]))).toFixed(1), y: 40, class: 'en-mark', 'text-anchor': 'middle' }, money(highest[1])));
          parts.push(...hourMarks(now, to, 6, sc.x, SHEET_W, H + 22));
          parts.push(svg('text', { x: 0, y: H + 22, class: 'en-axis' }, 'Now'));
          out.push(historyTap(app, s.now, { class: 'adv-open', 'aria-label': 'Buy and feed-in prices for the next 24 hours, with the solar forecast. Price history' },
            svg('svg', { class: 'adv-chart', viewBox: `0 0 ${SHEET_W} ${H + 30}`, role: 'img', 'aria-label': 'Prices for the next 24 hours' }, parts.filter(Boolean))),
          h('div', { class: 'adv-keys' }, keyItem('k-line', 'var(--use)', 'Buy'), sell.length ? keyItem('k-line', 'var(--bat)', 'Feed-in') : null, keyItem('', 'var(--solarfill)', 'Solar forecast')));
          const at = (t) => `${formatTime(new Date(t))}${midnight(t) === midnight(Date.now()) ? '' : ` ${DAYS[new Date(t).getDay()]}`}`;
          const facts = [];
          if (highest) facts.push(['Highest buy', `${money(highest[1])}, ${at(highest[0])}`]);
          const cheapest = buy.length ? buy.reduce((a, b) => (b[1] < a[1] ? b : a)) : null;
          if (cheapest) facts.push(['Lowest buy', `${money(cheapest[1])}, ${at(cheapest[0])}`]);
          const best = sell.length ? sell.reduce((a, b) => (b[1] > a[1] ? b : a)) : null;
          if (best) facts.push(['Best feed-in', `${money(best[1])}, ${at(best[0])}`]);
          out.push(h('div', { class: 'adv-rows' }, facts.map(([name, value]) => historyTap(app, s.now, { class: 'adv-row' }, h('span', { class: 'mute' }, name), h('b', {}, value)))));
        } else out.push(h('p', { class: 'en-empty mute' }, 'No forecast'));
        if (s.buy != null || s.sell != null) {
          out.push(h('p', { class: 'adv-when' }, `${s.retailer ? `${s.retailer} ` : 'Your '}rates: ${[s.buy != null ? `buy ${money(s.buy)}` : null, s.sell != null ? `feed-in ${money(s.sell)}` : null].filter(Boolean).join(', ')}, flat`));
        }
        return out;
      },
    },
  };

  const sheetBody = h('div', { class: 'adv-body' });
  const sheet = h('div', { class: 'sheet en-sheet', role: 'dialog' }, sheetBody, h('button', { type: 'button', class: 'strong', onclick: () => closeSheet() }, 'Close'));
  const shade = h('div', { class: 'shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) closeSheet(); } }, sheet);
  let sheetKind = null;
  let sheetDrawn = '';
  const arrayLoad = poller(app, async () => {
    try { arrayData = await loadArrays(app.hass, settings.arrays || [], midnight(Date.now()), Date.now()); } catch (err) { console.warn('Tablet Dashboard:', err); arrayData ??= {}; update(); return false; }
    update();
    return true;
  }, SLOT);
  function openSheet(kind) {
    sheetKind = kind;
    sheetDrawn = '';
    setAttr(sheet, 'aria-label', SHEETS[kind].title);
    shade.hidden = false;
    if (kind === 'arrays') arrayLoad.start();
    update();
  }
  function closeSheet() { sheetKind = null; shade.hidden = true; arrayLoad.stop(); }
  function drawSheet() {
    if (!sheetKind) return;
    const values = SHEETS[sheetKind].read();
    const id = JSON.stringify([sheetKind, values]);
    if (id === sheetDrawn) return;
    sheetDrawn = id;
    sheetBody.replaceChildren(...SHEETS[sheetKind].draw(values).filter(Boolean));
  }

  const tabs = Object.entries(ENERGY_TABS).map(([id, name]) => [id, h('button', { type: 'button', onclick: () => { state.tab = id; update(); } }, name)]);
  const pricesButton = settings.prices ? h('button', { type: 'button', class: 'quick en-prices-button', onclick: () => openSheet('prices') }, 'Prices') : null;
  // Smart AC and energy: what Smart AC wants and why, today's chart and what happened.
  const smartButton = app.thinking ? h('button', { type: 'button', class: 'quick en-prices-button en-smart-button', 'aria-label': 'Smart AC and energy', onclick: () => app.openThinking() }, 'Smart AC', icon(ADVICE_CHEVRON, 20)) : null;
  const panel = h('section', { class: 'card en-panel' });
  const advice = app.config.advice ? adviceLine(app, { full: true, cls: 'card adv-card' }) : null;
  let shown = '';
  const panelHeld = pressGuard(panel);
  function drawPanel() {
    const tab = TABS[state.tab];
    const values = tab.ready() ? tab.read() : null;
    const id = JSON.stringify([state.tab, values]);
    if (id === shown || panelHeld()) return;
    shown = id;
    const groups = [];
    for (const el of values ? tab.draw(values).filter(Boolean) : [h('p', { class: 'en-empty mute' }, 'Not set up')]) {
      // A heading stays with what follows it.
      const last = groups.at(-1)?.lastChild;
      if (last && (last.tagName === 'H2' || last.classList?.contains('en-head'))) groups.at(-1).append(el);
      else groups.push(h('div', { class: el.classList.contains('en-empty') ? 'en-group en-fill' : 'en-group' }, el));
    }
    panel.replaceChildren(...groups);
  }

  function update() {
    const now = Date.now();
    // Past midnight, a replay left open belongs to the wrong day.
    if (state.at != null && (state.at < dayStart() || state.at >= dayEnd())) { clearInterval(playing); playing = 0; state.day = 'today'; state.at = null; }
    const time = state.at ?? now;
    const look = scene.update(state.at == null ? null : { time, ...weatherAt(weather, time), flow: flowOf(reading(time)) });
    setStyle(title, 'color', look.ink);
    setText(when, state.at == null ? `Now, ${formatTime(new Date(now))}` : `${state.day === 'today' ? '' : 'Yesterday, '}${formatTime(new Date(time))}${time > now ? ', forecast' : ''}`);
    drawChart();
    setAttr(cursor, 'd', `M${((time - dayStart()) / (dayEnd() - dayStart()) * CHART.width).toFixed(1)} 0V${CHART.height}`);
    setAttr(scrub, 'max', Math.round((dayEnd() - dayStart()) / SLOT) - 1);
    const spot = String(Math.floor((time - dayStart()) / SLOT));
    if (scrub.value !== spot) scrub.value = spot;
    setAttr(scrub, 'aria-valuetext', formatTime(new Date(time)));
    setAttr(other, 'aria-pressed', state.day !== 'today');
    setAttr(nowButton, 'aria-pressed', state.at == null);
    setText(play, playing ? 'Pause' : 'Play day');
    for (const [id, el] of tabs) setAttr(el, 'aria-pressed', id === state.tab);
    drawPanel();
    drawSheet();
    advice?.update();
  }

  return {
    el: h('section', { class: 'energy', 'aria-label': page.name },
      h('div', { class: 'column' },
        h('section', { class: 'scene lights-scene', 'aria-label': 'House' }, scene.el, title),
        h('section', { class: 'card en-day', 'aria-label': 'Day' },
          h('div', { class: 'en-top' }, key('Solar', 'solar', source.solar), key('House', 'use', source.load), key('Battery', 'bat', source.battery), h('span', { class: 'en-buttons' }, other, play, nowButton)),
          h('div', { class: 'en-plot' }, drawing, note), scrub)),
      h('div', { class: 'column' }, advice?.el, h('div', { class: 'en-tab-row' }, h('div', { class: 'segments en-tabs' }, tabs.map(([, el]) => el)), pricesButton, smartButton), panel), shade),
    update,
    show() { scene.show(); history.start(); skies.start(); },
    hide() { clearInterval(playing); playing = 0; closeSheet(); scene.hide(); history.stop(); skies.stop(); },
    idle() { closeSheet(); state.tab = 'solar'; state.battery = 'ahead'; state.day = 'today'; state.at = null; },
  };
}
