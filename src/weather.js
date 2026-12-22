// The Weather page: the weather now, the next 24 hours (or a picked day's hours), the next 7 days,
// optional UV, fire danger and warnings chips, and an optional rain radar beside the days.

// Small pictures for each kind of weather, in a 24 x 24 box. Fixed drawings, never anything read from Home Assistant.
const WX_ART = {
  sun: '<circle cx="12" cy="12" r="4.2" fill="#f7b928"/><g stroke="#f7b928" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></g>',
  moon: '<path d="M15.5 3.5a8 8 0 1 0 5 13.5 7 7 0 0 1-5-13.5z" fill="#b9c7e8"/>',
  cloud: '<path d="M7 18.5h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 18.5z" fill="#c3cfdc" stroke="#8b9db1" stroke-width="1.2"/>',
  part: '<circle cx="8.5" cy="8.5" r="3.6" fill="#f7b928"/><g stroke="#f7b928" stroke-width="1.6" stroke-linecap="round"><path d="M8.5 1.8v1.6M1.8 8.5h1.6M3.8 3.8l1.1 1.1M13.2 3.8l-1.1 1.1"/></g><path d="M9 19.5h9a3.6 3.6 0 0 0 .4-7.2 5 5 0 0 0-9.6 1A3.1 3.1 0 0 0 9 19.5z" fill="#d6dfe8" stroke="#8b9db1" stroke-width="1.2"/>',
  partnight: '<path d="M9.5 2.5a5.5 5.5 0 1 0 3.8 9.4 4.8 4.8 0 0 1-3.8-9.4z" fill="#b9c7e8"/><path d="M9 19.5h9a3.6 3.6 0 0 0 .4-7.2 5 5 0 0 0-9.6 1A3.1 3.1 0 0 0 9 19.5z" fill="#c3cfdc" stroke="#8b9db1" stroke-width="1.2"/>',
  rain: '<path d="M7 15h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 15z" fill="#a9b8c8" stroke="#7d8ea3" stroke-width="1.2"/><g stroke="#2f7fd0" stroke-width="1.8" stroke-linecap="round"><path d="M8 17.5l-1 3M12 17.5l-1 3M16 17.5l-1 3"/></g>',
  heavy: '<path d="M7 14h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 14z" fill="#8f9eb0" stroke="#6b7c91" stroke-width="1.2"/><g stroke="#2f7fd0" stroke-width="2" stroke-linecap="round"><path d="M7 16.5l-1.4 4.5M10.5 16.5l-1.4 4.5M14 16.5l-1.4 4.5M17.5 16.5l-1.4 4.5"/></g>',
  storm: '<path d="M7 14h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 14z" fill="#8f9eb0" stroke="#6b7c91" stroke-width="1.2"/><path d="M12.5 14.5 10 19h3l-1.5 3.5" fill="none" stroke="#f7b928" stroke-width="1.9" stroke-linejoin="round"/><g stroke="#2f7fd0" stroke-width="1.7" stroke-linecap="round"><path d="M7.5 16.5l-.8 2.4M17 16.5l-.8 2.4"/></g>',
  fog: '<path d="M7 13h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 13z" fill="#c3cfdc" stroke="#8b9db1" stroke-width="1.2"/><g stroke="#8b9db1" stroke-width="1.8" stroke-linecap="round"><path d="M4 16h16M6 19.5h12"/></g>',
  wind: '<g fill="none" stroke="#8b9db1" stroke-width="1.9" stroke-linecap="round"><path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/></g>',
  snow: '<path d="M7 15h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 15z" fill="#c3cfdc" stroke="#8b9db1" stroke-width="1.2"/><g fill="#7cc0ff"><circle cx="8" cy="19" r="1.4"/><circle cx="12" cy="21" r="1.4"/><circle cx="16" cy="19" r="1.4"/></g>',
};
const WX_PICTURE = {
  sunny: 'sun', 'clear-night': 'moon', partlycloudy: 'part', cloudy: 'cloud', fog: 'fog', rainy: 'rain', pouring: 'heavy',
  lightning: 'storm', 'lightning-rainy': 'storm', windy: 'wind', 'windy-variant': 'wind', hail: 'snow', snowy: 'snow', 'snowy-rainy': 'snow', exceptional: 'cloud',
};
function wxArt(condition, night) {
  const name = WX_PICTURE[condition] || 'cloud';
  return night && name === 'sun' ? 'moon' : night && name === 'part' ? 'partnight' : name;
}
function wxIcon(condition, size, night = false) {
  const el = svg('svg', { class: 'wx-icon', width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true' });
  el.innerHTML = WX_ART[wxArt(condition, night)];
  return el;
}
function wxWords(condition, night = false) {
  const words = night && condition === 'sunny' ? 'clear' : WEATHER[condition] || '';
  return words ? words[0].toUpperCase() + words.slice(1) : '';
}

const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
// Where the wind comes from, as degrees or a compass word.
function wxBearing(bearing) {
  if (bearing == null || bearing === '') return null;
  const n = Number(bearing);
  if (Number.isFinite(n)) return { word: COMPASS[Math.round(((n % 360) + 360) % 360 / 22.5) % 16], deg: n };
  const i = COMPASS.indexOf(String(bearing).toUpperCase());
  return i < 0 ? { word: String(bearing), deg: null } : { word: COMPASS[i], deg: i * 22.5 };
}
// Points the way the wind is blowing.
function windArrow(deg) {
  return svg('svg', { class: 'wx-arrow', width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    svg('path', { d: 'M12 3l5 16-5-4-5 4z', fill: 'currentColor', transform: `rotate(${deg + 180} 12 12)` }));
}

function wxHourName(time) {
  const hour = new Date(time).getHours();
  return hour === 0 ? '12 am' : hour === 12 ? '12 pm' : hour < 12 ? `${hour} am` : `${hour - 12} pm`;
}

// ---- Chips: UV, fire danger, warnings, or any sensor's state.
const UV_LEVELS = [[11, 'extreme', '#c9a7f5'], [8, 'very high', '#f59a9a'], [6, 'high', '#ffc65c'], [3, 'moderate', '#f7e36b'], [0, 'low', '#9fe0a8']];
const FIRE_COLOURS = { moderate: '#8fd48a', high: '#ffe24d', 'very high': '#ffb347', severe: '#ffb347', extreme: '#ff8a3c', catastrophic: '#d23a3a' };
const CHIP_KINDS = ['uv', 'fire', 'warnings', 'text'];
const CHIP_NAMES = { uv: 'UV', fire: 'Fire danger', warnings: 'Warnings' };

// Text and colour for one chip, or null when there's nothing to show.
function chipLook(hass, chip) {
  const state = hass.states[chip.entity];
  if (!state || problem(hass, chip.entity) || ['unknown', ''].includes(state.state)) return null;
  const kind = chip.kind || 'text';
  const name = chip.name ?? CHIP_NAMES[kind] ?? state.attributes.friendly_name ?? '';
  const words = String(state.state).trim();
  const n = Number(words);
  const low = words.toLowerCase();
  if (kind === 'uv') {
    const level = Number.isFinite(n) ? UV_LEVELS.find(([from]) => n >= from) : UV_LEVELS.find(([, word]) => word === low);
    return level ? { text: `${name} ${Number.isFinite(n) ? `${Math.round(n)} ` : ''}${level[1]}`, colour: level[2] } : { text: `${name} ${words}` };
  }
  if (kind === 'fire') return { text: `${name} ${low}`, colour: FIRE_COLOURS[low], light: low === 'catastrophic' };
  if (kind === 'warnings' && Number.isFinite(n)) return n > 0 ? { text: `${Math.round(n)} warning${n === 1 ? '' : 's'}`, colour: '#ff8a3c' } : { text: 'No warnings' };
  return { text: name ? `${name} ${words}` : words };
}

// ---- Forecast helpers

// Daily forecast, today first, at most 7 days.
function forecastDays(daily, now) {
  const today = midnight(now);
  const days = [];
  for (const f of daily || []) {
    if (f.temperature == null && f.templow == null) continue;
    const away = Math.round((midnight(Date.parse(f.datetime)) - today) / DAY);
    if (!(away >= 0 && away < 7) || days.some((d) => d.away === away)) continue;
    days.push({ away, start: midnight(today, away), f });
  }
  return days.sort((a, b) => a.away - b.away);
}

function isWet(f, chance) { return (f.precipitation_probability ?? 0) >= chance || (f.precipitation ?? 0) >= 1; }

const DESCRIPTION_KEYS = ['detailed_description', 'extended_text', 'description', 'summary', 'short_description', 'short_text'];
function dayDescription(f) {
  for (const key of DESCRIPTION_KEYS) if (typeof f[key] === 'string' && f[key].trim()) return f[key].trim();
  const parts = [wxWords(f.condition)];
  if (f.precipitation_probability >= 5) parts.push(`${Math.round(f.precipitation_probability)}% chance of rain`);
  if (f.precipitation) parts.push(`about ${round1(f.precipitation)} mm`);
  const wind = wxBearing(f.wind_bearing);
  if (f.wind_speed != null) parts.push(`wind ${Math.round(f.wind_speed)} km/h${wind ? ` from the ${wind.word}` : ''}`);
  return `${parts.filter(Boolean).join(', ')}.`;
}

// A value at one moment, in a straight line between the forecast points either side.
function between(points, time, key) {
  let before = null;
  for (const p of points) {
    if (p[key] == null) continue;
    if (p.at === time) return p[key];
    if (p.at < time) before = p;
    else return before ? before[key] + (p[key] - before[key]) * (time - before.at) / (p.at - before.at) : (p.at - time <= 2 * HOUR ? p[key] : null);
  }
  return before && time - before.at <= 2 * HOUR ? before[key] : null;
}

// ---- The page

function weatherPage(app, page, settings) {
  const home = app.config.pages.home || {};
  const nowId = settings.weather || home.weather;
  // Which entity gives which forecast: as set, else whichever of the weather entities says it can.
  // (Some integrations, such as the BOM's, have one entity for daily and another, named ..._hourly, for hourly.)
  const given = [settings.weather, settings.forecast, home.weather, home.forecast].filter(Boolean);
  const able = (bit) => [...given, ...given.map((id) => `${id}_hourly`)].find((id) => app.hass.states[id]?.attributes.supported_features & bit);
  const dailyFrom = () => settings.forecast || home.forecast || able(1) || nowId;
  const hourlyFrom = () => settings.hourly || able(2) || nowId;
  if (!nowId) return basicPage(app, page, settings);
  const hot = settings.hot_day ?? home.hot_day ?? 35;
  const wetChance = settings.rain_chance ?? 30;
  const sunId = app.config.sun || 'sun.sun';
  let daily = [];
  let hourly = [];
  let hourlyFailed = false;
  let forecastStamp = 0; // goes up when either forecast is fetched, so a redraw needn't compare them whole
  let picked = 0; // days from today
  let radarChoice = null; // null: open when there is any chance of rain today; otherwise true or false as tapped

  const fetch = async (id, type) => {
    const result = await app.hass.callService('weather', 'get_forecasts', { type }, { entity_id: id }, false, true);
    return result.response[id]?.forecast || [];
  };
  const dailyPoll = poller(app, async () => { daily = await fetch(dailyFrom(), 'daily'); forecastStamp++; draw(); return true; }, 30 * 60000, 60000);
  const hourlyPoll = poller(app, async () => {
    try { hourly = await fetch(hourlyFrom(), 'hourly'); hourlyFailed = false; forecastStamp++; } catch (err) { console.warn('Tablet Dashboard:', err); hourlyFailed = true; }
    draw();
    return !hourlyFailed;
  }, 30 * 60000, 5 * 60000);

  // ---- Now
  const nowIcon = h('span', { class: 'wx-now-icon' });
  const nowDeg = h('span', {});
  const nowWords = h('span', {});
  const feels = h('span', { class: 'mute' });
  const place = h('span', { class: 'card-note' });
  const facts = h('div', { class: 'wx-facts' });
  const chips = h('div', { class: 'wx-chips' });
  const nowCard = h('section', { class: 'card wx-card wx-nowcard', 'aria-label': 'Weather now' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Now'), app.station ? h('span', { class: 'wx-headright' }, place, h('button', { type: 'button', class: 'quick wx-station', onclick: () => app.openStation() }, 'Station', icon(ADVICE_CHEVRON, 20))) : place),
    h('div', { class: 'wx-nowtop' }, nowIcon, historyTap(app, nowId, { class: 'wx-deg' }, nowDeg), h('div', { class: 'wx-nowwords' }, nowWords, feels)),
    facts, chips);

  // ---- Hours
  const hoursTitle = h('h2', {});
  const key = (cls, text) => h('span', { class: 'wx-key' }, h('i', { class: cls }), text);
  const chart = svg('svg', { class: 'wx-chart', viewBox: '0 0 734 196', role: 'img', 'aria-label': 'Temperature and rain chance by hour' });
  const hoursNote = h('div', { class: 'wx-note', hidden: '' });
  const hoursCard = h('section', { class: 'card wx-card wx-hours', 'aria-label': 'Hours' },
    h('div', { class: 'card-head' }, hoursTitle, h('span', { class: 'wx-keys' }, key('temp', 'Temperature'), key('wet', 'Rain chance'))),
    historyTap(app, nowId, { class: 'wx-plot' }, chart, hoursNote));

  // ---- Days and radar
  const desc = h('div', { class: 'wx-desc' });
  const cols = h('div', { class: 'wx-cols' });
  cols.addEventListener('click', (e) => {
    const day = e.target.closest?.('.wx-col');
    if (!day) return;
    picked = Number(day.dataset.away);
    draw();
  });
  // The radar is either another Home Assistant card (such as a radar map card), given by its settings,
  // or a camera or image entity whose picture is fetched again every few minutes.
  const radarCard = typeof settings.radar === 'object' ? settings.radar : null;
  const radarId = radarCard ? null : settings.radar;
  const radarImg = h('img', { class: 'wx-radar-img', alt: '' });
  const radarWhen = h('span', { class: 'card-note' });
  const radarMissing = h('div', { class: 'wx-note', hidden: '' }, radarCard ? 'Radar card not found' : 'No radar picture');
  radarImg.hidden = true;
  const radarBody = radarCard ? h('div', { class: 'wx-radar-pic wx-radar-card' }, radarMissing)
    : h('button', { class: 'wx-radar-pic', type: 'button', 'aria-label': 'Open the rain radar', onclick: () => app.openHistory(radarId, 'info') }, radarImg, radarMissing);
  const radar = settings.radar ? h('div', { class: 'wx-radar' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Rain radar'), radarWhen), radarBody) : null;
  let hosted = null;
  async function hostRadarCard() {
    if (hosted) return;
    hosted = 'loading';
    const config = { ...radarCard };
    if (!config.height && !config.square_map) config.height = '100%';
    try {
      const helpers = await window.loadCardHelpers?.();
      const el = helpers ? helpers.createCardElement(config) : document.createElement(config.type.replace(/^custom:/, ''));
      if (!helpers) await customElements.whenDefined(el.localName).then(() => el.setConfig(config));
      el.hass = app.hass;
      hosted = el;
      radarBody.replaceChildren(el);
    } catch (err) {
      console.warn('Tablet Dashboard:', err);
      hosted = null;
      radarMissing.hidden = false;
    }
  }
  const foldText = h('span', {}, 'Radar');
  const fold = radar ? h('button', { class: 'wx-fold', type: 'button', onclick: () => { radarChoice = !radarOpen(); draw(); } }, icon(CHEVRON, 22), foldText) : null;
  const weekCard = h('section', { class: 'card wx-card wx-week', 'aria-label': 'Next 7 days' },
    h('div', { class: 'wx-weekmain' },
      h('div', { class: 'card-head' }, h('h2', {}, 'Next 7 days'), h('span', { class: 'card-note' }, 'Tap a day for its hours')),
      desc, cols),
    fold, radar);

  // The radar picture, fetched again every few minutes while it shows. The old one stays until the new one has arrived.
  const loader = new Image();
  const radarPoll = poller(app, async () => {
    if (!radar || !radarOpen()) return true;
    if (radarCard) { await hostRadarCard(); return true; }
    const path = app.hass.states[radarId]?.attributes.entity_picture;
    let ok = false;
    if (path && !problem(app.hass, radarId)) {
      ok = await new Promise((done) => {
        const late = setTimeout(() => done(false), 20000);
        loader.onload = () => { clearTimeout(late); done(true); };
        loader.onerror = () => { clearTimeout(late); done(false); };
        loader.src = app.hass.hassUrl(`${path}${path.includes('?') ? '&' : '?'}time=${Date.now()}`);
      });
    }
    if (ok) { radarImg.src = loader.src; setText(radarWhen, formatTime(new Date())); }
    radarImg.hidden = !ok && !radarImg.getAttribute('src');
    radarMissing.hidden = !radarImg.hidden;
    return ok;
  }, (settings.radar_minutes ?? 5) * 60000, 60000);

  let wet = false;
  function radarOpen() { return Boolean(radar) && (radarChoice ?? wet); }

  // ---- Drawing

  let drawnNow = '';
  function updateNow() {
    const { hass } = app;
    const state = hass.states[nowId];
    const a = state?.attributes || {};
    const now = Date.now();
    const sun = sunTimes(hass, sunId, now);
    const night = hass.states[sunId] ? hass.states[sunId].state === 'below_horizon' : sun.set > sun.rise;
    const temp = a.temperature;
    const bearing = wxBearing(a.wind_bearing);
    const speed = a.wind_speed_unit || 'km/h';
    const rain = settings.rain_today ? numberOf(hass, settings.rain_today) : null;
    const list = [];
    if (a.wind_speed != null) list.push([`Wind, ${speed}`, `${Math.round(a.wind_speed)}${bearing ? ` ${bearing.word}` : ''}`, nowId, bearing?.deg]);
    if (a.wind_gust_speed != null) list.push([`Gusts, ${speed}`, `${Math.round(a.wind_gust_speed)}`, nowId]);
    if (a.humidity != null) list.push(['Humidity', `${Math.round(a.humidity)}%`, nowId]);
    if (settings.rain_today) list.push([settings.rain_today_name || 'Rain today', rain == null ? '–' : `${round1(rain)} ${hass.states[settings.rain_today]?.attributes.unit_of_measurement || 'mm'}`, settings.rain_today]);
    else if (a.uv_index != null) list.push(['UV index', `${Math.round(a.uv_index)}`, nowId]);
    else if (a.dew_point != null) list.push(['Dew point', `${Math.round(a.dew_point)}°`, nowId]);
    list.push(['Sunrise', formatTime(new Date(sun.rise)), sunId], ['Sunset', formatTime(new Date(sun.set)), sunId]);
    const looks = (settings.chips || []).map((c) => [c.entity, chipLook(hass, c)]).filter(([, look]) => look);
    const where = settings.place ?? String(a.friendly_name || '').replace(/\s*(hourly|forecast|weather)\s*$/i, '');
    const condition = conditionNow(app, nowId);
    const drawn = JSON.stringify([state?.state, condition, temp, a.apparent_temperature, night, list, looks, where, problem(hass, nowId)]);
    if (drawn === drawnNow) return;
    drawnNow = drawn;
    nowIcon.replaceChildren(wxIcon(condition, 56, night));
    setText(nowDeg, temp == null ? '–' : `${Math.round(temp)}°`);
    setText(nowWords, problem(hass, nowId) || wxWords(condition, night));
    setText(feels, a.apparent_temperature == null ? '' : `Feels like ${Math.round(a.apparent_temperature)}°`);
    setText(place, where);
    facts.replaceChildren(...list.slice(0, 6).map(([name, value, id, deg]) => historyTap(app, id, { class: 'wx-fact' },
      h('small', {}, name), h('b', {}, value, deg == null ? null : windArrow(deg)))));
    chips.replaceChildren(...looks.map(([id, look]) => historyTap(app, id, { class: `wx-chip${look.colour ? ' coloured' : ''}${look.light ? ' light' : ''}`, style: look.colour ? `background:${look.colour}` : null }, look.text)));
    chips.hidden = !looks.length;
  }

  function drawHours(days) {
    const now = Date.now();
    const today = picked === 0;
    const from = today ? hourStart(now) : midnight(now, picked);
    const to = from + DAY;
    const day = days.find((d) => d.away === picked);
    setText(hoursTitle, today ? 'Next 24 hours' : `${DAYS[new Date(from).getDay()]} ${new Date(from).getDate()}, by the hour`);
    const points = hourly.map((f) => ({ at: Date.parse(f.datetime), t: f.temperature ?? null, r: f.precipitation_probability ?? null, c: f.condition, night: f.is_daytime === false }))
      .filter((p) => Number.isFinite(p.at) && p.at >= from - 3 * HOUR && p.at <= to + 3 * HOUR).sort((a, b) => a.at - b.at);
    const inside = points.filter((p) => p.at >= from && p.at <= to && p.t != null);
    if (inside.length < 2) {
      chart.replaceChildren();
      setText(hoursNote, hourlyFailed ? 'No hourly forecast from Home Assistant' : !hourly.length ? 'Waiting for the hourly forecast' : `The hourly forecast doesn't reach ${day ? DAYS[new Date(day.start).getDay()] : 'that day'} yet`);
      hoursNote.hidden = false;
      return;
    }
    hoursNote.hidden = true;
    const [W, top, bottom, left, right] = [734, 44, 148, 6, 728];
    const temps = points.filter((p) => p.t != null).map((p) => p.t);
    let lo = Math.floor(Math.min(...temps) - 1);
    let hi = Math.ceil(Math.max(...temps) + 1);
    if (hi - lo < 8) { const mid = (hi + lo) / 2; lo = Math.floor(mid - 4); hi = Math.ceil(mid + 4); }
    const x = (t) => left + (right - left) * (t - from) / (to - from);
    const y = (v) => bottom - (bottom - top) * (v - lo) / (hi - lo);
    const parts = [];
    // Rain chance as bars up from the bottom, out of 100%.
    points.forEach((p, i) => {
      if (!(p.r > 0)) return;
      const next = points[i + 1]?.at ?? p.at + HOUR;
      const a = Math.max(left, x(p.at));
      const b = Math.min(right, x(Math.min(next, p.at + 3 * HOUR)));
      if (b - a < 2) return;
      const tall = (bottom - top) * Math.min(100, p.r) / 100;
      parts.push(svg('rect', { class: 'wx-rainbar', x: (a + 1).toFixed(1), y: (bottom - tall).toFixed(1), width: (b - a - 2).toFixed(1), height: tall.toFixed(1), rx: 3 }));
    });
    parts.push(svg('line', { class: 'wx-base', x1: left, x2: right, y1: bottom, y2: bottom }));
    // Temperature, orange where it reaches the hot day mark.
    const heat = y(hot);
    parts.push(svg('defs', {}, svg('linearGradient', { id: 'wx-heat', x1: 0, x2: 0, y1: heat.toFixed(1), y2: (heat + 1).toFixed(1), gradientUnits: 'userSpaceOnUse' },
      svg('stop', { offset: 0, 'stop-color': 'var(--wx-hot)' }), svg('stop', { offset: 1, 'stop-color': 'var(--wx-mild)' }))));
    parts.push(svg('path', { class: 'wx-line', d: smoothPath(points.map((p) => (p.t == null ? null : [x(p.at), y(p.t)]))) }));
    // Every 3 hours: a picture, the temperature, the time and any real chance of rain.
    for (let k = 0; k <= 8; k++) {
      const at = from + k * 3 * HOUR;
      const t = between(points, at, 't');
      if (t == null) continue;
      const near = points.reduce((best, p) => (!best || Math.abs(p.at - at) < Math.abs(best.at - at) ? p : best), null);
      const px = x(at);
      const pic = svg('svg', { x: (px - 13 - (k === 0 ? -13 : k === 8 ? 13 : 0)).toFixed(1), y: 0, width: 26, height: 26, viewBox: '0 0 24 24' });
      pic.innerHTML = WX_ART[wxArt(near.c, near.night)];
      parts.push(pic);
      parts.push(svg('circle', { class: `wx-dot${t >= hot ? ' hot' : ''}`, cx: px.toFixed(1), cy: y(t).toFixed(1), r: 4.5 }));
      const anchor = k === 0 ? 'start' : k === 8 ? 'end' : 'middle';
      parts.push(svg('text', { class: 'wx-temp', x: px.toFixed(1), y: (y(t) - 10).toFixed(1), 'text-anchor': anchor }, `${Math.round(t)}°`));
      parts.push(svg('text', { class: 'wx-time', x: px.toFixed(1), y: bottom + 21, 'text-anchor': anchor }, k === 0 && today ? 'Now' : wxHourName(at)));
      if (k < 8) {
        const chance = Math.max(0, ...points.filter((p) => p.at >= at && p.at < at + 3 * HOUR && p.r != null).map((p) => p.r));
        if (chance >= 10) parts.push(svg('text', { class: 'wx-chance', x: x(at + 1.5 * HOUR).toFixed(1), y: bottom + 42, 'text-anchor': 'middle' }, `${Math.round(chance)}%`));
      }
    }
    chart.replaceChildren(...parts);
  }

  function drawDays(days) {
    if (!days.length) {
      cols.replaceChildren(h('div', { class: 'wx-note' }, daily.length ? 'No forecast days' : 'Waiting for the forecast'));
      setText(desc, '');
      return;
    }
    const highs = days.map((d) => d.f.temperature ?? d.f.templow);
    const lows = days.map((d) => d.f.templow ?? d.f.temperature);
    let low = Math.floor((Math.min(...lows) - 2) / 5) * 5;
    let high = Math.ceil((Math.max(...highs) + 2) / 5) * 5;
    if (high - low < 20) high = low + 20;
    const pos = (t) => (high - t) / (high - low) * 100;
    const marks = [];
    for (let t = Math.ceil(low / 10) * 10; t <= high; t += 10) marks.push(t);
    const axis = h('div', { class: 'wx-axis' }, marks.map((t) => h('span', { style: `top:calc(${pos(t) / 100} * (100% - var(--wx-off)) + var(--wx-top))` }, `${t}°`)));
    cols.replaceChildren(axis, ...days.map((d) => {
      const { f } = d;
      const date = new Date(d.start);
      const hi = f.temperature ?? f.templow;
      const lo = f.templow ?? hi;
      const top = pos(hi);
      const tall = Math.max(2, pos(lo) - top);
      const colour = hi >= hot ? 'var(--wx-hot)' : lo < 15 && hi < 26 ? 'var(--wx-cool)' : 'var(--wx-mild)';
      const foot = lo < 18 ? 'var(--wx-cool)' : 'var(--wx-mild)';
      const chance = f.precipitation_probability;
      const mm = f.precipitation ? `${round1(f.precipitation)} mm` : '';
      return h('button', { class: 'wx-col', type: 'button', 'data-away': d.away, 'aria-pressed': String(d.away === picked),
        'aria-label': `${d.away ? LONG_DAYS[date.getDay()] : 'Today'}, ${f.templow == null ? '' : `${Math.round(lo)} to `}${Math.round(hi)} degrees${chance == null ? '' : `, ${Math.round(chance)}% chance of rain`}` },
        h('span', { class: 'wx-dname' }, d.away ? DAYS[date.getDay()] : 'Today', h('small', {}, d.away ? `${date.getDate()}` : `${DAYS[date.getDay()]} ${date.getDate()}`)),
        wxIcon(f.condition, 38),
        h('span', { class: 'wx-temps' },
          h('span', { class: 'wx-hi', style: `top:calc(${top}% - 24px)` }, `${Math.round(hi)}°`),
          h('span', { class: 'wx-span', style: `top:${top}%;height:${tall}%;background:linear-gradient(${colour},${foot})` }),
          h('span', { class: 'wx-lo', style: `top:calc(${top + tall}% + 6px)` }, f.templow == null ? '' : `${Math.round(lo)}°`)),
        h('span', { class: 'wx-wet' },
          h('span', { class: 'wx-tub' }, h('i', { style: `height:${Math.max(0, Math.min(100, chance ?? 0))}%` })),
          h('b', { class: chance >= wetChance ? 'wet' : '' }, chance == null ? '–' : `${Math.round(chance)}%`),
          h('small', {}, mm || ' ')));
    }));
    const day = days.find((d) => d.away === picked) || days[0];
    const date = new Date(day.start);
    desc.replaceChildren(h('b', {}, day.away ? `${LONG_DAYS[date.getDay()]} ${date.getDate()}: ` : 'Today: '), dayDescription(day.f));
  }

  let drawnDays = '';
  let wasOpen = false;
  function draw() {
    const now = Date.now();
    const days = forecastDays(daily, now);
    if (!days.some((d) => d.away === picked)) picked = 0;
    // The radar opens by itself only on a day with some chance of rain today; otherwise it waits behind Radar.
    const today = days.find((d) => d.away === 0)?.f;
    wet = Boolean(today) && ((today.precipitation_probability ?? 0) > 0 || (today.precipitation ?? 0) > 0);
    const open = radarOpen();
    weekCard.classList.toggle('radar-open', open);
    if (open && !wasOpen) radarPoll.now();
    wasOpen = open;
    if (fold) {
      setAttr(fold, 'aria-expanded', String(open));
      setAttr(fold, 'aria-label', open ? 'Fold away the rain radar' : 'Show the rain radar');
      setText(foldText, open ? 'Hide' : 'Radar');
    }
    const key = JSON.stringify([midnight(now), hourStart(now), picked, forecastStamp, hourlyFailed]);
    if (key === drawnDays) return;
    drawnDays = key;
    drawDays(days);
    drawHours(days);
  }

  return {
    el: h('section', { class: 'page weather', 'aria-label': page.name }, nowCard, hoursCard, weekCard),
    update() { updateNow(); draw(); if (hosted && hosted !== 'loading') hosted.hass = app.hass; },
    show() { dailyPoll.start(); hourlyPoll.start(); radarPoll.start(); },
    hide() { dailyPoll.stop(); hourlyPoll.stop(); radarPoll.stop(); },
    idle() { picked = 0; radarChoice = null; draw(); },
  };
}
