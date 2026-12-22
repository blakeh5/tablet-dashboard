// The moving weather on the house picture. One canvas sits behind the house (stars, sun or moon, rainbow, cloud,
// lightning, distant rain) and one in front (rain, splashes, fog, leaves). Both stop when their page is closed.

// What each weather condition means when nothing better is known: cloud 0 to 1, rain in mm an hour, fog 0 to 1.
const CONDITIONS = {
  sunny: { cloud: 0.04 }, 'clear-night': { cloud: 0.04 }, windy: { cloud: 0.2, wind: 45 }, 'windy-variant': { cloud: 0.65, wind: 45 },
  partlycloudy: { cloud: 0.45 }, cloudy: { cloud: 0.9 }, fog: { cloud: 0.6, fog: 0.9 },
  rainy: { cloud: 0.92, rain: 3 }, pouring: { cloud: 1, rain: 15 }, hail: { cloud: 1, rain: 15 }, snowy: { cloud: 0.95, rain: 2 }, 'snowy-rainy': { cloud: 0.95, rain: 3 },
  lightning: { cloud: 0.95, storm: true }, 'lightning-rainy': { cloud: 1, rain: 9, storm: true },
};

// Rain now in mm an hour from a gauge or rain sensor. A gauge in plain mm (Netatmo's) counts the last 5 minutes.
// 'on' gives null: it is raining, but not known how hard. Nothing readable counts as dry.
function rainRate(state, unit = '') {
  if (state === 'on') return null;
  const n = Number(state);
  if (state == null || state === '' || !(n > 0)) return 0;
  return n * (/^in/.test(unit) ? 25.4 : 1) * (/\//.test(unit) ? 1 : 12);
}

// 0 for dry to 1 for a downpour (40 mm an hour). Light rain (up to 2.5 mm an hour) stays under 0.2, moderate
// (5) is about 0.3 and heavy (10 and up) starts at about 0.45.
function rainStrength(rate) { return rate > 0 ? Math.min(1, (rate / 40) ** 0.6) : 0; }

// The first reading of one kind (cloud, wind, gust, wind_direction) among the weather station's sources, then the Home weather entity.
function skyReading(app, settings, key) {
  const attr = { cloud: 'cloud_coverage', wind: 'wind_speed', gust: 'wind_gust_speed', wind_direction: 'wind_bearing' }[key];
  const { states } = app.hass;
  const sources = asList(app.config.pages.weather?.station?.sources);
  const good = (v) => v != null && !['', 'unknown', 'unavailable'].includes(v);
  for (const s of sources) if (s[key] && good(states[s[key]]?.state)) return states[s[key]].state;
  for (const id of [settings.weather, ...sources.map((s) => s.weather)]) if (good(states[id]?.attributes[attr])) return states[id].attributes[attr];
  return null;
}

// This hour's forecast condition, for weather entities whose own state is the whole day's. The forecast is fetched
// once for the whole dashboard and again every half-hour; until it is there this gives nothing.
function hourCondition(app, id) {
  const now = Date.now();
  const kept = app.skyHours?.id === id ? app.skyHours : (app.skyHours = { id, list: [], next: 0 });
  if (now >= kept.next && app.connected) {
    kept.next = now + 60000; // sooner again if it fails
    app.hass.callService('weather', 'get_forecasts', { type: 'hourly' }, { entity_id: id }, false, true).then((result) => {
      kept.list = asList(result.response[id]?.forecast).map((f) => ({ at: Date.parse(f.datetime), condition: f.condition }));
      if (kept.list.length) kept.next = Date.now() + 30 * 60000;
      if (app.running) app.update();
    }).catch((err) => console.warn('Tablet Dashboard:', err));
  }
  return kept.list.findLast((f) => f.at <= now && f.at > now - 2 * HOUR && CONDITIONS[f.condition])?.condition;
}

// The condition to name and draw as "now", so the words agree with the house picture: the rain gauge decides
// whether it is raining, and measured cloud cover how cloudy it is. `id` is the weather entity shown.
function conditionNow(app, id) {
  const home = app.config.pages.home || {};
  const state = app.hass.states[id]?.state;
  if (id !== home.weather || !CONDITIONS[state]) return state;
  const w = skyWeather(app, home);
  if (w.storm) return 'lightning-rainy';
  if (w.rain) return w.rain >= 10 ? 'pouring' : CONDITIONS[w.condition]?.rain && !/^(lightning|pouring)/.test(w.condition) ? w.condition : 'rainy';
  if (w.fog > 0.5) return 'fog';
  const plain = ['sunny', 'clear-night', 'partlycloudy', 'cloudy'].includes(w.condition);
  if (!CONDITIONS[w.condition]?.rain && !(plain && w.measured)) return w.condition;
  return w.cloud < 0.2 ? 'sunny' : w.cloud < 0.7 ? 'partlycloudy' : 'cloudy';
}

// The weather to draw. `moment` is another time being replayed.
function skyWeather(app, settings, moment) {
  const { states } = app.hass;
  const entity = states[settings.weather];
  const past = moment != null && moment.condition != null;
  let condition = past ? moment.condition : entity?.state;
  // Some weather entities (the BOM's) give the whole day's forecast as the weather now, so ask something closer to now.
  if (!past && entity?.attributes.condition_source === 'daily') {
    const other = asList(app.config.pages.weather?.station?.sources).map((s) => states[s.weather]?.state).find((c) => CONDITIONS[c]);
    condition = hourCondition(app, settings.weather) || other || condition;
  }
  const usual = CONDITIONS[condition] || CONDITIONS.sunny;
  const gauge = settings.rain && states[settings.rain];
  const rate = past ? moment.rain : settings.rain ? rainRate(gauge?.state, gauge?.attributes.unit_of_measurement) : undefined;
  const rain = rate === undefined ? usual.rain || 0 : rate === null ? usual.rain || 3 : rate;
  const now = (key) => { const v = past ? null : skyReading(app, settings, key); return v == null || !Number.isFinite(Number(v)) ? null : Number(v); };
  const measured = now('cloud');
  let cloud = measured != null ? measured / 100 : rain || !usual.rain ? usual.cloud : 0.6;
  // It can rain from a broken sky, but not from a clear one.
  if (rain) cloud = Math.max(cloud, 0.6 + 0.4 * rainStrength(rain));
  const storm = Boolean(usual.storm) && (rain > 0 || !usual.rain);
  if (storm) cloud = 1;
  const km = past ? null : Number(entity?.attributes.visibility ?? NaN);
  const thin = km != null && km >= 0 ? (1 - ease(0.5, 5, km)) * (rain ? 0.5 : 1) : 0;
  const bearing = past ? null : wxBearing(skyReading(app, settings, 'wind_direction'))?.deg;
  const wind = now('wind') ?? usual.wind ?? 10;
  return {
    condition, cloud, measured: measured != null, rain, storm, fog: Math.max(usual.fog || 0, thin), wind, gust: Math.max(now('gust') ?? 0, wind),
    // West is on the left, so a westerly blows to the right.
    blow: bearing == null ? 1 : -Math.sin(bearing * Math.PI / 180) || 0.01,
    hot: past ? false : Number(entity?.attributes.temperature) >= 35,
  };
}

// How far through its month the moon is: 0 new, 0.5 full.
function moonAge(time) { return ((((time - 947182440000) / 864e5 / 29.530588853) % 1) + 1) % 1; }

// The same "random" numbers every time, so the sky doesn't rearrange itself.
function seeded(seed) {
  let a = seed;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const skyInk = (hex, alpha) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',')},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
function skyCanvas(width, height) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(width)); c.height = Math.max(1, Math.round(height)); return c; }

// A cloud: overlapping puffs, lit from above, with a soft flat base.
const PUFF = { width: 520, height: 220 };
// `flat` (0 to 1) takes the shine off the puffs, for a grey sky.
function paintCloud(seed, lit, shade, flat) {
  const c = skyCanvas(PUFF.width, PUFF.height);
  const g = c.getContext('2d');
  const rnd = seeded(seed);
  const puffs = Array.from({ length: 26 }, () => {
    const across = rnd();
    const bell = Math.sin(across * Math.PI) ** 0.8;
    const r = 20 + bell * (22 + rnd() * 26);
    return { x: 70 + across * 380, y: 164 - r * 0.6 - rnd() * bell * 62, r };
  }).sort((a, b) => a.y - b.y);
  const blob = (x, y, r, stops) => {
    const fill = g.createRadialGradient(x, y, 0, x, y, r);
    for (const [at, colour] of stops) fill.addColorStop(at, colour);
    g.fillStyle = fill;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  };
  for (const p of puffs) {
    blob(p.x, p.y, p.r, [[0, shade], [0.72 - 0.3 * flat, shade], [1, skyInk(shade, 0)]]);
    g.globalCompositeOperation = 'source-atop';
    blob(p.x - p.r * 0.1, p.y - p.r * 0.45, p.r * 1.15, [[0, skyInk(lit, 0.62 - 0.4 * flat)], [0.5, skyInk(lit, 0.34 - 0.2 * flat)], [1, skyInk(lit, 0)]]);
    g.globalCompositeOperation = 'source-over';
  }
  // The whole cloud is lighter on top and darker underneath, which ties the puffs together.
  g.globalCompositeOperation = 'source-atop';
  const body = g.createLinearGradient(0, 40, 0, 172);
  body.addColorStop(0, skyInk(lit, 0.75)); body.addColorStop(0.5, skyInk(lit, 0.3)); body.addColorStop(1, skyInk(shade, 0.65));
  g.fillStyle = body; g.fillRect(0, 0, PUFF.width, PUFF.height);
  g.globalCompositeOperation = 'destination-out';
  const base = g.createLinearGradient(0, 138, 0, 178);
  base.addColorStop(0, 'rgba(0,0,0,0)'); base.addColorStop(1, '#000');
  g.fillStyle = base; g.fillRect(0, 130, PUFF.width, 90);
  return c;
}

// A long soft bank of fog.
function paintFog(colour) {
  const c = skyCanvas(640, 160);
  const g = c.getContext('2d');
  const rnd = seeded(5);
  for (let i = 0; i < 26; i++) {
    const r = 40 + rnd() * 40;
    g.setTransform(2.3, 0, 0, 0.8, 100 + rnd() * 440, 80 + (rnd() - 0.5) * 50);
    const fill = g.createRadialGradient(0, 0, 0, 0, 0, r);
    fill.addColorStop(0, skyInk(colour, 0.24)); fill.addColorStop(1, skyInk(colour, 0));
    g.fillStyle = fill; g.fillRect(-r, -r, 2 * r, 2 * r);
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  // Fade the ends, so a bank never shows an edge.
  g.globalCompositeOperation = 'destination-in';
  const ends = g.createLinearGradient(0, 0, 640, 0);
  for (const [at, a] of [[0, 0], [0.25, 1], [0.75, 1], [1, 0]]) ends.addColorStop(at, `rgba(0,0,0,${a})`);
  g.fillStyle = ends; g.fillRect(0, 0, 640, 160);
  return c;
}

// One falling drop: a thin streak, faint at the top.
function paintDrop(colour) {
  const c = skyCanvas(4, 64);
  const g = c.getContext('2d');
  const fill = g.createLinearGradient(0, 0, 0, 64);
  fill.addColorStop(0, skyInk(colour, 0)); fill.addColorStop(0.75, skyInk(colour, 0.75)); fill.addColorStop(1, colour);
  g.fillStyle = fill;
  g.beginPath(); g.moveTo(2, 0); g.lineTo(3.4, 61); g.arc(2, 61.5, 1.4, 0, Math.PI); g.closePath(); g.fill();
  return c;
}

// On the house picture: the driveway, and the roof edges that rain bounces off.
const DRIVEWAY = [[800, 790], [1350, 798], [1386, 806], [1462, 941], [355, 941], [602, 851]];
const ROOFS = [[[195, 167], [682, 100]], [[765, 183], [1277, 150]], [[738, 508], [1085, 432]], [[1205, 431], [1580, 490]]];

const FIELD = (() => { const rnd = seeded(21); return Array.from({ length: 18 }, (_, i) => ({ at: (i * 0.618 + 0.1) % 1, y: rnd(), depth: [0.55, 0.8, 1][i % 3], size: 0.8 + rnd() * 0.5, from: (i + 0.5) / 18, kind: i % 4 })); })();
const STARFIELD = (() => { const rnd = seeded(8); return Array.from({ length: 90 }, () => ({ x: rnd(), y: rnd() ** 1.3, r: 0.4 + rnd() ** 3 * 1.1, beat: 0.5 + rnd() * 1.5, off: rnd() * 6 })); })();

function createSky(app, house) {
  const back = h('canvas', { class: 'fill sky-back', 'aria-hidden': 'true' });
  const front = h('canvas', { class: 'fill sky-front', 'aria-hidden': 'true' });
  const b = back.getContext('2d');
  const f = front.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  let W = 0, H = 0, scale = 1, box = null;
  let look = null, want = null, live = null;
  let open = false, frame = 0, last = 0, checked = 0;
  let art = {}, artKey = '';
  let drift = 0;
  let drops = [], splashes = [], leaves = [];
  let bolt = null, nextBolt = 0;
  let pace = 1, slow = 0; // fewer drops if the screen can't keep up

  function measure() {
    const w = back.clientWidth, t = back.clientHeight;
    if (!w || !t) return false;
    const s = Math.min(1.5, window.devicePixelRatio || 1);
    box = { x: house.offsetLeft, y: house.offsetTop, k: house.offsetWidth / PICTURE.width };
    if (w === W && t === H && s === scale) return true;
    W = w; H = t; scale = s; drops = []; splashes = []; leaves = [];
    for (const c of [back, front]) { c.width = Math.round(W * s); c.height = Math.round(H * s); }
    return true;
  }
  const spot = ([x, y]) => [box.x + x * box.k, box.y + y * box.k];

  // Clouds, fog and drops are painted once for the light they are in, then only moved.
  function paint() {
    const q = (v, step) => Math.round(v / step) * step;
    const n = q(look.n, 0.1), dull = q(look.dull, 0.1), glow = q(look.glow, 0.125);
    const key = [n, dull, glow, look.storm].join();
    if (key === artKey) return;
    artKey = key;
    const mix3 = (fair, grey, storm) => (look.storm ? storm : mixColour(fair, grey, Math.min(1, dull * 1.15)));
    const lit = mixColour(mixColour(mix3('#ffffff', '#c6ced7', '#98a2b0'), '#ffc79a', glow * 0.8), mix3('#566b8c', '#42526b', '#374158'), n);
    const shade = mixColour(mixColour(mix3('#c6d5e3', '#8b98a6', '#4d5868'), '#a8809a', glow * 0.7), mix3('#263753', '#202d43', '#161d2d'), n);
    art = {
      lit, shade, clouds: [3, 14, 27, 41].map((seed) => paintCloud(seed, lit, shade, Math.min(1, dull * 1.2))),
      fogColour: mixColour('#e6ebee', '#5d6c80', n),
      pale: paintDrop(mixColour('#f4f9fd', '#c4d6ea', n)), dark: paintDrop(mixColour('#6f8599', '#8fa6bf', n)),
    };
    art.fog = paintFog(art.fogColour);
  }

  function drawStars(now) {
    const a = look.n * (1 - ease(0.35, 0.9, live.cloud)) * (1 - live.fog);
    if (a < 0.02) return;
    b.fillStyle = '#fff';
    for (const s of STARFIELD) {
      b.globalAlpha = a * (0.55 + 0.45 * Math.sin(now / 1000 * s.beat + s.off));
      b.beginPath(); b.arc(s.x * W, s.y * H * 0.7, s.r, 0, 7); b.fill();
    }
    b.globalAlpha = 1;
  }

  function drawSun() {
    const x = look.sunX * W, y = look.sunY * H;
    const seen = (1 - ease(0.6, 0.86, live.cloud)) * (1 - live.fog * 0.7);
    if (look.isDay) {
      const R = Math.max(W, H) * (look.hot ? 0.5 : 0.3);
      const halo = b.createRadialGradient(x, y, 8, x, y, R);
      const veil = 0.18 + 0.82 * seen; // a grey sky is still a little brighter near the sun
      halo.addColorStop(0, skyInk(look.dull > 0.4 ? '#ffffff' : look.sunFill, 0.62 * veil)); halo.addColorStop(0.25, skyInk(look.sunFill, 0.2 * veil)); halo.addColorStop(1, skyInk(look.sunFill, 0));
      b.fillStyle = halo; b.fillRect(0, 0, W, H);
      b.globalAlpha = seen; b.fillStyle = mixColour(look.sunFill, '#ffffff', 0.35);
      b.beginPath(); b.arc(x, y, 21, 0, 7); b.fill(); b.globalAlpha = 1;
      return;
    }
    if (seen < 0.02) return;
    const age = moonAge(look.time);
    const part = (1 - Math.cos(age * 2 * Math.PI)) / 2;
    const r = 16;
    const halo = b.createRadialGradient(x, y, r * 0.8, x, y, 90);
    halo.addColorStop(0, skyInk('#cfdcf2', 0.3 * part * seen)); halo.addColorStop(1, skyInk('#cfdcf2', 0));
    b.fillStyle = halo; b.fillRect(x - 90, y - 90, 180, 180);
    b.globalAlpha = seen; b.fillStyle = 'rgba(160,178,208,.16)';
    b.beginPath(); b.arc(x, y, r, 0, 7); b.fill();
    // The lit half, then the curved edge between light and dark. South of the equator a waxing moon is lit on the left.
    const south = (app.hass.config?.latitude ?? -1) < 0;
    b.save(); b.translate(x, y); if ((age < 0.5) === south) b.scale(-1, 1);
    b.fillStyle = '#eef2fa'; b.beginPath(); b.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
    b.ellipse(0, 0, Math.abs(1 - 2 * part) * r, r, 0, Math.PI / 2, -Math.PI / 2, part < 0.5);
    b.fill(); b.restore(); b.globalAlpha = 1;
  }

  // Sun and a passing shower: a rainbow stands opposite the sun, only while the sun is low enough.
  function drawRainbow() {
    const a = look.isDay && look.high < 0.7 && live.rain > 0.05 && live.rain < 0.6 && !look.storm ? (1 - ease(0.72, 0.9, live.cloud)) * 0.3 : 0;
    if (a < 0.02) return;
    const x = W * (look.sunX > 0.5 ? 0.24 : 0.64), y = H * 1.05, r = H * 0.86;
    const bands = ['#ff5a52', '#ff9d42', '#ffe15a', '#6fd77a', '#4fb4f0', '#5a72e0', '#9a62d8'];
    const width = H * 0.075;
    const fill = b.createRadialGradient(x, y, r - width, x, y, r);
    fill.addColorStop(0, skyInk(bands[6], 0));
    bands.toReversed().forEach((c, i) => fill.addColorStop((i + 1) / 8, skyInk(c, a)));
    fill.addColorStop(1, skyInk(bands[0], 0));
    b.fillStyle = fill; b.fillRect(0, 0, W, H);
  }

  function drawClouds() {
    if (live.cloud < 0.03) return;
    // A full sky has a grey deck behind the clouds.
    const deck = ease(0.62, 1, live.cloud);
    if (deck > 0) {
      const fill = b.createLinearGradient(0, 0, 0, H * 0.75);
      fill.addColorStop(0, skyInk(art.shade, 0.85 * deck)); fill.addColorStop(0.55, skyInk(mixColour(art.shade, art.lit, 0.4), 0.45 * deck)); fill.addColorStop(1, skyInk(art.lit, 0));
      b.fillStyle = fill; b.fillRect(0, 0, W, H);
    }
    const unit = Math.max(H, 260) / 273;
    for (const c of FIELD) {
      const a = ease(c.from - 0.05, c.from + 0.05, live.cloud);
      if (a < 0.01) continue;
      const size = c.size * c.depth * unit * (0.62 + 0.4 * deck);
      const w = PUFF.width * size, t = PUFF.height * size;
      const run = W + w;
      const x = (((c.at * run + drift * c.depth) % run) + run) % run - w;
      // Far clouds sit lower and smaller.
      const y = (1 - c.depth) * H * 0.42 + c.y * H * 0.16 - t * 0.42;
      b.globalAlpha = a * (0.72 + 0.28 * c.depth);
      b.drawImage(art.clouds[c.kind], x, y, w, t);
    }
    b.globalAlpha = 1;
  }

  // Lightning: a branching bolt and two soft flickers, a few times a minute. Never a hard strobe.
  function strike(now) {
    const rnd = Math.random;
    const run = (x, y, end, wide, out) => {
      const pts = [[x, y]];
      while (y < end) {
        y += 8 + rnd() * 14; x += (rnd() - 0.5) * 26; pts.push([x, y]);
        if (wide > 1 && rnd() < 0.2) run(x, y, Math.min(end, y + 30 + rnd() * 50), wide * 0.45, out);
      }
      out.push({ pts, wide });
      return out;
    };
    bolt = { at: now, near: rnd() < 0.6, lines: run(W * (0.08 + rnd() * 0.8), H * 0.12, H * 0.8, 2.4, []) };
    nextBolt = now + 7000 + rnd() * 16000;
  }
  function flashNow(now) {
    if (!bolt) return 0;
    const t = now - bolt.at;
    if (t > 1100) { bolt = null; return 0; }
    const pulse = (from, up, down) => (t < from ? 0 : t < from + up ? (t - from) / up : Math.max(0, 1 - (t - from - up) / down));
    return Math.max(pulse(0, 60, 260), 0.7 * pulse(420, 70, 560)) * (bolt.near ? 1 : 0.6);
  }
  function drawBolt(flash) {
    const wash = b.createLinearGradient(0, 0, 0, H);
    wash.addColorStop(0, skyInk('#cfdcff', 0.5 * flash)); wash.addColorStop(1, skyInk('#aebfff', 0.14 * flash));
    b.fillStyle = wash; b.fillRect(0, 0, W, H);
    if (!bolt.near) return;
    b.lineCap = b.lineJoin = 'round';
    for (const [extra, colour, alpha] of [[7, '#8fa8ff', 0.22], [0, '#ffffff', 0.95]]) {
      b.strokeStyle = skyInk(colour, alpha * flash);
      for (const { pts, wide } of bolt.lines) { b.lineWidth = wide + extra * wide / 2.4; b.beginPath(); pts.forEach(([x, y], i) => (i ? b.lineTo(x, y) : b.moveTo(x, y))); b.stroke(); }
    }
  }

  // Rain falls in three depths. Harder rain has more drops, and they are longer, faster and brighter.
  function moveRain(seconds) {
    const k = live.rain;
    const count = k < 0.02 ? 0 : Math.round(W * H / 1e5 * (9 + 330 * k ** 1.7) * pace);
    while (drops.length < count) drops.push({ x: Math.random(), y: Math.random(), z: Math.random(), dark: Math.random() < 0.4 });
    if (drops.length > count) drops.length = count;
    const fall = (430 + 520 * k) / H;
    for (const d of drops) {
      d.y += fall * (0.55 + 0.6 * d.z) * seconds;
      if (d.y > 1) { d.y %= 1; d.x = Math.random(); }
    }
  }
  function drawRain(g, near) {
    const k = live.rain;
    if (!drops.length) return;
    const lean = look.blow * Math.min(0.42, 0.05 + look.wind / 130);
    const tall = H + 60;
    const reach = Math.abs(lean) * tall;
    g.save();
    // Lean the whole sheet, so every drop falls along its own streak.
    g.transform(1, 0, lean, 1, lean > 0 ? -reach : 0, 0);
    for (const d of drops) {
      if (d.z > 0.45 !== near) continue;
      const size = 0.55 + 0.6 * d.z;
      const length = (8 + 28 * k) * size;
      const width = (1.3 + 0.9 * k) * size;
      g.globalAlpha = Math.min(1, (near ? 0.34 + 0.42 * k : 0.24 + 0.32 * k) * (0.6 + 0.5 * d.z));
      g.drawImage(d.dark && look.n < 0.6 ? art.dark : art.pale, d.x * (W + reach), d.y * tall - 50, width, length);
    }
    g.restore();
    g.globalAlpha = 1;
  }

  // Drops landing: rings on the driveway, small bounces on the grass and roof edges.
  function moveSplashes(seconds) {
    const k = live.rain;
    for (const s of splashes) s.age += seconds / s.life;
    splashes = splashes.filter((s) => s.age < 1);
    if (k < 0.02) return;
    let due = (3 + 190 * k ** 1.5) * seconds * W / 1100 * pace;
    while (due > 0) {
      if (due < 1 && Math.random() > due) break;
      due--;
      const pick = Math.random();
      let x, y, ring = false;
      if (pick < 0.5) {
        // Down the driveway: its left edge runs out as it comes nearer.
        const t = Math.random();
        const left = t < 0.4 ? 800 - 198 * (t / 0.4) : 602 - 247 * ((t - 0.4) / 0.6);
        [x, y] = spot([left + Math.random() * (1355 + 105 * t - left), 796 + 140 * t]); ring = true;
      } else if (pick < 0.75 || box.x < 10) {
        const [from, to] = ROOFS[Math.floor(Math.random() * ROOFS.length)];
        const t = Math.random();
        [x, y] = spot([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
      } else { x = Math.random() * box.x; y = H * (0.88 + Math.random() * 0.12); }
      splashes.push({ x, y, ring, age: 0, life: ring ? 0.55 : 0.3, size: (0.7 + Math.random() * 0.6) * (0.8 + 0.7 * k), side: Math.random() - 0.5 });
    }
  }
  function drawSplashes() {
    const colour = look.n > 0.5 ? '#bcd0e6' : '#ffffff';
    f.lineWidth = 0.9;
    for (const s of splashes) {
      if (s.ring) {
        f.strokeStyle = skyInk(colour, 0.5 * (1 - s.age));
        f.beginPath(); f.ellipse(s.x, s.y, 1 + 6.5 * s.size * s.age, 0.4 + 2 * s.size * s.age, 0, 0, 7); f.stroke();
      }
      if (s.age < 0.7) {
        f.fillStyle = skyInk(colour, 0.65 * (1 - s.age));
        const up = Math.sin(s.age / 0.7 * Math.PI) * 5 * s.size;
        f.fillRect(s.x + s.side * 9 * s.age, s.y - up, 1.2, 1.2);
        f.fillRect(s.x - s.side * 12 * s.age, s.y - up * 0.7, 1, 1);
      }
    }
  }

  function drawFog(g, now, rows, strength) {
    if (strength < 0.02) return;
    const wash = g.createLinearGradient(0, 0, 0, H);
    wash.addColorStop(0, skyInk(art.fogColour, 0.12 * strength)); wash.addColorStop(0.75, skyInk(art.fogColour, 0.42 * strength)); wash.addColorStop(1, skyInk(art.fogColour, 0.5 * strength));
    g.fillStyle = wash; g.fillRect(0, 0, W, H);
    for (const [i, y, size, speed] of rows) {
      const w = W * size, run = W + w;
      const x = (((now / 1000 * speed + i * run * 0.37) % run) + run) % run - w;
      g.globalAlpha = Math.min(1, strength * (0.8 + 0.2 * Math.sin(now / 5000 + i)));
      g.drawImage(art.fog, x, H * y, w, H * 0.5);
    }
    g.globalAlpha = 1;
  }

  // A strong wind carries a few leaves past.
  function moveLeaves(seconds, now) {
    const many = look.gust >= 35 ? Math.min(14, Math.round((look.gust - 25) / 3)) : 0;
    while (leaves.length < many) leaves.push({ x: Math.random(), y: 0.35 + Math.random() * 0.6, v: 0.7 + Math.random() * 0.6, spin: Math.random() * 6, tone: Math.random() });
    if (leaves.length > many) leaves.length = many;
    const dir = Math.sign(look.blow);
    for (const l of leaves) {
      l.x += dir * l.v * (90 + look.gust * 3) / W * seconds; l.spin += seconds * 5 * l.v;
      if (l.x > 1.04 || l.x < -0.04) { l.x = dir > 0 ? -0.03 : 1.03; l.y = 0.35 + Math.random() * 0.6; }
      const y = (l.y + Math.sin(now / 420 * l.v + l.spin * 0.3) * 0.035) * H;
      f.save(); f.translate(l.x * W, y); f.rotate(l.spin); f.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(l.spin * 1.3)));
      f.fillStyle = mixColour(l.tone < 0.5 ? '#8a9a3c' : '#a9793a', '#2c3626', look.n * 0.65);
      f.beginPath(); f.moveTo(-5, 0); f.quadraticCurveTo(0, -4, 5, 0); f.quadraticCurveTo(0, 4, -5, 0); f.fill(); f.restore();
    }
  }

  function draw(now, seconds) {
    // Changes in the weather come in over a few seconds.
    const near = seconds ? 1 - Math.exp(-seconds * 1.2) : 1;
    for (const key of ['cloud', 'rain', 'fog']) { live[key] += (want[key] - live[key]) * near; if (Math.abs(want[key] - live[key]) < 0.003) live[key] = want[key]; }
    paint();
    drift += seconds * (Math.sign(look.blow) || 1) * (2.5 + look.wind * 0.3);
    for (const g of [b, f]) { g.setTransform(scale, 0, 0, scale, 0, 0); g.clearRect(0, 0, W, H); }
    drawStars(now); drawSun(); drawRainbow(); drawClouds();
    if (look.storm && !still.matches) { if (!nextBolt) nextBolt = now + 2500; if (now >= nextBolt) strike(now); } else { nextBolt = 0; bolt = null; }
    const flash = flashNow(now);
    if (flash) drawBolt(flash);
    moveRain(seconds); drawRain(b, false);
    const mist = Math.max(live.fog, 0.45 * ease(0.62, 1, live.rain)); // a downpour blurs the distance
    drawFog(b, now, [[0, 0.32, 1.3, 7], [1, 0.42, 1.1, -5]], mist);
    if (flash) { f.fillStyle = skyInk('#cfdcff', 0.13 * flash); f.fillRect(0, 0, W, H); }
    drawFog(f, now, [[0, 0.5, 1.2, 9], [1, 0.62, 1.4, -6], [2, 0.4, 0.9, 12]], live.fog * 0.8 + (mist - live.fog) * 0.35);
    moveSplashes(seconds); drawSplashes(); drawRain(f, true);
    moveLeaves(seconds, now);
  }

  // Full speed for rain, a slower one for cloud and stars, and nothing at all for an empty blue sky.
  function gap() {
    if (still.matches) return 0;
    if (want.rain || live.rain || look.gust >= 35 || bolt) return 15;
    if (look.storm || want.fog || live.fog || want.cloud >= 0.03 || live.cloud >= 0.03) return 45;
    return look.n > 0.02 ? 100 : 0;
  }
  function tick(now) {
    frame = 0;
    if (!open || !look) return;
    const wait = gap();
    const since = now - last;
    if (!last || since >= wait - 1) {
      if (now - checked > 1000) { checked = now; if (!measure()) { frame = requestAnimationFrame(tick); return; } }
      if (wait === 15 && last && since < 500) { slow = slow * 0.98 + since * 0.02; if (slow > 34 && pace > 0.4) { pace *= 0.85; slow = 20; } }
      draw(now, last ? Math.min(0.1, since / 1000) : 0);
      last = now;
    }
    if (wait) frame = requestAnimationFrame(tick);
  }
  const wake = () => { if (open && look && !frame) frame = requestAnimationFrame(tick); };

  return {
    back, front,
    show() { open = true; last = 0; checked = 0; wake(); },
    hide() { open = false; cancelAnimationFrame(frame); frame = 0; },
    update(next) {
      look = next;
      want = { cloud: next.cloud, rain: rainStrength(next.rain), fog: next.fog };
      live ??= { ...want };
      setAttr(front, 'data-rain', want.rain.toFixed(2));
      setAttr(front, 'data-sky', [next.storm && 'storm', next.fog > 0.3 && 'fog', next.gust >= 35 && 'wind'].filter(Boolean).join(' '));
      wake();
    },
  };
}
