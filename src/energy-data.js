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

// Average house use at each time of day over the last week.
async function loadTypical(hass, s, now) {
  const rows = (await statistics(hass, [s.load], midnight(now, -7), midnight(now), 'hour'))[s.load] || [];
  const sum = Array(288).fill(0);
  const count = Array(288).fill(0);
  for (const row of rows) {
    if (row.mean == null) continue;
    const first = slotOfDay(new Date(row.start).getTime());
    for (let i = first; i < first + 12; i++) { sum[i % 288] += row.mean; count[i % 288]++; }
  }
  return rows.length ? sum.map((v, i) => (count[i] ? v / count[i] : null)) : null;
}

// Weather as it was, then as forecast: [{ at, condition }], oldest first.
async function loadWeather(hass, id, now) {
  if (!id) return [];
  const past = hass.callWS({ type: 'history/history_during_period', start_time: new Date(midnight(now, -1)).toISOString(), end_time: new Date(now).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false })
    .then((r) => (r[id] || []).map((x) => ({ at: (x.lu ?? x.lc) * 1000, condition: x.s })));
  const next = hass.callService('weather', 'get_forecasts', { type: 'hourly' }, { entity_id: id }, false, true)
    .then((r) => r.response[id].forecast.map((f) => ({ at: Date.parse(f.datetime), condition: f.condition })).filter((f) => f.at > now));
  const parts = await Promise.all([past, next].map((p) => p.catch(() => [])));
  return parts.flat().filter((w) => WEATHER[w.condition]).sort((a, b) => a.at - b.at);
}

function weatherAt(list, time) {
  let found = list[0];
  for (const w of list) { if (w.at > time) break; found = w; }
  return found?.condition;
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

// Runs the battery forward: solar covers the house, then the battery, and the rest goes to the grid.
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

// Wholesale price in cents for each half hour of the next 24 hours.
function priceBars(forecasts, now) {
  const half = 30 * 60000;
  const groups = new Map();
  for (const f of Array.isArray(forecasts) ? forecasts : []) {
    const at = Date.parse(f.start_time);
    if (!(Date.parse(f.end_time) > now) || !(at < now + DAY) || f.spot_per_kwh == null) continue;
    const key = Math.floor(at / half) * half;
    groups.set(key, [...(groups.get(key) || []), f.spot_per_kwh * 100]);
  }
  return [...groups].sort((a, b) => a[0] - b[0]).map(([at, list]) => ({ at, cents: list.reduce((a, b) => a + b, 0) / list.length }));
}

function money(cents) {
  const n = Math.round(cents);
  const sign = n < 0 ? '−' : '';
  return Math.abs(n) >= 100 ? `${sign}$${(Math.abs(n) / 100).toFixed(2)}` : `${sign}${Math.abs(n)}c`;
}
