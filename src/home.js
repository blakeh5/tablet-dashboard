// The Home page: house scene and room view, air con, lights, music, calendar and front door.
const CHEVRON = 'M9 5l7 7-7 7';
const PLAY = 'M7 4l13 8-13 8z';
const PAUSE = 'M6 5h4v14H6zM14 5h4v14h-4z';
const NEXT = 'M5 5l10 7-10 7zM16 5h3v14h-3z';
const LONG_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// A card that opens a page when tapped anywhere outside its own buttons.
function linkCard(app, pageId, name, cls, ...children) {
  const note = h('span', { class: 'card-note' });
  const head = h('div', { class: 'card-head' }, h('h2', {}, name, icon(CHEVRON, 20)), note);
  const el = h('section', { class: `card ${cls}`, 'aria-label': name },
    h('button', { class: 'cover', type: 'button', 'aria-label': `Open ${name}`, onclick: () => app.open(pageId) }), head, ...children);
  return { el, note, head };
}

// Stands in for a card whose settings haven't been added yet.
function unsetCard(app, pageId, name, cls) {
  const card = linkCard(app, pageId, name, cls);
  setText(card.note, 'Not set up');
  return { el: card.el, update() {} };
}

function pushButton(props, onclick, ...children) {
  const el = h('button', { type: 'button', ...props, onclick: () => { if (el.getAttribute('aria-disabled') !== 'true') onclick(); } }, ...children);
  return el;
}

function solidIcon(path) { return svg('svg', { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, svg('path', { d: path })); }

const degrees = (n) => (n == null ? '–' : `${n.toFixed(1)}°`);

// ---- House

// Today's and tomorrow's lows and highs from a daily forecast.
function weatherDays(forecast, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = [];
  for (const f of forecast || []) {
    const date = new Date(f.datetime);
    const away = Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()) - today) / DAY);
    if ((away === 0 || away === 1) && !days[away] && f.temperature != null) {
      days[away] = { name: away ? 'Tomorrow' : 'Today', high: f.temperature, low: f.templow ?? null, condition: f.condition };
    }
  }
  return days.filter(Boolean);
}

// A low-to-high bar on a fixed 5 to 45 degree scale, so the two days compare at a glance.
const BAR_LOW = 5;
const BAR_HIGH = 45;
function rangeBar(low, high, hot) {
  const x = (t) => (Math.max(BAR_LOW, Math.min(BAR_HIGH, t)) - BAR_LOW) / (BAR_HIGH - BAR_LOW) * 92 + 4;
  const from = x(low ?? high);
  return svg('svg', { class: 'wx-bar', viewBox: '0 0 100 12', 'aria-hidden': 'true' },
    svg('rect', { x: 0, y: 3, width: 100, height: 6, rx: 3, class: 'wx-track' }),
    svg('rect', { x: from - 4, y: 0, width: Math.max(8, x(high) - from + 8), height: 12, rx: 6, fill: high >= hot ? '#ef7b3a' : '#7cc0ff' }));
}

// The weather's own page once there is one; until then Home Assistant's weather window.
function openWeather(app, settings) {
  if (PAGES.some((p) => p.id === 'weather' && p.build)) app.open('weather');
  else app.openHistory(settings.weather, 'info');
}

// Outside humidity: the Home `humidity` sensor if set, else the weather entity's own.
function outsideHumidity(hass, settings) {
  if (settings.humidity) return numberOf(hass, settings.humidity);
  const n = Number(hass.states[settings.weather]?.attributes.humidity);
  return Number.isFinite(n) ? n : null;
}

// The house picture: sky, house and garden as they are now, and the energy advice. A tap opens Energy.
// No energy lines, inverter or battery here: those are on the Energy page. The time and weather sit in their own card.
function housePanel(app, settings, ...extra) {
  const scene = createScene(app, { ...settings, energy: null });
  const ground = h('div', { class: 'ground' });
  scene.el.insertBefore(ground, scene.house);
  const advice = app.config.advice ? adviceLine(app, { cls: 'adv-pill' }) : null;
  const outside = h('button', { class: 'cover', type: 'button', 'aria-label': 'Open Energy', onclick: () => app.open('energy') });
  function update() {
    const look = scene.update();
    setStyle(ground, 'background', mixColour('#8c9a43', '#1b2618', look.n * 0.85));
    setStyle(ground, 'filter', look.filter);
    advice?.update();
  }
  const el = h('section', { class: 'scene compact', 'aria-label': 'House' }, scene.el, outside, advice?.el, ...extra);
  return { el, update, show() { scene.show(); }, hide() { scene.hide(); } };
}

// The time, and the weather now with today's and tomorrow's lows and highs. The weather opens the Weather page.
function nowCard(app, settings) {
  const clock = h('span', { class: 'top-clock' });
  const date = h('span', { class: 'top-date' });
  const now = h('div', { class: 'wx-now' });
  const days = h('div', { class: 'top-days' });
  const weather = h('button', { class: 'top-weather', type: 'button', 'aria-label': 'Weather', onclick: () => openWeather(app, settings) }, now, days);
  if (!settings.weather) weather.hidden = true;
  let forecast = null;
  const outlookPoll = poller(app, async () => {
    if (!settings.forecast) return true;
    const result = await app.hass.callService('weather', 'get_forecasts', { type: 'daily' }, { entity_id: settings.forecast }, false, true);
    forecast = result.response[settings.forecast].forecast;
    update();
    return true;
  }, 30 * 60000);
  let drawnNow = '';
  let drawnDays = '';
  function update() {
    const time = new Date();
    setText(clock, formatTime(time).slice(0, -3));
    setText(date, `${LONG_DAYS[time.getDay()]} ${time.getDate()} ${MONTHS[time.getMonth()].slice(0, 3)}`);
    const st = app.hass.states[settings.weather];
    const degreesNow = st?.attributes.temperature;
    const sun = app.hass.states[app.config.sun || 'sun.sun'];
    const night = sun?.state === 'below_horizon';
    const condition = conditionNow(app, settings.weather);
    const words = night && condition === 'sunny' ? 'clear' : WEATHER[condition] || '';
    const wet = humidNote(outsideHumidity(app.hass, settings), app.config.humidity_range);
    const nowKey = JSON.stringify([degreesNow == null ? null : Math.round(degreesNow), words, wet]);
    if (nowKey !== drawnNow) {
      drawnNow = nowKey;
      now.replaceChildren(h('b', {}, degreesNow == null ? '–' : `${Math.round(degreesNow)}°`), ` ${words}`, wet ? h('span', { class: 'wx-humid', 'data-tone': wet.tone }, wet.text) : '');
    }
    const list = weatherDays(forecast, time);
    const key = JSON.stringify(list);
    if (key !== drawnDays) {
      drawnDays = key;
      const hot = settings.hot_day ?? 35;
      days.replaceChildren(...list.map((d) => h('span', { class: 'top-day' }, `${d.name} `,
        h('b', { 'data-hot': String(d.high >= hot) }, d.low == null ? `${Math.round(d.high)}°` : `${Math.round(d.low)}–${Math.round(d.high)}°`))));
    }
  }
  const el = h('section', { class: 'card top-now', 'aria-label': 'Time and weather' }, h('div', { class: 'top-time' }, clock, date), h('i', { class: 'top-rule' }), weather);
  return { el, update, show() { outlookPoll.start(); }, hide() { outlookPoll.stop(); } };
}

// ---- Inside

function insideCard(app, settings) {
  const rooms = settings.rooms || {};
  // Movement: a room's own `motion` sensors, else the Cameras page's motion room with the same name.
  const camMotion = app.config.pages.cameras?.motion || {};
  const motionRooms = ['down', 'up'].flatMap((f) => asList(camMotion[f])).filter((r) => r?.name && motionIds(r).length);
  const movement = settings.movement === false ? null : (room) => (room.motion ? { name: room.name, entity: room.motion }
    : motionRooms.find((r) => r.name.trim().toLowerCase() === room.name.trim().toLowerCase()) || null);
  const options = { comfort: settings.comfort, movement, movementMinutes: settings.movement_minutes };
  const anyMovement = Boolean(movement) && ['down', 'up'].some((f) => asList(rooms[f]).some((r) => movement(r)));
  const floors = ['down', 'up'].filter((f) => rooms[f]?.length)
    .map((f) => createFloorPlan(app, f === 'up' ? 'Upstairs' : 'Downstairs', rooms[f], settings.plans?.[f], options));
  if (!floors.length) return unsetCard(app, 'aircon', 'Inside', 'inside');
  const card = linkCard(app, 'aircon', 'Inside', 'inside', h('div', { class: 'plans' }, floors.map((f) => f.el)));
  const key = (cls, text) => h('span', { class: `key ${cls}` }, h('i', {}), text);
  card.note.replaceChildren(key('cool', 'Cooler'), key('comfy', 'On target'), key('warm', 'Warmer'), key('lit', 'Light on'), ...(anyMovement ? [key('moved', 'Movement')] : []));
  return {
    el: card.el,
    update() { floors.forEach((f) => f.update()); },
    show() { floors.forEach((f) => f.show()); },
    hide() { floors.forEach((f) => f.hide()); },
  };
}

// ---- Notices and people

// A notice's icon: one of the built-in drawings by name, or any Home Assistant icon ("mdi:robot-vacuum").
const NOTICE_ICONS = {
  robot_vacuum: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM12 6.2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 1 0 0-4.4zM5.2 14.6h13.6',
  bin: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
};
function noticeIcon(name) {
  if (!name) return null;
  if (NOTICE_ICONS[name]) return h('span', { class: 'notice-icon' }, icon(NOTICE_ICONS[name], 22));
  if (/^[a-z]+:/.test(name)) return h('span', { class: 'notice-icon' }, h('ha-icon', { icon: name }));
  return null;
}

// A notice shows while its switch is on. One tap asks, a second clears it, and Undo stays for 10 seconds.
const ASK_MS = 4000;
const UNDO_MS = 10000;
function noticesRow(app, notices) {
  const el = h('div', { class: 'notices' });
  const asking = new Map(); // entity -> 'ask' or 'undo'
  const timers = new Map();
  const later = (id, ms) => { clearTimeout(timers.get(id)); timers.set(id, setTimeout(() => { asking.delete(id); draw(); }, ms)); };
  const turn = (n, on) => runFor(app, n.name, [{ action: `homeassistant.turn_${on ? 'on' : 'off'}`, target: { entity_id: n.entity } }]);
  async function press(n) {
    const now = asking.get(n.entity);
    if (!now) { asking.set(n.entity, 'ask'); later(n.entity, ASK_MS); }
    else if (now === 'ask') {
      asking.set(n.entity, 'undo'); later(n.entity, UNDO_MS); draw();
      if (!(await turn(n, false))) { clearTimeout(timers.get(n.entity)); asking.delete(n.entity); } // didn't clear: no Undo
    }
    else { clearTimeout(timers.get(n.entity)); asking.delete(n.entity); turn(n, true); }
    draw();
  }
  const chips = notices.map((n) => {
    const words = h('span', {});
    const chip = h('button', { class: 'notice-chip', type: 'button', onclick: () => press(n) }, noticeIcon(n.icon), words);
    holdHistory(chip, n.entity);
    return { n, chip, words };
  });
  let drawn = '';
  function draw() {
    const { hass } = app;
    const shown = chips.filter(({ n }) => asking.get(n.entity) === 'undo' || hass.states[n.entity]?.state === 'on');
    const key = JSON.stringify(shown.map(({ n }) => [n.entity, asking.get(n.entity) || '']));
    if (key === drawn) return;
    drawn = key;
    for (const { n, chip, words } of shown) {
      const mode = asking.get(n.entity) || '';
      setAttr(chip, 'data-mode', mode);
      setStyle(chip, 'background', mode === 'undo' ? '' : n.colour || '#ffffff');
      setText(words, mode === 'ask' ? `Clear ${n.name.toLowerCase()}?` : mode === 'undo' ? `${n.name} cleared. Undo` : n.name);
    }
    el.replaceChildren(...shown.map(({ chip }) => chip));
    el.hidden = !shown.length;
  }
  el.hidden = true;
  return { el, update: draw, hide() { timers.forEach((t) => clearTimeout(t)); timers.clear(); asking.clear(); } };
}

function peopleRow(app, where) {
  const colours = app.config.people || {};
  const people = Object.entries(where || {}).map(([name, id]) => {
    const picture = h('img', { alt: '', hidden: '' });
    picture.addEventListener('error', () => { picture.hidden = true; });
    const face = h('span', { class: 'face' }, h('span', {}, name.charAt(0)), picture);
    face.style.background = colours[name] || '#d5dee7';
    const place = h('span', { class: 'place' });
    const el = h('button', { class: 'person', type: 'button', 'aria-label': `${name}, where`, onclick: () => app.openHistory(id, 'info') }, face, h('b', {}, name), place);
    return {
      el,
      update() {
        const { hass } = app;
        // The same words as the Calendar page: Home, a zone's name, or Out.
        const spot = whereabouts(hass, id) || '–';
        setText(place, spot);
        setAttr(el, 'data-home', spot === 'Home');
        const art = hass.states[id]?.attributes.entity_picture;
        const url = art ? hass.hassUrl(art) : '';
        if (picture.dataset.url !== url) {
          picture.dataset.url = url;
          picture.hidden = !url;
          if (url) picture.src = url; else picture.removeAttribute('src');
        }
      },
    };
  });
  const el = h('section', { class: 'card people', 'aria-label': 'People' }, people.map((p) => p.el));
  el.hidden = !people.length;
  return { el, update() { people.forEach((p) => p.update()); } };
}

// ---- Air con

const MODES = { cool: 'Cool', heat: 'Heat', fan_only: 'Fan', dry: 'Dry', auto: 'Auto', heat_cool: 'Auto' };

function airconCard(app, settings) {
  const s = settings.aircon;
  if (!s) return unsetCard(app, 'aircon', 'Air con', 'half');
  const target = { entity_id: s.entity };
  const ac = () => app.hass.states[s.entity];
  const smartOn = () => Boolean(s.smart) && app.hass.states[s.smart.enabled]?.state === 'on';
  const pausedUntil = () => {
    const t = app.hass.states[s.smart.paused_until]?.attributes.timestamp * 1000;
    return t > Date.now() ? new Date(t) : null;
  };
  // The automatic control ignores changes made just after its own, so pause it first.
  const change = (step) => runFor(app, 'Air con', [...(smartOn() ? asList(s.smart.pause) : []), step]);

  const temp = historyTap(app, s.temperature, { class: 'big', 'aria-label': 'Temperature history' });
  const goal = historyTap(app, s.entity, { class: 'goal', 'aria-label': 'Air con history' });
  const step = createStepper({
    read: () => ac()?.attributes.temperature,
    limits: () => [ac()?.attributes.min_temp ?? 16, ac()?.attributes.max_temp ?? 30],
    send: (value) => change({ action: 'climate.set_temperature', target, data: { temperature: value } }),
    changed: () => update(), wait: 900,
  });
  const by = () => ac()?.attributes.target_temp_step || 1;
  const cooler = pushButton({ class: 'round', 'aria-label': 'Cooler' }, () => step.press(-by()), '−');
  const warmer = pushButton({ class: 'round', 'aria-label': 'Warmer' }, () => step.press(by()), '+');
  const floors = ['up', 'down'].map((f) => ({ name: f === 'up' ? 'Up' : 'Down', ids: (settings.rooms?.[f] || []).map((r) => r.temperature).filter(Boolean), el: h('span', {}) })).filter((f) => f.ids.length);
  const mode = h('span', {});
  // The air con's own power button sits top right and the card is outlined while the air con runs; Smart AC has the bottom row to itself.
  const power = pushButton({ class: 'ac-power' }, async () => {
    const off = ac().state !== 'off';
    if (await change({ action: off ? 'climate.turn_off' : 'climate.turn_on', target }) && off) app.nightOff?.ask();
  },
    svg('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'aria-hidden': 'true' }, svg('path', { d: 'M12 3v8' }), svg('path', { d: 'M6.4 6.6a8 8 0 1 0 11.2 0' })));
  holdHistory(power, s.entity);
  const smartState = h('b', {});
  const pause = pushButton({ class: 'ac-smart-act' }, () => runFor(app, 'Smart AC', asList(pausedUntil() ? s.smart.resume : s.smart.pause)));
  // With Smart AC thinking set up, its words open it.
  const smartWords = h(app.thinking ? 'button' : 'div', { class: 'ac-smart-words', ...(app.thinking ? { type: 'button', 'aria-label': 'Smart AC thinking', onclick: () => app.openThinking() } : {}) }, h('small', {}, 'Smart AC'), smartState);
  const smartBox = s.smart ? h('div', { class: 'ac-smart' }, smartWords, pause) : null;
  if (smartBox) holdHistory(smartBox, s.smart.enabled);
  const card = linkCard(app, 'aircon', 'Air con', 'half ac',
    h('div', { class: 'ac-temp' }, temp, cooler, goal, warmer), h('div', { class: 'ac-floors' }, floors.map((f) => f.el), mode), smartBox ? h('div', { class: 'ac-row' }, smartBox) : null);
  card.note.after(power);

  function update() {
    const { hass } = app;
    const bad = problem(hass, s.entity);
    const state = bad ? '' : ac().state;
    const running = !bad && state !== 'off';
    setText(temp, degrees(numberOf(hass, s.temperature)));
    setText(goal, bad ? '–' : running ? `${step.value() ?? '–'}°` : 'Off');
    setText(mode, running ? MODES[state] || '' : '');
    for (const b of [cooler, warmer]) setAttr(b, 'aria-disabled', !running || !app.connected || step.value() == null);
    setAttr(power, 'aria-disabled', Boolean(bad) || !app.connected);
    setAttr(power, 'aria-label', running || bad ? 'Turn off AC' : 'Turn on AC');
    setAttr(card.el, 'data-on', running);
    for (const f of floors) {
      const values = f.ids.map((id) => numberOf(hass, id)).filter((v) => v != null && v !== 0); // 0: a sensor that lost its value
      setText(f.el, `${f.name} ${degrees(values.length ? values.reduce((a, b) => a + b, 0) / values.length : null)}`);
    }
    setText(card.note, bad || '');
    if (smartBox) {
      const until = smartOn() ? pausedUntil() : null;
      // The box's outline shows Smart AC's state: green in control, amber paused.
      setAttr(smartBox, 'data-smart', !smartOn() ? 'off' : until ? 'paused' : 'on');
      setText(smartState, !smartOn() ? 'Off' : until ? `Paused until ${formatTime(until)}` : 'In control');
      setText(pause, until ? 'Resume' : 'Pause');
      pause.hidden = !smartOn();
      setAttr(pause, 'aria-disabled', !app.connected);
    }
  }
  return { el: card.el, update };
}

// ---- Lights

function lightsCard(app, settings) {
  if (!settings.lights) return unsetCard(app, 'lights', 'Lights', 'half');
  const tiles = settings.lights.map((t) => createTile(app, t, 'fav'));
  const card = linkCard(app, 'lights', 'Lights', 'half', h('div', { class: 'pair favs' }, tiles.map((t) => t.el)));
  return {
    el: card.el,
    update() { tiles.forEach((t) => t.update()); setText(card.note, statusText(app.hass, app.config.pages.lights?.status)); },
    hide() { tiles.forEach((t) => t.stop()); },
  };
}

// ---- Music

// The card is only there while something is actually playing. Paused or stopped, it goes.
function musicCard(app, settings) {
  const s = settings.music;
  if (!s) return unsetCard(app, 'music', 'Music', 'music');
  const isPlaying = (p) => !problem(app.hass, p.entity) && ['playing', 'buffering'].includes(app.hass.states[p.entity].state);
  const current = () => s.players.find(isPlaying) || null;
  const call = (player, action) => runFor(app, player.name, [{ action: `media_player.${action}`, target: { entity_id: player.entity } }]);
  const picture = h('img', { alt: '', hidden: '' });
  picture.addEventListener('error', () => { picture.hidden = true; });
  const line = h('div', { class: 'one-line' });
  const where = h('div', { class: 'one-line mute' });
  let busy = false;
  const play = pushButton({ class: 'play', 'aria-label': 'Pause' }, async () => {
    const now = current();
    if (busy || !now) return;
    busy = true;
    update();
    await call(now, 'media_pause');
    busy = false;
    update();
  }, solidIcon(PAUSE));
  const next = pushButton({ class: 'round disc', 'aria-label': 'Next' }, () => { const p = current(); if (p) call(p, 'media_next_track'); }, solidIcon(NEXT));
  const card = linkCard(app, 'music', 'Music', 'music');
  card.el.append(h('span', { class: 'art' }, icon(PAGES.find((p) => p.id === 'music').icon, 36), picture), h('div', { class: 'music-text' }, card.head, line, where), play, next);

  function update() {
    const { hass } = app;
    const now = current();
    card.el.hidden = !now;
    if (!now) return;
    const state = hass.states[now.entity];
    const title = [state.attributes.media_title, state.attributes.media_artist].filter(Boolean).join(', ');
    setText(line, busy ? 'Sending' : title || 'Playing');
    setText(where, now.name);
    const art = state.attributes.entity_picture;
    const url = art ? hass.hassUrl(art) : '';
    if (picture.dataset.url !== url) {
      picture.dataset.url = url;
      picture.hidden = !url;
      if (url) picture.src = url; else picture.removeAttribute('src');
    }
    setAttr(play, 'aria-disabled', busy || !app.connected);
    setAttr(next, 'aria-disabled', !app.connected);
  }
  card.el.hidden = true;
  return { el: card.el, update };
}

// ---- Calendar

// "Alex/Sam: Dinner" belongs to Alex and Sam. Anything else before a colon is part of the title.
// Without a colon, names at the very start still count (see below).
function splitEvent(summary, people) {
  const names = Object.keys(people);
  const m = /^([^:]+):\s*(.+)$/s.exec(summary || '');
  if (m) {
    if (/^(all|everyone|family)$/i.test(m[1].trim())) return { who: names, what: m[2] };
    const who = m[1].split(/[/,&+]/).map((part) => names.find((n) => n.toLowerCase() === part.trim().toLowerCase()));
    if (who.every(Boolean)) {
      // "Alex: Alex dentist" reads better as "Dentist".
      const again = who.length === 1 && m[2].toLowerCase().startsWith(`${who[0].toLowerCase()} `) && !/^\S+\s+(and|&|\+)\s/i.test(m[2]);
      const what = again ? m[2].slice(who[0].length + 1).trim() : m[2];
      return { who: [...new Set(who)], what: what.charAt(0).toUpperCase() + what.slice(1) };
    }
  }
  // Titles that start with names but no colon: "Alex - Team reveal" and "Alex/Sam – Training" lose the
  // names and the dash; "Sam swim meet" keeps its whole title. Only the people's own names count.
  if (names.length && summary) {
    const name = names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const lead = new RegExp(`^((?:${name})(?:\\s*(?:[/,&+]|\\band\\b)\\s*(?:${name}))*)(?:\\s*[-–—]\\s*|\\s+)(\\S.*)$`, 'is').exec(summary.trim());
    if (lead) {
      const who = lead[1].split(/\s*(?:[/,&+]|\band\b)\s*/i).map((part) => names.find((n) => n.toLowerCase() === part.toLowerCase()));
      if (who.every(Boolean)) {
        const dashed = /^\s*[-–—]/.test(summary.trim().slice(lead[1].length));
        const what = dashed ? lead[2] : summary.trim();
        return { who: [...new Set(who)], what: what.charAt(0).toUpperCase() + what.slice(1) };
      }
    }
  }
  return { who: [], what: summary || 'Untitled' };
}

// Midnight at the end of the 7 days from today (today and the next 6), as on the Calendar page's week.
function weekEnd(now = new Date()) { return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7); }

// Events that haven't finished, soonest first.
function upcoming(events, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return (events || []).map((e) => {
    const allDay = !String(e.start).includes('T');
    const start = allDay ? parseLocal(e.start) : new Date(e.start);
    const end = allDay ? parseLocal(e.end) : new Date(e.end);
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const away = Math.round((day - today) / DAY);
    return {
      summary: e.summary, start, end,
      day: away <= 0 ? 'Today' : away < 7 ? DAYS[start.getDay()] : `${DAYS[start.getDay()]} ${start.getDate()}`,
      time: allDay ? 'All day' : start <= now ? 'Now' : formatTime(start),
    };
  }).filter((e) => e.end > now).sort((a, b) => a.start - b.start);
}

// `extras` sit between the heading and the events (Home's notices).
function calendarCard(app, settings, extras = []) {
  const id = settings.calendar;
  if (!id) return unsetCard(app, 'calendar', 'Calendar', 'calendar');
  const people = app.config.people || {};
  const list = h('div', { class: 'events' });
  const card = linkCard(app, 'calendar', 'Calendar', 'calendar', ...extras, list);
  let events = null;
  let failed = false;
  let drawn = '';
  let seen;

  const poll = poller(app, async () => {
    try {
      const result = await app.hass.callService('calendar', 'get_events', { duration: { days: 8 } }, { entity_id: id }, false, true);
      events = result.response[id].events;
      failed = false;
    } catch { failed = true; }
    update();
    return !failed;
  }, 5 * 60000);

  function row(e) {
    const { who, what } = splitEvent(e.summary, people);
    const all = who.length > 2 && who.length === Object.keys(people).length;
    const chip = h('span', { class: 'who' }, all ? 'All' : who.length > 2 ? `${who[0]}\n+${who.length - 1}` : who.join('\n'));
    const part = 100 / who.length;
    if (all) chip.style.background = '#d5dee7';
    else if (who.length) chip.style.background = who.length === 1 ? people[who[0]] : `linear-gradient(${who.map((n, i) => `${people[n]} ${i * part}% ${(i + 1) * part}%`).join(',')})`;
    else chip.classList.add('none'); // keeps its place, so every event's name lines up
    if (who.length && !all) chip.style.color = inkFor(who, people);
    return h('div', { class: who.length ? 'event' : 'event nobody' }, h('span', { class: 'when' }, h('b', {}, e.day), h('span', { class: 'mute' }, e.time)), chip, h('span', { class: 'what' }, what));
  }

  function update() {
    // Ask again as soon as the calendar itself changes.
    const stamp = app.hass.states[id]?.last_updated;
    if (seen !== undefined && stamp !== seen) poll.now();
    seen = stamp ?? null;
    // Worked out again only when the events or the minute change, not on every screen update.
    const minute = Math.floor(Date.now() / 60000);
    if (events !== soonFor || minute !== soonAt) { soonFor = events; soonAt = minute; soon = upcoming(events).filter((e) => e.start < weekEnd()).slice(0, 12); }
    const next = soon;
    const key = JSON.stringify([events === null, failed, next.map((e) => [e.day, e.time, e.summary])]);
    if (key !== drawn) {
      drawn = key;
      setText(card.note, failed ? (events ? 'Not updating' : UNAVAILABLE) : '');
      list.replaceChildren(...(next.length ? next.map(row) : [h('p', { class: 'mute' }, events ? 'No events in the next 7 days' : failed ? '' : 'Loading')]));
      room = -1;
      fit();
    }
  }
  let soon = [];
  let soonFor;
  let soonAt = -1;
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => fit()).observe(list); // the card changing size

  // Only whole events show: any that would be cut off at the bottom are left out.
  let room = -1;
  function fit() {
    const height = list.clientHeight;
    if (height === room || !height) return;
    room = height;
    const rows = [...list.children];
    rows.forEach((r) => { r.hidden = false; });
    for (const r of rows) r.hidden = r.offsetTop + r.offsetHeight > height + 1;
  }
  return { el: card.el, update, show() { poll.start(); }, hide() { poll.stop(); } };
}

// ---- Front door

function doorCard(app, settings) {
  // Two pictures take turns: one shows while the other loads.
  let picture = h('img', { alt: '', draggable: 'false' });
  let loader = h('img', { alt: '', draggable: 'false' });
  const frame = h('span', { class: 'fill' });
  const note = h('span', { class: 'camera-note' }, settings.camera || settings.camera_card ? 'Loading' : 'Camera not set up');
  let taken = 0;
  let live = null; // the Home Assistant card showing the live video, while it shows

  // Live video comes from a Home Assistant card placed over the stills: its own picture card in live
  // view, or the card given by `camera_card` (such as a WebRTC camera card). It plays just as it would on
  // any Home Assistant dashboard. The stills carry on underneath until it's up, and if it can't be made.
  // Its sound is off; see `door_sound` below.
  const liveConfig = settings.camera_card ? { ...settings.camera_card, ...(settings.camera_card.type === 'custom:webrtc-camera' ? { muted: true } : {}) } : (settings.camera && settings.camera_live !== false ? {
    type: 'picture-entity', entity: settings.camera, camera_view: 'live', show_name: false, show_state: false,
    fit_mode: 'contain', tap_action: { action: 'none' }, hold_action: { action: 'none' },
  } : null);
  const liveBox = h('span', { class: 'camera-live' });
  let making = false;
  async function startLive() {
    if (!liveConfig || live || making) return;
    making = true;
    try {
      const helpers = await window.loadCardHelpers?.();
      if (!helpers || !shown || live) return;
      const el = helpers.createCardElement(liveConfig);
      el.hass = app.hass;
      live = el;
      liveBox.replaceChildren(el);
      poll.stop();
      taken = Date.now();
      update();
      setSound();
    } catch (err) {
      console.warn('Tablet Dashboard: camera card', err);
    } finally { making = false; }
  }
  function stopLive() {
    if (!live) return;
    liveBox.replaceChildren();
    live = null;
  }
  let shown = false;

  // The box takes the camera's own shape, so the picture fills it with no bars: `camera_ratio` if set,
  // else the shape of its pictures (remembered for next time), else 4:3 until the first one arrives.
  const camera = h('button', { class: 'camera', type: 'button', 'aria-label': 'Front door camera, open Cameras', onclick: () => app.open('cameras') }, frame, liveBox, note);
  const fixed = Number(settings.camera_ratio) || 0;
  const setRatio = (r) => setStyle(camera, 'aspectRatio', String(Math.round(r * 1000) / 1000));
  setRatio(fixed || Number(store.get('door-ratio', 0)) || 4 / 3);
  function shape(img) {
    if (fixed || !img.naturalWidth || !img.naturalHeight) return;
    const r = Math.min(2.4, Math.max(0.75, img.naturalWidth / img.naturalHeight));
    if (Math.abs(r - Number(camera.style.aspectRatio)) < 0.01) return;
    setRatio(r);
    store.set('door-ratio', String(Math.round(r * 1000) / 1000));
  }

  // A new still every few seconds, swapped in only once it has arrived.
  const poll = poller(app, async () => {
    const path = app.hass.states[settings.camera]?.attributes.entity_picture;
    let ok = false;
    if (path && !problem(app.hass, settings.camera)) {
      ok = await new Promise((done) => {
        const late = setTimeout(() => done(false), 15000);
        loader.onload = () => { clearTimeout(late); done(true); };
        loader.onerror = () => { clearTimeout(late); done(false); };
        loader.src = app.hass.hassUrl(`${path}${path.includes('?') ? '&' : '?'}time=${Date.now()}`);
      });
    }
    if (ok) { shape(loader); frame.replaceChildren(loader); [picture, loader] = [loader, picture]; taken = Date.now(); }
    update();
    return ok;
  }, (settings.camera_seconds ?? 10) * 1000, (settings.camera_seconds ?? 10) * 1000);

  // The alarm button shows only with `alarm: true`; it can stay off until the alarm is in use.
  const cams = app.config.pages.cameras || {};
  const alarm = settings.alarm === true ? (typeof cams.alarm === 'string' ? cams.alarm : cams.status?.type === 'alarm' ? cams.status.entity : null) : null;
  const alarmText = h('span', {});
  const alarmButton = h('button', { class: 'alarm', type: 'button', onclick: () => app.open('cameras') }, h('span', {}, 'Alarm'), alarmText);
  holdHistory(alarmButton, alarm);
  // No garage door button on Home: it is on the Cameras page (and the phone's More page).

  // When the doorbell rings or a person is seen at the door, the picture fills the screen for a minute.
  // `door_alert`: the sensors that do this; by default the doorbell (visitor) and person sensors of the
  // Cameras page's camera for this one. `door_alert: false` turns it off.
  const camEntry = asList(cams.cameras).find((c) => c?.entity === settings.camera);
  const alertIds = settings.door_alert === false ? [] : settings.door_alert ? asList(settings.door_alert)
    : asList(camEntry?.detect).filter((id) => /visitor|doorbell|person|ring/i.test(id));
  const alertMs = (Number(settings.door_alert_seconds) || 60) * 1000;
  let bigUntil = 0;
  const done = new Set(); // events already shown or closed: sensor and when it turned on
  const close = h('button', { class: 'door-close', type: 'button', onclick: (e) => { e.stopPropagation(); bigUntil = 0; soundUntil = 0; setSound(); update(); } }, 'Close');

  // The door's sound is off, and on only for `door_alert_seconds` after the doorbell is pressed, not when a
  // person is seen. `door_sound`: the doorbell sensors; by default those among the sensors above and the
  // Cameras page's. `door_sound: false` keeps it silent.
  const bellIds = settings.door_sound === false ? [] : settings.door_sound ? asList(settings.door_sound)
    : [...new Set([...asList(settings.door_alert || null), ...asList(camEntry?.detect)])]
      .filter((id) => /visitor|doorbell|(^|[._])ring/i.test(id) && !/person|people|vehicle|pet|animal|motion|package|parcel/i.test(id));
  let soundUntil = 0;
  let soundTimer = 0;
  let refused = null; // a video the browser wouldn't play with sound
  const rung = new Set();
  function setSound() {
    const on = shown && Date.now() < soundUntil;
    const video = camMedia(liveBox);
    if (video?.tagName === 'VIDEO' && refused !== video && video.muted === on) {
      video.muted = !on;
      // Some browsers stop a video that gets sound before anyone has touched the page: play it silently instead.
      if (on) video.play()?.catch((err) => { if (err?.name === 'NotAllowedError') { refused = video; video.muted = true; video.play()?.catch(() => {}); } });
    }
    // While it is on, look again often: the video may only just be starting, and the sound has to stop on time.
    if (on && !soundTimer) soundTimer = setInterval(setSound, 500);
    else if (!on) { clearInterval(soundTimer); soundTimer = 0; refused = null; }
  }
  function checkBell() {
    for (const id of bellIds) {
      const st = app.hass.states[id];
      if (st?.state !== 'on') continue;
      const at = Date.parse(st.last_changed) || 0;
      const mark = `${id}@${at}`;
      if (rung.has(mark) || Date.now() - at > alertMs || at - camHaStart(app.hass) < 120000) continue;
      if (rung.size > 50) rung.clear();
      rung.add(mark);
      soundUntil = at + alertMs;
      refused = null;
    }
    setSound();
  }
  function checkAlert() {
    for (const id of alertIds) {
      const st = app.hass.states[id];
      if (st?.state !== 'on') continue;
      const at = Date.parse(st.last_changed) || 0;
      const mark = `${id}@${at}`;
      if (done.has(mark) || Date.now() - at > alertMs || at - camHaStart(app.hass) < 120000) continue;
      done.add(mark);
      bigUntil = at + alertMs;
    }
    if (done.size > 50) done.clear();
  }

  function update() {
    if (live) { live.hass = app.hass; taken = Date.now(); }
    if (settings.camera || live) {
      const old = Date.now() - taken > 60000;
      note.hidden = !old;
      if (old) setText(note, taken ? `Picture from ${formatTime(new Date(taken))}` : problem(app.hass, settings.camera) || 'No picture yet');
    }
    checkAlert();
    checkBell();
    const big = shown && Date.now() < bigUntil;
    setAttr(card, 'data-big', big);
    close.hidden = !big;
    if (alarm) {
      setText(alarmText, STATUS.alarm(app.hass, { entity: alarm }));
      setAttr(alarmButton, 'data-alert', ['triggered', 'pending'].includes(app.hass.states[alarm]?.state));
    }
  }
  const card = h('section', { class: 'card door', 'aria-label': 'Front door', 'data-big': 'false' },
    camera, close, alarm ? h('div', { class: 'door-buttons' }, alarmButton) : null);
  close.hidden = true;
  return {
    el: card,
    update,
    show() { shown = true; if (settings.camera) poll.start(); startLive(); },
    hide() { shown = false; bigUntil = 0; soundUntil = 0; setSound(); poll.stop(); stopLive(); },
  };
}

// ---- Page

// Home is the summary of the whole house; each part opens its own page for more.
// Across the top: the time and weather, then Needs attention, which music shares while it plays.
// Left: people, the next 7 days and the front door. Right: the house picture, inside, air con and lights.
function homePage(app, page, settings) {
  const music = musicCard(app, settings);
  const top = nowCard(app, settings);
  const attention = attentionCard(app, settings, settings.music ? music : null);
  const people = peopleRow(app, settings.where || app.config.pages.calendar?.where);
  const house = housePanel(app, settings);
  const inside = insideCard(app, settings);
  const aircon = airconCard(app, settings);
  const lights = lightsCard(app, settings);
  const calendar = calendarCard(app, settings);
  const door = doorCard(app, settings);
  const parts = [top, attention, people, house, inside, aircon, lights, calendar, door];
  const el = h('section', { class: 'home', 'aria-label': page.name },
    h('div', { class: 'home-top' }, top.el, attention.el),
    h('div', { class: 'home-body' },
      h('div', { class: 'column' }, people.el, calendar.el, door.el),
      h('div', { class: 'column' }, house.el, inside.el, h('div', { class: 'halves' }, aircon.el, lights.el))),
    attention.sheet);
  return {
    el,
    update() {
      for (const p of parts) p.update();
    },
    show() { for (const p of parts) p.show?.(); },
    hide() { for (const p of parts) p.hide?.(); },
  };
}
