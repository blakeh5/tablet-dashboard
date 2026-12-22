// Numbers behind the Energy page: recorded history, the rest of the day's forecast, and prices.
const SLOT = 5 * 60000; // Home Assistant keeps 5-minute statistics for about 10 days
const POWER = ['solar', 'load', 'buy', 'sell', 'charge', 'discharge'];

const midnight = (time, days = 0) => { const d = new Date(time); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime(); };
const slotOfDay = (time) => { const d = new Date(time); return d.getHours() * 12 + Math.floor(d.getMinutes() / 5); };

function statistics(hass, ids, start, end, period) {
  return hass.callWS({
    type: 'recorder/statistics_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
    statistic_ids: [...new Set(ids)], period, types: ['mean'], units: { power: 'kW' },
  });
}

// One day as a list of 5-minute readings. A slot with nothing recorded stays empty.
async function loadDay(hass, s, start, now) {
  const end = midnight(start, 1);
  const rows = await statistics(hass, [...POWER, 'battery'].map((k) => s[k]), start, Math.min(end, now), '5minute');
  const slots = Array.from({ length: Math.round((end - start) / SLOT) }, () => null);
  for (const key of [...POWER, 'battery']) {
    for (const row of rows[s[key]] || []) {
      const i = Math.floor((new Date(row.start).getTime() - start) / SLOT);
      if (row.mean != null && i >= 0 && i < slots.length) (slots[i] ??= {})[key] = row.mean;
    }
  }
  return { start, end, slots };
}

// The last week of house use: the average at each time of day, and each day's total in kWh.
async function loadWeek(hass, s, now) {
  const from = midnight(now, -7);
  const rows = (await statistics(hass, [s.load], from, midnight(now), 'hour'))[s.load] || [];
  const sum = Array(288).fill(0);
  const count = Array(288).fill(0);
  const days = Array.from({ length: 7 }, (_, i) => ({ start: midnight(from, i), kwh: 0, hours: 0 }));
  for (const row of rows) {
    if (row.mean == null) continue;
    const t = new Date(row.start).getTime();
    const first = slotOfDay(t);
    for (let i = first; i < first + 12; i++) { sum[i % 288] += row.mean; count[i % 288]++; }
    const day = days.find((d) => t >= d.start && t < midnight(d.start, 1));
    if (day) { day.kwh += row.mean; day.hours++; }
  }
  return {
    typical: rows.length ? sum.map((v, i) => (count[i] ? v / count[i] : null)) : null,
    // A day with more than a couple of hours missing has no total.
    days: days.map((d) => ({ start: d.start, kwh: d.hours >= 22 ? d.kwh / d.hours * 24 : null })),
  };
}

// Weather as it was, then as forecast: [{ at, condition, rain }], oldest first. `rain` (mm an hour) comes from the
// rain sensor's history, so it is only there for the past, and only with a rain sensor.
async function loadWeather(hass, id, now, rain) {
  if (!id) return [];
  const past = hass.callWS({ type: 'history/history_during_period', start_time: new Date(midnight(now, -1)).toISOString(), end_time: new Date(now).toISOString(), entity_ids: rain ? [id, rain] : [id], minimal_response: true, no_attributes: true, significant_changes_only: false })
    .then((r) => {
      const read = (key) => (r[key] || []).map((x) => ({ at: (x.lu ?? x.lc) * 1000, ...(key === id ? { condition: x.s } : { rain: rainRate(x.s, hass.states[rain]?.attributes.unit_of_measurement) }) }));
      if (!rain) return read(id);
      let last = { rain: 0 };
      return [...read(id), ...read(rain)].sort((a, b) => a.at - b.at).map((x) => (last = { ...last, ...x }));
    });
  const next = hass.callService('weather', 'get_forecasts', { type: 'hourly' }, { entity_id: id }, false, true)
    .then((r) => r.response[id].forecast.map((f) => ({ at: Date.parse(f.datetime), condition: f.condition })).filter((f) => f.at > now));
  const parts = await Promise.all([past, next].map((p) => p.catch(() => [])));
  return parts.flat().filter((w) => CONDITIONS[w.condition]).sort((a, b) => a.at - b.at);
}

function weatherAt(list, time) { // { condition, rain }
  let found = list[0];
  for (const w of list) { if (w.at > time) break; found = w; }
  return { condition: found?.condition, rain: found?.rain };
}

// Power for one moment, with below zero meaning out of the battery or in from the grid.
function flowOf(r) {
  const less = (a, b) => (a == null || b == null ? null : a - b);
  return { solar: r?.solar ?? null, house: r?.load ?? null, battery: less(r?.charge, r?.discharge), grid: less(r?.sell, r?.buy), level: r?.battery ?? null };
}

// kWh over a day so far. Small gaps are filled with the average; big ones mean no answer.
function energyOf(day, key, now) {
  const past = day.slots.slice(0, Math.floor((Math.min(now, day.end) - day.start) / SLOT));
  const known = past.map((r) => r?.[key]).filter((v) => v != null);
  if (!known.length || known.length < past.length * 0.9 - 2) return null;
  return known.reduce((a, b) => a + b, 0) / known.length * past.length * SLOT / HOUR;
}

// Solar forecast in kW at a moment, from half-hour figures given by the forecast sensors.
function solarForecast(hass, ids) {
  const points = (ids || []).slice(0, 3).flatMap((id) => hass.states[id]?.attributes.detailedForecast || [])
    .map((f) => ({ at: Date.parse(f.period_start) + 15 * 60000, kw: f.pv_estimate })).filter((p) => Number.isFinite(p.at) && p.kw != null).sort((a, b) => a.at - b.at);
  return (time) => {
    const i = points.findIndex((p) => p.at >= time);
    if (i < 0) return null;
    const b = points[i];
    const a = points[i - 1];
    return !a || b.at - a.at > HOUR ? (b.at - time > HOUR ? null : b.kw) : a.kw + (b.kw - a.kw) * (time - a.at) / (b.at - a.at);
  };
}

// The forecast's solar for today up to a moment, in kWh, from its half-hour figures.
function solarSoFar(hass, id, now) {
  const list = hass.states[id]?.attributes.detailedForecast;
  if (!Array.isArray(list)) return null;
  let total = 0;
  let any = false;
  for (const f of list) {
    const at = Date.parse(f.period_start);
    if (!Number.isFinite(at) || f.pv_estimate == null || midnight(at) !== midnight(now)) continue;
    any = true;
    total += f.pv_estimate * Math.max(0, Math.min(30 * 60000, now - at)) / HOUR;
  }
  return any ? total : null;
}

// Each solar array's power through today: { id: [[time, value]] }. Arrays without
// recorded statistics are read from the state history instead, in 5-minute steps.
async function loadArrays(hass, arrays, start, now) {
  const ids = [...new Set(arrays.map((a) => a.power || a.entity))];
  const stats = await statistics(hass, ids, start, now, '5minute');
  const out = {};
  const rest = [];
  for (const id of ids) {
    const rows = (stats[id] || []).filter((r) => r.mean != null);
    const unit = hass.states[id]?.attributes.unit_of_measurement;
    const scale = unit === 'W' ? 0.001 : unit === 'MW' ? 1000 : 1; // power is drawn in kW, as the readings above it are
    if (rows.length) out[id] = rows.map((r) => [new Date(r.start).getTime() + SLOT / 2, r.mean * scale]);
    else rest.push(id);
  }
  if (!rest.length) return out;
  const found = await hass.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(now).toISOString(), entity_ids: rest, minimal_response: true, no_attributes: true, significant_changes_only: false });
  for (const id of rest) {
    const unit = hass.states[id]?.attributes.unit_of_measurement;
    const scale = unit === 'W' ? 0.001 : unit === 'MW' ? 1000 : 1;
    const changes = (found[id] || []).map((x) => [(x.lu ?? x.lc) * 1000, Number(x.s)]);
    const points = [];
    let i = 0;
    let value = null;
    for (let t = start + SLOT / 2; t < now; t += SLOT) {
      while (i < changes.length && changes[i][0] <= t) { value = Number.isFinite(changes[i][1]) ? changes[i][1] * scale : null; i++; }
      points.push([t, value]);
    }
    out[id] = points;
  }
  return out;
}

// Runs the battery forward: solar covers the house, then the battery, and the rest goes to the grid.
// The card's own forecast, redone to follow the advice sensor's, so every screen shows the same
// battery. `series` is the sensor's points, each at the end of its half-hour, with the house and
// solar kW it expected when it gives them. Past the last point the battery carries on from it.
function follow(list, series, { level, now, capacity, reserve }) {
  const points = series.filter((p) => p.pct != null && p.at > now);
  if (!points.length || level == null) return list;
  const floor = reserve / capacity * 100;
  const path = [{ at: now, pct: level }, ...points];
  const end = path.at(-1).at;
  let i = 1;
  let own = level;
  let shown = level;
  return list.map((r) => {
    const t = r.at + SLOT;
    while (i < path.length - 1 && path[i].at < t) i++;
    const a = path[i - 1];
    const b = path[i];
    const within = t <= end;
    shown = within ? a.pct + (b.pct - a.pct) * Math.max(0, Math.min(1, (t - a.at) / (b.at - a.at)))
      : Math.max(floor, Math.min(100, shown + r.battery - own));
    own = r.battery;
    const load = (within ? b.load : null) ?? r.load;
    const solar = (within ? b.solar : null) ?? r.solar;
    // Spare solar charges until full and then exports; a shortfall uses the battery down to the reserve, then the grid.
    const spare = solar - load;
    const charge = spare > 0 && shown < 99.5 ? spare : 0;
    const discharge = spare < 0 && shown > floor + 0.5 ? -spare : 0;
    return { ...r, load, solar, charge, discharge, sell: spare > 0 ? spare - charge : 0, buy: spare < 0 ? -spare - discharge : 0, battery: shown };
  });
}

function project({ from, to, level, solarAt, typical, capacity, reserve, standby }) {
  const out = [];
  let stored = level / 100 * capacity;
  for (let at = from; at < to; at += SLOT) {
    const solar = solarAt(at + SLOT / 2);
    const load = typical[slotOfDay(at)];
    if (solar == null || load == null) break;
    const spare = (solar - load - standby) * SLOT / HOUR;
    const next = spare > 0 ? Math.max(stored, Math.min(capacity, stored + spare)) : Math.min(stored, Math.max(reserve, stored + spare));
    const battery = (next - stored) * HOUR / SLOT;
    const grid = solar - load - standby - battery;
    stored = next;
    out.push({ at, solar, load, charge: Math.max(0, battery), discharge: Math.max(0, -battery), sell: Math.max(0, grid), buy: Math.max(0, -grid), battery: stored / capacity * 100 });
  }
  return out;
}

// A price in cents for each half hour of the next 24 hours. `field` is the
// forecast's price: per_kwh is what is paid, spot_per_kwh the wholesale price.
function priceBars(forecasts, now, field = 'spot_per_kwh') {
  const half = 30 * 60000;
  const groups = new Map();
  for (const f of Array.isArray(forecasts) ? forecasts : []) {
    const at = Date.parse(f.start_time);
    if (!(Date.parse(f.end_time) > now) || !(at < now + DAY) || f[field] == null) continue;
    const key = Math.floor(at / half) * half;
    groups.set(key, [...(groups.get(key) || []), f[field] * 100]);
  }
  return [...groups].sort((a, b) => a[0] - b[0]).map(([at, list]) => ({ at, cents: list.reduce((a, b) => a + b, 0) / list.length }));
}

function money(cents) {
  const n = Math.round(cents);
  const sign = n < 0 ? '−' : '';
  return Math.abs(n) >= 100 ? `${sign}$${(Math.abs(n) / 100).toFixed(2)}` : `${sign}${Math.abs(n)}c`;
}
