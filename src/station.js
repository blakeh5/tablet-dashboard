// The weather station: every weather reading Home Assistant has, side by side, with the last 24 hours on charts.
// It opens from the Station button on the Weather page (a sheet on the tablet, a page of its own on the phone).
// Settings, under pages.weather.station:
//   sources: each a name and its sensors (temperature, feels_like, humidity, dew_point, wind, gust, wind_direction,
//            pressure, rain_today, rain, uv, cloud), or a weather entity (weather:) whose readings come from its attributes.
//   today:   the forecast for today: text, high, low, uv, uv_from, uv_to, fire, rain_chance, rain_amount, warnings.

// [key, name, unit when the entity has none, the weather entity's attribute]
const STATION_MEASURES = [
  ['temperature', 'Temperature', '°C', 'temperature'],
  ['feels_like', 'Feels like', '°C', 'apparent_temperature'],
  ['humidity', 'Humidity', '%', 'humidity'],
  ['dew_point', 'Dew point', '°C', 'dew_point'],
  ['wind', 'Wind', 'km/h', 'wind_speed'],
  ['gust', 'Gusts', 'km/h', 'wind_gust_speed'],
  ['wind_direction', 'Wind from', '', 'wind_bearing'],
  ['pressure', 'Pressure', 'hPa', 'pressure'],
  ['rain_today', 'Rain today', 'mm', null],
  ['rain', 'Rain now', 'mm', null],
  ['uv', 'UV index', '', 'uv_index'],
  ['cloud', 'Cloud cover', '%', 'cloud_coverage'],
];
const STATION_KEYS = STATION_MEASURES.map((m) => m[0]);
// Each chart: its name and the readings on it. The second reading is drawn dashed.
const STATION_CHARTS = [
  ['Temperature', ['temperature', 'feels_like'], 'Dashed: feels like'],
  ['Humidity', ['humidity']],
  ['Wind', ['wind', 'gust'], 'Dashed: gusts'],
  ['Pressure', ['pressure']],
  ['Rain today', ['rain_today'], null, true],
  ['Dew point', ['dew_point']],
];
const STATION_TODAY = ['text', 'high', 'low', 'uv', 'uv_from', 'uv_to', 'fire', 'rain_chance', 'rain_amount', 'warnings'];
// One colour for each source, the same in every chart and in the key.
const STATION_COLOURS = ['#ef7b3a', 'var(--use)', 'var(--bat)', '#8a6df2', '#d9822b'];

// A line chart over time: series [{ points: [[at, value]], colour, dashed }], or columns: [{ at, until, value, colour }].
// Small enough for a card; the y axis has three labels.
function timeChart({ width, height, from, to, series = [], unit = '', zero = false, floor = null, ceiling = null, digits = 0, label = '' }) {
  const left = 40;
  const right = width - 8;
  const top = 10;
  const bottom = height - 24;
  const values = series.flatMap((s) => s.points.map((p) => p[1])).filter((v) => v != null);
  const el = svg('svg', { class: 'tchart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label });
  if (!values.length) {
    el.append(svg('text', { class: 'tchart-none', x: width / 2, y: height / 2, 'text-anchor': 'middle' }, 'No readings in the last 24 hours'));
    return el;
  }
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (zero) lo = Math.min(0, lo);
  if (floor != null) lo = Math.min(lo, floor);
  if (ceiling != null) hi = Math.max(hi, ceiling);
  const span = hi - lo || 1;
  lo -= zero && lo === 0 ? 0 : span * 0.1;
  hi += span * 0.1;
  const x = (t) => left + (right - left) * (t - from) / (to - from);
  const y = (v) => bottom - (bottom - top) * (v - lo) / (hi - lo);
  const parts = [];
  // Lines at the bottom, middle and top, labelled.
  for (const f of [0, 0.5, 1]) {
    const v = lo + (hi - lo) * f;
    parts.push(svg('line', { class: 'tchart-grid', x1: left, x2: right, y1: y(v).toFixed(1), y2: y(v).toFixed(1) }));
    parts.push(svg('text', { class: 'tchart-y', x: left - 6, y: (y(v) + 5).toFixed(1), 'text-anchor': 'end' }, `${v.toFixed(digits)}${unit}`));
  }
  // A time every 6 hours.
  let first = nextHour(from);
  while (new Date(first).getHours() % 6) first = hourStart(first + 90 * 60000);
  for (let t = first; t <= to; t += 6 * HOUR) {
    const px = x(t);
    if (px < left + 12 || px > right - 12) continue;
    parts.push(svg('line', { class: 'tchart-tick', x1: px.toFixed(1), x2: px.toFixed(1), y1: top, y2: bottom }));
    const hour = new Date(t).getHours();
    parts.push(svg('text', { class: 'tchart-x', x: px.toFixed(1), y: height - 5, 'text-anchor': 'middle' }, hour === 0 ? 'midnight' : hour === 12 ? 'noon' : hour < 12 ? `${hour} am` : `${hour - 12} pm`));
  }
  for (const s of series) {
    const pts = s.points.filter((p) => p[1] != null);
    if (!pts.length) continue;
    // A reading holds until the next one: steps, not curves, so a quiet sensor doesn't look like a slope.
    let d = '';
    pts.forEach(([at, v], i) => {
      const px = x(Math.max(from, at)).toFixed(1);
      const py = y(v).toFixed(1);
      d += i === 0 ? `M${px} ${py}` : `H${px}V${py}`;
    });
    d += `H${x(to).toFixed(1)}`;
    parts.push(svg('path', { class: `tchart-line${s.dashed ? ' dashed' : ''}`, d, style: `stroke:${s.colour}` }));
    const last = pts.at(-1);
    if (!s.dashed) parts.push(svg('circle', { class: 'tchart-dot', cx: x(to).toFixed(1), cy: y(last[1]).toFixed(1), r: 3.5, style: `fill:${s.colour}` }));
  }
  el.replaceChildren(...parts);
  return el;
}

// Readings from Home Assistant's history: { entityId: [[at, value]] }, oldest first. Numbers, or the words for wind direction.
function historySeries(found, ids, attr) {
  const out = {};
  for (const id of ids) {
    out[id] = (found[id] || []).map((x) => {
      const at = (x.lu ?? x.lc ?? Date.parse(x.last_updated ?? x.last_changed) / 1000) * 1000;
      const raw = attr ? (x.a ?? x.attributes ?? {})[attr] : (x.s ?? x.state);
      const n = Number(raw);
      return [at, raw == null || raw === '' || !Number.isFinite(n) ? null : n];
    }).filter((p) => Number.isFinite(p[0]));
  }
  return out;
}

function stationSettings(config) {
  const s = config.pages.weather?.station;
  if (!s || !asList(s.sources).length) return null;
  return { sources: asList(s.sources), today: s.today || {} };
}

function stationSheet(app) {
  const s = stationSettings(app.config);
  if (!s) return null;
  let past = null; // { entityId: [[at, value]] } plus weather entities as `${id}|${attr}`
  let loadedAt = 0;
  let drawn = '';
  let chartsDrawn = '';

  const source = (src, i) => ({ ...src, colour: src.colour || STATION_COLOURS[i % STATION_COLOURS.length], name: src.name || app.hass?.states[src.weather]?.attributes.friendly_name || `Source ${i + 1}` });
  const sources = () => s.sources.map(source);
  // Where a reading comes from: { id, attr } for a weather entity's attribute, { id } for a sensor, or null.
  function whereFrom(src, key) {
    if (src[key]) return { id: src[key] };
    const attr = STATION_MEASURES.find((m) => m[0] === key)?.[3];
    if (src.weather && attr && app.hass.states[src.weather]?.attributes[attr] != null) return { id: src.weather, attr };
    return null;
  }
  // The reading now, as words: "22.5°", "51%", "14 km/h", "SE".
  function reading(src, key) {
    const from = whereFrom(src, key);
    if (!from) return null;
    const state = app.hass.states[from.id];
    if (!state) return { text: 'Not found', id: from.id };
    if (!from.attr && problem(app.hass, from.id)) return { text: '–', id: from.id };
    const raw = from.attr ? state.attributes[from.attr] : state.state;
    const m = STATION_MEASURES.find((x) => x[0] === key);
    if (key === 'wind_direction') {
      const b = wxBearing(raw);
      return { text: b ? b.word : '–', id: from.id, deg: b?.deg };
    }
    const n = Number(raw);
    if (raw == null || raw === '' || raw === 'unknown') return { text: '–', id: from.id };
    if (!Number.isFinite(n)) return { text: String(raw), id: from.id };
    const unitKey = { temperature: 'temperature_unit', feels_like: 'temperature_unit', dew_point: 'temperature_unit', wind: 'wind_speed_unit', gust: 'wind_speed_unit', pressure: 'pressure_unit' }[key];
    const unit = from.attr ? state.attributes[unitKey] || m[2] : state.attributes.unit_of_measurement ?? m[2];
    const digits = ['temperature', 'feels_like', 'dew_point', 'rain_today', 'rain', 'pressure'].includes(key) ? 1 : 0;
    const shown = unit === '°C' || unit === '°F' ? `${n.toFixed(digits)}°` : `${n.toFixed(digits)}${unit === '%' ? '%' : unit ? ` ${unit}` : ''}`;
    return { text: shown, id: from.id, value: n };
  }

  // ---- Now, from each source
  const table = h('div', { class: 'stn-table' });
  const keyRow = h('div', { class: 'stn-keys' });
  // ---- Today's forecast
  const today = h('div', { class: 'stn-today' });
  // ---- Charts
  const charts = h('div', { class: 'stn-charts' });
  const loadNote = h('span', { class: 'card-note' });

  const close = () => { shade.hidden = true; drawn = ''; chartsDrawn = ''; poll.stop(); };
  const body = h('div', { class: 'stn-body' },
    h('div', { class: 'stn-side' },
      h('section', { class: 'stn-card', 'aria-label': 'Now, from each source' }, h('p', { class: 'think-label' }, 'Now, from each source'), table),
      h('section', { class: 'stn-card', 'aria-label': 'Today' }, h('p', { class: 'think-label' }, 'Today'), today)),
    h('div', { class: 'stn-main' },
      h('div', { class: 'stn-mainhead' }, h('p', { class: 'think-label' }, 'Last 24 hours'), keyRow, loadNote),
      charts));
  const sheet = h('div', { class: 'sheet think-sheet stn-sheet', role: 'dialog', 'aria-label': 'Weather station' },
    h('div', { class: 'think-head' },
      h('button', { type: 'button', class: 'think-back', 'aria-label': 'Back', onclick: close }, icon('M15 5l-7 7 7 7', 24), 'Back'),
      h('h2', {}, 'Weather station'), h('button', { type: 'button', class: 'strong', onclick: close }, 'Close')),
    body);
  const shade = h('div', { class: 'shade think-shade stn-shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);

  // The last 24 hours from Home Assistant: sensors as plain readings, weather entities with their attributes.
  async function load() {
    const end = Date.now();
    const from = end - DAY;
    const list = sources();
    const plain = new Set();
    const full = new Set();
    for (const src of list) {
      for (const [, keys] of STATION_CHARTS) {
        for (const key of keys) {
          const where = whereFrom(src, key);
          if (where) (where.attr ? full : plain).add(where.id);
        }
      }
    }
    const ask = (ids, attrs) => (ids.length ? app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date(end).toISOString(),
      entity_ids: ids, minimal_response: !attrs, no_attributes: !attrs, significant_changes_only: false,
    }) : Promise.resolve({}));
    const [a, b] = await Promise.all([ask([...plain], false), ask([...full], true)]);
    const out = historySeries(a, [...plain]);
    for (const id of full) {
      for (const m of STATION_MEASURES) if (m[3]) out[`${id}|${m[3]}`] = historySeries(b, [id], m[3])[id];
    }
    past = { series: out, from, to: end };
    loadedAt = end;
    drawn = '';
    update();
    return true;
  }
  const poll = poller(app, load, 10 * 60000, 60000);

  function drawTable(list) {
    const rows = STATION_MEASURES.filter(([key]) => list.some((src) => whereFrom(src, key)));
    table.style.setProperty('--stn-cols', list.length);
    table.replaceChildren(
      h('span', { class: 'stn-corner' }),
      ...list.map((src) => h('b', { class: 'stn-src', style: `--c:${src.colour}` }, h('i', {}), h('span', {}, src.name, src.note ? h('small', {}, src.note) : null))),
      ...rows.flatMap(([key, name]) => [
        h('span', { class: 'stn-name' }, name),
        ...list.map((src) => {
          const r = reading(src, key);
          if (!r) return h('span', { class: 'stn-cell none' }, '');
          return historyTap(app, r.id, { class: 'stn-cell' }, r.text, r.deg == null ? null : windArrow(r.deg));
        }),
      ]));
    keyRow.replaceChildren(...list.map((src) => h('span', { class: 'stn-key', style: `--c:${src.colour}` }, h('i', {}), src.name)));
  }

  function drawToday() {
    const t = s.today;
    const { hass } = app;
    const words = (id) => (id && hass.states[id] && !problem(hass, id) && !['unknown', ''].includes(hass.states[id].state) ? String(hass.states[id].state) : null);
    const facts = [];
    const add = (name, text, id) => { if (text) facts.push(historyTap(app, id, { class: 'stn-fact' }, h('small', {}, name), h('b', {}, text))); };
    const deg = (id) => { const n = numberOf(hass, id); return n == null ? null : `${Math.round(n)}°`; };
    add('High', deg(t.high), t.high);
    add('Low', deg(t.low), t.low);
    const chance = numberOf(hass, t.rain_chance);
    add('Rain chance', chance == null ? null : `${Math.round(chance)}%`, t.rain_chance);
    const amount = words(t.rain_amount);
    add('Rain amount', amount == null ? null : `${amount === '0' ? 'None' : `${amount} mm`}`, t.rain_amount);
    const uv = t.uv ? chipLook(hass, { entity: t.uv, kind: 'uv', name: '' }) : null;
    const timeOf = (id) => { const w = words(id); const d = w ? new Date(w) : null; return d && !Number.isNaN(d.getTime()) ? formatTime(d) : null; };
    const uvFrom = timeOf(t.uv_from);
    const uvTo = timeOf(t.uv_to);
    if (uv) facts.push(historyTap(app, t.uv, { class: 'stn-fact stn-tone', style: uv.colour ? `--tone:${uv.colour}` : null }, h('small', {}, 'UV'),
      h('b', {}, uv.text.trim().replace(/^./, (c) => c.toUpperCase())), uvFrom && uvTo ? h('span', { class: 'mute' }, `Protect ${uvFrom} to ${uvTo}`) : null));
    const fire = t.fire ? chipLook(hass, { entity: t.fire, kind: 'fire', name: '' }) : null;
    if (fire) facts.push(historyTap(app, t.fire, { class: 'stn-fact stn-tone', style: fire.colour ? `--tone:${fire.colour}` : null }, h('small', {}, 'Fire danger'), h('b', {}, fire.text.trim().replace(/^./, (c) => c.toUpperCase()))));
    const warn = t.warnings ? chipLook(hass, { entity: t.warnings, kind: 'warnings' }) : null;
    if (warn) facts.push(historyTap(app, t.warnings, { class: `stn-fact${warn.colour ? ' stn-tone' : ''}`, style: warn.colour ? `--tone:${warn.colour}` : null }, h('small', {}, 'Warnings'), h('b', {}, warn.text)));
    const text = words(t.text);
    today.replaceChildren(text ? h('p', { class: 'stn-text' }, text) : null, h('div', { class: 'stn-facts' }, facts));
  }

  function drawCharts(list) {
    const phone = app.stage?.hasAttribute('data-phone');
    const width = phone ? 360 : 330;
    const from = past ? past.from : Date.now() - DAY;
    const to = past ? Math.max(past.to, Date.now()) : Date.now();
    const cards = [];
    for (const [name, keys, note, zero] of STATION_CHARTS) {
      const series = [];
      let first = null;
      let unit = '';
      for (const src of list) {
        keys.forEach((key, k) => {
          const where = whereFrom(src, key);
          if (!where) return;
          first = first || where.id;
          if (!unit) {
            const r = reading(src, key);
            unit = r?.text.match(/°|%/)?.[0] || '';
          }
          const points = past?.series[where.attr ? `${where.id}|${where.attr}` : where.id] || [];
          series.push({ points, colour: src.colour, dashed: k > 0 });
        });
      }
      if (!series.length) continue;
      const usedNote = note && series.some((x) => x.dashed) ? note : null;
      const digits = name === 'Rain today' ? 1 : 0;
      cards.push(historyTap(app, first, { class: 'stn-chart', 'aria-label': `${name}, last 24 hours` },
        h('span', { class: 'stn-charthead' }, h('b', {}, name), usedNote ? h('small', {}, usedNote) : null),
        past ? timeChart({ width, height: 150, from, to, series, unit, zero: Boolean(zero), ceiling: zero ? 1 : null, digits, label: `${name}, last 24 hours` })
          : h('span', { class: 'stn-wait' }, 'Loading the last 24 hours')));
    }
    charts.replaceChildren(...cards);
  }

  function update() {
    if (shade.hidden || !app.hass) return;
    const list = sources();
    const key = JSON.stringify([loadedAt, Math.floor(Date.now() / 60000), list.map((src) => STATION_KEYS.map((k) => { const w = whereFrom(src, k); return w ? [app.hass.states[w.id]?.state, w.attr ? app.hass.states[w.id]?.attributes[w.attr] : null] : null; })),
      STATION_TODAY.map((k) => app.hass.states[s.today[k]]?.state), app.stage?.hasAttribute('data-phone')]);
    if (key === drawn) return;
    drawn = key;
    drawTable(list);
    drawToday();
    // The charts change only with a history reload (and the layout), or every 10 minutes to keep up with now.
    const chartKey = JSON.stringify([loadedAt, Math.floor(Date.now() / 600000), app.stage?.hasAttribute('data-phone')]);
    if (chartKey !== chartsDrawn) { chartsDrawn = chartKey; drawCharts(list); }
    setText(loadNote, past ? `Updated ${formatTime(new Date(loadedAt))}` : '');
  }

  return {
    el: shade,
    open() { shade.hidden = false; drawn = ''; chartsDrawn = ''; body.scrollTop = 0; update(); poll.start(); },
    close,
    update,
  };
}
