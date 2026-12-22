// The house scene: sky colour, picture layers, front lights and energy lines. The moving weather is in sky.js.
// Positions are for a 1672 x 941 picture with a see-through sky.
const PICTURE = { width: 1672, height: 941 };
const HOUR = 36e5;
const DAY = 24 * HOUR;

// The words for each weather condition.
const WEATHER = {
  sunny: 'sunny', 'clear-night': 'clear', windy: 'windy', 'windy-variant': 'windy',
  partlycloudy: 'part cloudy', cloudy: 'cloudy', fog: 'fog',
  rainy: 'rain', pouring: 'heavy rain', hail: 'hail', snowy: 'snow', 'snowy-rainy': 'sleet',
  lightning: 'storms', 'lightning-rainy': 'storms', exceptional: '',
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

// What the scene looks like at one moment. `rise` and `set` are the next ones after `now`; `weather` is from skyWeather.
// `wet` is true while the ground is wet: it is raining, or stopped a short while ago.
function sceneLook(now, { rise, set }, weather, wet) {
  const { cloud, rain, storm, fog } = weather;
  // How grey the sky is, 0 to 1.
  const dull = storm ? 0.92 : Math.min(0.9, Math.max(cloud * 0.08 + ease(0.5, 1, cloud) * 0.5 + (rain ? 0.12 + 0.2 * rainStrength(rain) : 0), fog * 0.65));
  const day = set < rise;
  const lastRise = day ? rise - DAY : rise;
  const lastSet = day ? set : set - DAY;
  const morning = ease(-0.6, 0.5, (now - lastRise) / HOUR);
  const evening = 1 - ease(-0.5, 0.7, (now - lastSet) / HOUR);
  const n = 1 - (day ? Math.min(morning, evening) : Math.max(morning, evening));
  const glow = Math.max(0, 1 - Math.min(Math.abs(now - lastRise), Math.abs(now - lastSet)) / HOUR / 1.5) * (1 - dull);
  const heat = weather.hot && cloud < 0.5 ? 0.4 : 0;
  const top = mixColour(mixColour(mixColour('#58b3f5', storm ? '#5f6d7e' : fog > 0.5 ? '#aab6c0' : '#8496a8', dull), '#5a5f9c', glow * 0.8), storm ? '#161a26' : '#0a1430', n * (1 - glow * 0.35));
  const low = mixColour(mixColour(mixColour(mixColour('#d3edff', '#f7dfae', heat), storm ? '#93a0ad' : '#bcc7d0', dull), '#ffb070', glow), mixColour('#1f3a66', '#23344a', dull), n * (1 - glow * 0.45));
  const along = day ? (now - lastRise) / (lastSet - lastRise) : (now - lastSet) / (lastRise - lastSet);
  let filter = 'none';
  if (dull > 0.2) filter = `saturate(${(1 - dull * 0.45).toFixed(2)}) brightness(${(1 - dull * 0.25).toFixed(2)})`;
  else if (glow > 0.05) filter = `sepia(${(glow * 0.35).toFixed(2)}) saturate(${(1 + glow * 0.35).toFixed(2)})`;
  return {
    n, sky: `linear-gradient(${top},${low} 78%)`, filter,
    day: n > 0.98 ? 0 : 1, night: wet ? 0 : n, wet: wet ? n : 0, glow, dull, time: now, isDay: day,
    // Across the sky from left to right, and how high.
    sunX: 0.06 + along * 0.88, sunY: 0.52 - Math.sin(along * Math.PI) * 0.43, high: Math.sin(along * Math.PI),
    sunFill: mixColour('#ffd75e', '#ff9a4d', glow),
    ink: brightness(top) < 0.2 ? '#ffffff' : '#162231',
  };
}

// The lines meet in the middle of the garage door: solar from above, house to the left,
// battery to the right (through the inverter), grid down and under the driveway to the street.
// They stay below the LED strip across the top of the garage door.
const HUB = { x: 1140, y: 620 };
const LINES = [
  { id: 'solar', name: 'Solar', colour: '#ffc65c', path: 'M1140 225V620', x: 60.4, y: 13 },
  { id: 'house', name: 'House', colour: '#7cc0ff', path: 'M1140 620H812', x: 52, y: 58 },
  { id: 'battery', name: 'Battery', colour: '#62d6a5', path: 'M1140 620H1370', x: 84.9, y: 54.5 },
  { id: 'grid', name: 'Grid', colour: '#d3b3ff', path: 'M1140 620V941', x: 52, y: 91 },
];

// Moving dots: one every 28 units of line, travelling 40 units a second for each kW.
const DOT_GAP = 28;
const UNITS_PER_KW = 40;
function flowSeconds(kw) {
  const speed = Math.max(8, Math.min(480, Math.abs(kw) * UNITS_PER_KW));
  return DOT_GAP / speed;
}

// The inverter hangs on the garage wall; the battery stands on the ground under it.
const INVERTER = { x: 1370, y: 560, width: 98, height: 106 };
// Battery: a dark cap, five white sections (each 20% of the charge, top one holds the light strip) and a dark base.
const BATTERY = { x: 1372, width: 94, cap: [682, 5], band: [710, 3], base: [797, 11],
  sections: [[776, 21], [755, 21], [734, 21], [713, 21], [687, 23]] }; // bottom (0 to 20%) to top (80 to 100%)
function batteryColour(level) {
  if (level == null) return '#8a96a3';
  if (level < 20) return '#ff7a6b';
  if (level < 50) return '#ffc65c';
  return '#62d6a5';
}
// How full each section is, bottom first: 54% gives [1, 1, 0.7, 0, 0].
function sectionParts(level) {
  return BATTERY.sections.map((_s, i) => (level == null ? 0 : Math.max(0, Math.min(1, level / 20 - i))));
}

// The grid runs down the garage door and under the driveway to the street.
const PIT = { x: 1140, y: 806 };

function createProps(onBattery) {
  const { x: ix, y: iy, width: iw, height: ih } = INVERTER;
  const inverter = svg('rect', { x: ix, y: iy, width: iw, height: ih, rx: 7, 'stroke-width': 2 });
  const screen = svg('rect', { x: ix + iw / 2 - 13, y: iy + 16, width: 26, height: 14, rx: 2 });
  const digits = svg('rect', { x: ix + iw / 2 - 8, y: iy + 21, width: 16, height: 4, rx: 1 });
  const brand = svg('rect', { x: ix + iw / 2 - 12, y: iy + 66, width: 24, height: 3, rx: 1.5 });
  const screws = svg('g', {}, [[8, 8], [iw - 8, 8], [8, ih - 8], [iw - 8, ih - 8]].map(([dx, dy]) => svg('circle', { cx: ix + dx, cy: iy + dy, r: 2.5 })));
  // Covers the bottom of the inverter in the picture, which is lower than this one.
  const backing = svg('rect', { x: ix + 2, y: iy + ih - 4, width: iw - 4, height: 20 });
  const glands = svg('g', {}, [26, 44, 70].map((dx, i) => svg('rect', { x: ix + dx - 4, y: iy + ih, width: i === 2 ? 10 : 7, height: 12, rx: 2 })));

  const { x: bx, width: bw } = BATTERY;
  const panel = ([y, t], rx = 2) => svg('rect', { x: bx, y, width: bw, height: t, rx });
  const cap = panel(BATTERY.cap, 2);
  const band = panel(BATTERY.band, 0);
  const base = svg('rect', { x: bx + 3, y: BATTERY.base[0], width: bw - 6, height: BATTERY.base[1], rx: 2 });
  const whites = BATTERY.sections.map((part) => panel(part, 3));
  const tints = BATTERY.sections.map(([y]) => svg('rect', { x: bx + 3, y, width: bw - 6, height: 0, rx: 2 }));
  const seams = svg('path', { d: BATTERY.sections.slice(0, 3).map(([y]) => `M${bx} ${y}h${bw}`).join(''), 'stroke-width': 1.2 });
  const led = svg('rect', { x: bx + bw / 2 - 18, y: BATTERY.band[0] + 0.6, width: 36, height: 1.8, rx: 0.9 });
  const battery = svg('g', { class: 'scene-battery', role: 'button', 'aria-label': 'Battery level history' }, base, whites, tints, seams, cap, band, led);
  battery.addEventListener('click', onBattery);

  // Drawn over the grid line, so the run under the driveway looks buried.
  const buried = svg('rect', { x: PIT.x - 16, y: PIT.y + 6, width: 32, height: PICTURE.height - PIT.y });
  const lid = svg('rect', { x: PIT.x - 22, y: PIT.y - 7, width: 44, height: 14, rx: 3, 'stroke-width': 2 });

  return {
    el: svg('g', {}, backing, glands, inverter, screen, digits, brand, screws, battery),
    over: svg('g', { 'aria-hidden': 'true' }, buried, lid),
    update(level, n) {
      const mix = (a, b) => mixColour(a, b, n * 0.75);
      const white = mix('#f6f7f6', '#5b6676');
      const dark = mix('#45494f', '#1e2530');
      setAttr(inverter, 'fill', white);
      setAttr(inverter, 'stroke', mix('#cfd3d6', '#3a4350'));
      setAttr(screen, 'fill', '#151a20');
      setAttr(digits, 'fill', n > 0.5 ? '#7c8a99' : '#9fb3c8');
      setAttr(brand, 'fill', mix('#9aa1a8', '#3a4350'));
      setAttr(screws, 'fill', mix('#b9bfc4', '#3a4350'));
      setAttr(glands, 'fill', dark);
      setAttr(backing, 'fill', mix('#e2ded7', '#2c3442'));
      for (const part of whites) setAttr(part, 'fill', white);
      for (const part of [cap, band, base]) setAttr(part, 'fill', dark);
      setAttr(seams, 'stroke', mix('#b7bcc1', '#2a3240'));
      // Each white section takes on a soft wash of the charge colour, rising from its bottom edge.
      const colour = batteryColour(level);
      sectionParts(level).forEach((part, i) => {
        const [y, t] = BATTERY.sections[i];
        const height = ((t - 2) * part).toFixed(1);
        setAttr(tints[i], 'y', (y + 1 + (t - 2) * (1 - part)).toFixed(1));
        setAttr(tints[i], 'height', height);
        setAttr(tints[i], 'fill', colour);
        setAttr(tints[i], 'fill-opacity', (0.42 - n * 0.12).toFixed(2));
      });
      setAttr(led, 'fill', level == null ? '#5b6676' : colour);
      setAttr(buried, 'fill', mix('#dcd7cf', '#2a3240'));
      setAttr(buried, 'fill-opacity', 0.6);
      setAttr(lid, 'fill', mix('#b8b4ad', '#2e3744'));
      setAttr(lid, 'stroke', mix('#8f8b85', '#1e2530'));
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

// Today's grid total in whole kWh, such as "IN 12kWh · OUT 4kWh". A side that rounds to nothing is left out.
function gridToday(hass, t) {
  return [['IN', t?.bought], ['OUT', t?.sold]].map(([word, id]) => [word, Math.round(numberOf(hass, id) ?? 0)])
    .filter(([, n]) => n > 0).map(([word, n]) => `${word} ${n}kWh`).join(' · ');
}

// Today's kWh for one energy label: { solar, house, bought, sold, charged, discharged } sensors, each optional.
function todayText(hass, t, id) {
  const v = (key) => { const n = numberOf(hass, t[key]); return n == null ? null : n.toFixed(1); };
  const pair = (a, b) => { const x = v(a); const y = v(b); return x == null && y == null ? '' : [x != null ? `in ${x}` : '', y != null ? `out ${y}` : ''].filter(Boolean).join(' · ') + ' kWh today'; };
  if (id === 'solar' || id === 'house') return v(id) == null ? '' : `${v(id)} kWh today`;
  if (id === 'grid') return gridToday(hass, t);
  if (id === 'battery') return pair('charged', 'discharged');
  return '';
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

const DRY_MS = 30 * 60000; // the driveway stays wet this long after rain

function createScene(app, settings) {
  const sky = h('div', { class: 'fill' });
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
    const today = h('small', { class: 'energy-today', hidden: '' });
    const label = h('button', { class: 'energy-label', type: 'button', onclick: () => app.openHistory(behind[line.id]) }, name, value, today);
    label.style.left = `${line.x}%`;
    label.style.top = `${line.y}%`;
    return { ...line, base, flow, value, label, today };
  });
  const missing = h('div', { class: 'scene-note', hidden: '' }, 'House pictures not found');
  // Wet ground by day; the wet night picture has its own.
  const damp = h('div', { class: 'fill damp' });
  damp.style.clipPath = `polygon(${DRIVEWAY.map(([x, y]) => `${percent(x, PICTURE.width)} ${percent(y, PICTURE.height)}`).join()})`;
  const house = h('div', { class: 'house' }, Object.values(layers), damp, beams.map((b) => b.el));
  const props = settings.energy ? createProps(() => app.openHistory(behind.battery)) : null;
  if (settings.energy) {
    house.append(svg('svg', { class: 'lines', viewBox: `0 0 ${PICTURE.width} ${PICTURE.height}`, fill: 'none' },
      props.el, svg('g', { 'aria-hidden': 'true' }, lines.map((l) => [l.base, l.flow]).flat(), svg('circle', { cx: HUB.x, cy: HUB.y, r: 20, fill: '#162231' })), props.over), ...lines.map((l) => l.label));
  }
  const weather = createSky(app, house);
  const el = h('div', { class: 'fill' }, sky, weather.back, house, weather.front, missing);
  let lastRain = 0; // when it was last seen raining

  // This hour's forecast, for weather entities whose own state is the whole day's.
  let hours = [];
  const hourly = poller(app, async () => {
    const id = settings.weather;
    if (app.hass.states[id]?.attributes.condition_source !== 'daily') return true;
    const result = await app.hass.callService('weather', 'get_forecasts', { type: 'hourly' }, { entity_id: id }, false, true);
    hours = asList(result.response[id]?.forecast).map((f) => ({ at: Date.parse(f.datetime), condition: f.condition }));
    return hours.length > 0;
  }, 30 * 60000, 60000);
  const thisHour = (now) => hours.findLast((f) => f.at <= now && f.at > now - 2 * HOUR && CONDITIONS[f.condition])?.condition;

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
    show() { pictures.start(); hourly.start(); weather.show(); },
    hide() { pictures.stop(); hourly.stop(); weather.hide(); },
    // Shows now, or another moment: { time, condition, rain, flow }.
    update(moment) {
      const { hass, config } = app;
      const now = moment?.time ?? Date.now();
      const outside = skyWeather(app, settings, moment, thisHour(now));
      if (!moment && outside.rain) lastRain = now;
      const wet = outside.rain > 0 || (!moment && now >= lastRain && now - lastRain < DRY_MS);
      const look = sceneLook(now, sunTimes(hass, config.sun || 'sun.sun', now), outside, wet);
      weather.update({ ...outside, ...look });
      setStyle(damp, 'opacity', wet ? (1 - look.n).toFixed(2) : '0');
      setStyle(sky, 'background', look.sky);
      setStyle(layers.day, 'filter', look.filter);
      for (const key of ['day', 'night', 'wet']) setStyle(layers[key], 'opacity', look[key].toFixed(3));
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
          if (settings.today) {
            // Today's totals sit small under each label, and only for now, not while a day is replayed.
            const t = moment ? '' : todayText(hass, settings.today, line.id);
            line.today.hidden = !t;
            setText(line.today, t);
          }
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
      return { ink: look.ink, night: look.n > 0.5, n: look.n, filter: look.filter, condition: outside.condition };
    },
  };
}
