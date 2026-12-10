// The house scene: sky, sun or moon, cloud, rain, picture layers, front lights and energy lines.
// Positions are for a 1672 x 941 picture with a see-through sky.
const PICTURE = { width: 1672, height: 941 };
const HOUR = 36e5;
const DAY = 24 * HOUR;

// dull: how grey the sky is (0 to 1). rain: how strong the rain is.
const SKY = {
  clear: { dull: 0, cloud: 0, rain: 0 },
  part: { dull: 0.15, cloud: 0.75, rain: 0, sun: true },
  cloud: { dull: 0.55, cloud: 0.9, rain: 0 },
  rain: { dull: 0.85, cloud: 0.9, rain: 0.45 },
  heavy: { dull: 0.85, cloud: 0.9, rain: 0.75 },
  storm: { dull: 0.85, cloud: 0.9, rain: 0.75, storm: true },
  dryStorm: { dull: 0.85, cloud: 0.9, rain: 0, storm: true },
};
const WEATHER = {
  sunny: ['clear', 'sunny'], 'clear-night': ['clear', 'clear'], windy: ['clear', 'windy'], 'windy-variant': ['cloud', 'windy'],
  partlycloudy: ['part', 'part cloudy'], cloudy: ['cloud', 'cloudy'], fog: ['cloud', 'fog'],
  rainy: ['rain', 'rain'], pouring: ['heavy', 'heavy rain'], hail: ['heavy', 'hail'], snowy: ['rain', 'snow'], 'snowy-rainy': ['rain', 'sleet'],
  lightning: ['dryStorm', 'storms'], 'lightning-rainy': ['storm', 'storms'], exceptional: ['clear', ''],
};

function mixColour(a, b, k) {
  const parts = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const x = parts(a);
  const y = parts(b);
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
}

// 0 (black) to 1 (white), as used for text contrast.
function brightness(colour) {
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(colour.slice(i, i + 2), 16) / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// 0 below a, 1 above b, smooth in between.
function ease(a, b, v) {
  const k = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return k * k * (3 - 2 * k);
}

// Next sunrise and sunset, moved by whole days if Home Assistant hasn't updated for a while or `now` is another day.
function sunTimes(hass, id, now) {
  const { next_rising: rising, next_setting: setting } = hass.states[id]?.attributes || {};
  let rise = Date.parse(rising);
  let set = Date.parse(setting);
  if (!Number.isFinite(rise) || !Number.isFinite(set)) {
    const d = new Date(now);
    rise = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 6).getTime();
    set = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 19).getTime();
  }
  // A little over a day ahead is normal, as each day differs by a minute or two.
  const roll = (t) => (t <= now || t > now + DAY + 5 * 60000 ? t + (Math.floor((now - t) / DAY) + 1) * DAY : t);
  return { rise: roll(rise), set: roll(set) };
}

// What the scene looks like at one moment. `rise` and `set` are the next ones after `now`.
function sceneLook(now, { rise, set }, weather) {
  const sky = SKY[weather] || SKY.clear;
  const { dull } = sky;
  const day = set < rise;
  const lastRise = day ? rise - DAY : rise;
  const lastSet = day ? set : set - DAY;
  const morning = ease(-0.6, 0.5, (now - lastRise) / HOUR);
  const evening = 1 - ease(-0.5, 0.7, (now - lastSet) / HOUR);
  const n = 1 - (day ? Math.min(morning, evening) : Math.max(morning, evening));
  const glow = Math.max(0, 1 - Math.min(Math.abs(now - lastRise), Math.abs(now - lastSet)) / HOUR / 1.5) * (1 - dull);
  const wet = sky.rain > 0;
  const top = mixColour(mixColour(mixColour('#58b3f5', '#8496a8', dull), '#5a5f9c', glow * 0.8), sky.storm ? '#161a26' : '#0a1430', n * (1 - glow * 0.35));
  const low = mixColour(mixColour(mixColour('#d3edff', '#bcc7d0', dull), '#ffb070', glow), wet ? '#22364e' : '#1f3a66', n * (1 - glow * 0.45));
  const along = day ? (now - lastRise) / (lastSet - lastRise) : (now - lastSet) / (lastRise - lastSet);
  let filter = 'none';
  if (dull > 0.2) filter = `saturate(${(1 - dull * 0.45).toFixed(2)}) brightness(${(1 - dull * 0.25).toFixed(2)})`;
  else if (glow > 0.05) filter = `sepia(${(glow * 0.35).toFixed(2)}) saturate(${(1 + glow * 0.35).toFixed(2)})`;
  return {
    n, sky: `linear-gradient(${top},${low} 78%)`, filter,
    day: n > 0.98 ? 0 : 1, night: wet ? 0 : n, wet: wet ? n : 0, rain: sky.rain,
    cloud: sky.cloud, cloudFill: mixColour(wet ? '#8c9aa8' : '#f2f5f8', '#26374d', n), stars: dull ? 0 : n,
    sunX: `${(6 + along * 88).toFixed(1)}%`, sunY: `${(52 - Math.sin(along * Math.PI) * 43).toFixed(1)}%`,
    sunFill: day ? mixColour('#ffd75e', '#ff9a4d', glow) : '#e9eef7', sun: !dull || sky.sun ? 1 : 0,
    ink: brightness(top) < 0.2 ? '#ffffff' : '#162231',
  };
}

// The lines run over the garage roof, clear of the front LED strip and pillar lights.
const LINES = [
  { id: 'solar', name: 'Solar', colour: '#ffc65c', path: 'M1140 225V486', x: 60.4, y: 13 },
  { id: 'house', name: 'House', colour: '#7cc0ff', path: 'M1140 486H940V405', x: 56.2, y: 43 },
  { id: 'battery', name: 'Battery', colour: '#62d6a5', path: 'M1140 486H1535V744H1468', x: 71.5, y: 82.5 },
  // Out to the Stobie pole, then down it to the street.
  { id: 'grid', name: 'Grid', colour: '#d3b3ff', path: 'M1140 460H1606V902', x: 88, y: 42 },
];

// Moving dots: one every 28 units of line, travelling 40 units a second for each kW.
const DOT_GAP = 28;
const UNITS_PER_KW = 40;
function flowSeconds(kw) {
  const speed = Math.max(8, Math.min(480, Math.abs(kw) * UNITS_PER_KW));
  return DOT_GAP / speed;
}

// The battery stands on the ground under the inverter. Its window fills with the charge.
const BATTERY = { x: 1386, y: 714, width: 76, height: 92, window: [1398, 728, 52, 66] };
function batteryColour(level) {
  if (level == null) return '#8a96a3';
  if (level < 20) return '#ff7a6b';
  if (level < 50) return '#ffc65c';
  return '#62d6a5';
}

// Street along the bottom, and the pole the grid line runs to.
function createProps(onBattery) {
  const road = svg('rect', { x: 0, y: 906, width: PICTURE.width, height: 35 });
  const kerb = svg('rect', { x: 0, y: 900, width: PICTURE.width, height: 7 });
  const pole = svg('path', { d: 'M1626 902V428h14V902Z' });
  const arm = svg('path', { d: 'M1594 440h74v9h-74Z' });
  const caps = svg('g', {}, [1600, 1662].map((x) => svg('rect', { x: x - 4, y: 428, width: 8, height: 12, rx: 2 })));
  const [wx, wy, ww, wt] = BATTERY.window;
  const body = svg('rect', { x: BATTERY.x, y: BATTERY.y, width: BATTERY.width, height: BATTERY.height, rx: 9, 'stroke-width': 3 });
  const well = svg('rect', { x: wx, y: wy, width: ww, height: wt, rx: 4 });
  const fill = svg('rect', { x: wx, y: wy + wt, width: ww, height: 0, rx: 3 });
  const ticks = svg('path', { d: [0.25, 0.5, 0.75].map((k) => `M${wx} ${(wy + wt * (1 - k)).toFixed(1)}h${ww}`).join(''), 'stroke-width': 2 });
  const foot = svg('rect', { x: BATTERY.x + 6, y: BATTERY.y + BATTERY.height - 2, width: BATTERY.width - 12, height: 6, rx: 2 });
  const battery = svg('g', { class: 'scene-battery', role: 'button', 'aria-label': 'Battery level history' }, foot, body, well, fill, ticks);
  battery.addEventListener('click', onBattery);
  const el = svg('g', {}, road, kerb, pole, arm, caps, battery);
  return {
    el,
    update(level, n) {
      const mix = (a, b) => mixColour(a, b, n * 0.75);
      setAttr(road, 'fill', mix('#5c636c', '#141b26'));
      setAttr(kerb, 'fill', mix('#d8d8d2', '#3c4553'));
      for (const part of [pole, arm]) setAttr(part, 'fill', mix('#a3a8ad', '#3a4350'));
      setAttr(caps, 'fill', mix('#6f7880', '#2a3240'));
      setAttr(body, 'fill', mix('#f4f5f3', '#5b6676'));
      setAttr(body, 'stroke', mix('#c9cdd0', '#3a4350'));
      setAttr(foot, 'fill', mix('#9aa1a8', '#2a3240'));
      setAttr(well, 'fill', mix('#dfe3e6', '#2a3240'));
      setAttr(ticks, 'stroke', mix('#ffffff', '#5b6676'));
      const part = level == null ? 0 : Math.max(0, Math.min(100, level)) / 100;
      const height = (wt * part).toFixed(1);
      setAttr(fill, 'y', (wy + wt - height).toFixed(1));
      setAttr(fill, 'height', height);
      setAttr(fill, 'fill', batteryColour(level));
    },
  };
}

// Power along each line in kW. Below zero runs the line backwards; null means no reading.
function energyNow(hass, s) {
  const net = (plus, minus) => {
    const a = kilowatts(hass, plus);
    const b = kilowatts(hass, minus);
    return a == null || b == null ? null : a - b;
  };
  return { solar: kilowatts(hass, s.solar), house: kilowatts(hass, s.load), battery: net(s.charge, s.discharge), grid: net(s.sell, s.buy), level: numberOf(hass, s.battery) };
}

function energyLabels({ solar, house, battery, grid, level }) {
  const show = (kw) => (kw == null ? 'No reading' : `${Math.abs(kw).toFixed(1)} kW`);
  return {
    solar: { kw: solar, text: show(solar) },
    house: { kw: house, text: show(house) },
    battery: { kw: battery, text: level == null ? 'No reading' : `${Math.round(level)}%` },
    grid: { kw: grid, text: show(grid) + (grid == null || Math.abs(grid) < 0.05 ? '' : grid > 0 ? ' out' : ' in') },
  };
}

// Where each front light falls on the picture: [left, top, width, height].
const BEAMS = {
  left_up: { boxes: [[311, 290, 72, 264]], from: '22% 100%' },
  left_down: { boxes: [[311, 582, 72, 225]], from: '22% 0%' },
  right_up: { boxes: [[602, 282, 72, 264]], from: '28% 100%' },
  right_down: { boxes: [[602, 574, 72, 225]], from: '28% 0%' },
  strip: { boxes: [[384, 524, 218, 250], [674, 532, 76, 235], [752, 531, 742, 62]] },
  plants: { boxes: [[1514, 786, 52, 52], [1536, 806, 64, 64], [1562, 832, 80, 80], [1590, 864, 100, 100]] },
};

function lightColour(hass, id) {
  const state = id && hass.states[id];
  if (!state || state.state !== 'on') return '';
  const rgb = state.attributes.rgb_color;
  if (!Array.isArray(rgb)) return '#ffd9a0';
  return `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
}

function beamBackground(key, colour) {
  if (key === 'plants') return 'radial-gradient(closest-side,#fff3b8,#e6ff8a88 45%,transparent)';
  if (key === 'strip') return `linear-gradient(#fff,${colour} 4%,${colour}66 30%,transparent)`;
  // Up/down fittings: a short bright wedge that fades out, not a wash over the whole pillar.
  const dir = key.endsWith('_up') ? 'to top' : 'to bottom';
  return `linear-gradient(${dir},#fff,${colour} 7%,${colour}aa 28%,${colour}33 55%,transparent 75%)`;
}

const STARS = [[40, 120, 1.5], [210, 14, 1.5], [300, 52, 1.2], [392, 26, 1.8], [470, 60, 1.2], [612, 96, 1.6], [690, 130, 1.3], [650, 34, 1.4], [76, 168, 1.2]];
const CLOUDS = ['M-40 92a38 38 0 0 1 62-32 50 50 0 0 1 92 8 30 30 0 0 1 44 24z', 'M250 58a34 34 0 0 1 58-26 52 52 0 0 1 96-4 34 34 0 0 1 54 30z', 'M560 112a34 34 0 0 1 56-28 48 48 0 0 1 88 0 36 36 0 0 1 60 28z'];

function createScene(app, settings) {
  const sky = h('div', { class: 'fill' });
  const sun = h('div', { class: 'sun' });
  const stars = svg('g', { fill: '#fff' }, STARS.map(([cx, cy, r]) => svg('circle', { cx, cy, r })));
  const clouds = svg('g', {}, CLOUDS.map((d) => svg('path', { d })));
  const layers = Object.fromEntries(['day', 'night', 'wet'].map((k) => [k, h('img', { alt: '', class: 'fill', draggable: 'false', hidden: '' })]));
  const percent = (v, of) => `${(v / of * 100).toFixed(2)}%`;
  const beams = Object.entries(BEAMS).flatMap(([key, beam]) => beam.boxes.map(([x, y, w, t]) => {
    const el = h('div', { class: 'beam', hidden: '' });
    el.style.cssText = `left:${percent(x, PICTURE.width)};top:${percent(y, PICTURE.height)};width:${percent(w, PICTURE.width)};height:${percent(t, PICTURE.height)}`;
    return { key, el };
  }));
  const behind = {}; // the sensor behind each energy label; the grid's follows its direction
  const lines = LINES.map((line) => {
    const base = svg('path', { d: line.path, stroke: '#162231', 'stroke-width': 15, 'stroke-linejoin': 'round' });
    const flow = svg('path', { d: line.path, stroke: line.colour, 'stroke-width': 10, class: 'flow' });
    const value = h('span', {});
    const name = h('span', {}, `${line.name} `);
    name.style.color = line.colour;
    const label = h('button', { class: 'energy-label', type: 'button', onclick: () => app.openHistory(behind[line.id]) }, name, value);
    label.style.left = `${line.x}%`;
    label.style.top = `${line.y}%`;
    return { ...line, base, flow, value, label };
  });
  const rain = h('div', { class: 'rain' });
  const missing = h('div', { class: 'scene-note', hidden: '' }, 'House pictures not found');
  const house = h('div', { class: 'house' }, Object.values(layers), beams.map((b) => b.el));
  const props = settings.energy ? createProps(() => app.openHistory(behind.battery)) : null;
  if (settings.energy) {
    house.append(svg('svg', { class: 'lines', viewBox: `0 0 ${PICTURE.width} ${PICTURE.height}`, fill: 'none' },
      props.el, svg('g', { 'aria-hidden': 'true' }, lines.map((l) => [l.base, l.flow]).flat(), svg('circle', { cx: 1140, cy: 473, r: 20, fill: '#162231' }))), ...lines.map((l) => l.label));
  }
  const el = h('div', { class: 'fill' }, sky, sun,
    svg('svg', { class: 'clouds', viewBox: '0 0 744 200', preserveAspectRatio: 'xMidYMin slice', 'aria-hidden': 'true' }, stars, clouds), house, rain, missing);

  // Pictures in Home Assistant's media library need a signed address, so ask for one each time.
  const pictures = poller(app, async () => {
    const todo = Object.entries(layers).filter(([key, img]) => settings.pictures?.[key] && img.hidden);
    const results = await Promise.all(todo.map(async ([key, img]) => {
      try {
        let url = settings.pictures[key];
        if (url.startsWith('media-source://')) url = (await app.hass.callWS({ type: 'media_source/resolve_media', media_content_id: url })).url;
        img.src = app.hass.hassUrl(url);
        await img.decode();
        img.hidden = false;
        return true;
      } catch { return false; }
    }));
    missing.hidden = !results.includes(false);
    return !results.includes(false);
  }, DAY);

  return {
    el, sky, house,
    show() { pictures.start(); },
    hide() { pictures.stop(); },
    // Shows now, or another moment: { time, condition, flow }.
    update(moment) {
      const { hass, config } = app;
      const now = moment?.time ?? Date.now();
      const condition = moment?.condition ?? hass.states[settings.weather]?.state;
      const look = sceneLook(now, sunTimes(hass, config.sun || 'sun.sun', now), WEATHER[condition]?.[0]);
      setStyle(sky, 'background', look.sky);
      setStyle(sun, 'left', look.sunX);
      setStyle(sun, 'top', look.sunY);
      setStyle(sun, 'background', look.sunFill);
      setStyle(sun, 'opacity', look.sun);
      setStyle(stars, 'opacity', look.stars.toFixed(2));
      setStyle(clouds, 'opacity', look.cloud);
      setAttr(clouds, 'fill', look.cloudFill);
      setStyle(layers.day, 'filter', look.filter);
      for (const key of ['day', 'night', 'wet']) setStyle(layers[key], 'opacity', look[key].toFixed(3));
      setAttr(rain, 'data-on', look.rain > 0);
      setStyle(rain, 'opacity', look.rain);
      for (const { key, el: beam } of beams) {
        const colour = lightColour(hass, settings.front_lights?.[key]);
        beam.hidden = !colour;
        if (colour) {
          if (key.endsWith('_up') || key.endsWith('_down')) setStyle(beam, 'clipPath', key.endsWith('_up') ? 'polygon(38% 100%,62% 100%,100% 45%,50% 36%,0 45%)' : 'polygon(38% 0,62% 0,100% 55%,50% 64%,0 55%)');
          setStyle(beam, 'background', beamBackground(key, colour));
          setStyle(beam, 'opacity', ((key === 'strip' ? 0.7 : 0.9) * (0.35 + 0.65 * look.n)).toFixed(2));
        }
      }
      if (settings.energy) {
        const flow = moment?.flow ?? energyNow(hass, settings.energy);
        const energy = energyLabels(flow);
        const s = settings.energy;
        Object.assign(behind, { solar: s.solar, house: s.load, battery: s.battery, grid: energy.grid.kw > 0 ? s.sell : s.buy });
        props.update(flow.level, look.n);
        for (const line of lines) {
          const { kw, text } = energy[line.id];
          const moving = kw != null && Math.abs(kw) >= 0.05;
          setText(line.value, text);
          setStyle(line.base, 'opacity', moving ? 0.8 : 0.25);
          setAttr(line.flow, 'data-on', moving);
          if (moving) {
            // A new speed jolts the dots a little, so only change it when the power has moved by a tenth or more.
            const seconds = flowSeconds(kw);
            if (!line.seconds || Math.abs(seconds / line.seconds - 1) > 0.1) {
              line.seconds = seconds;
              setStyle(line.flow, 'animationDuration', `${seconds.toFixed(3)}s`);
            }
            setStyle(line.flow, 'animationDirection', kw < 0 ? 'reverse' : 'normal');
          } else line.seconds = 0;
        }
      }
      return { ink: look.ink, night: look.n > 0.5, condition };
    },
  };
}
