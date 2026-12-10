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

// "Today 29°", "Tomorrow 24°", or the first very hot day of the week ahead.
function outlookText(forecast, hot, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = (forecast || []).map((f) => {
    const date = new Date(f.datetime);
    return { away: Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()) - today) / DAY), weekday: date.getDay(), max: f.temperature };
  }).filter((d) => d.max != null && d.away < 7 && (d.away > 0 || (d.away === 0 && now.getHours() < 16)));
  const pick = days.find((d) => d.max >= hot) || days[0];
  if (!pick) return '';
  return `${pick.away === 0 ? 'Today' : pick.away === 1 ? 'Tomorrow' : LONG_DAYS[pick.weekday]} ${Math.round(pick.max)}°`;
}

const ROOM_TINTS = [[21, '#a9cdf5'], [21.7, '#bcdff3'], [23, '#cdebe4'], [26, '#ffd9a0'], [Infinity, '#ffb58a']];

function roomButton(app, room, aircon) {
  const temp = h('span', { class: 'room-temp' });
  const air = h('span', { class: 'room-air' });
  const el = h('button', { class: 'room', type: 'button', onclick: () => app.open('aircon') }, h('span', { class: 'room-name' }, room.name), h('span', { class: 'room-line' }, temp, air));
  holdHistory(el, room.temperature);
  return {
    el,
    update() {
      const { hass } = app;
      const t = room.temperature ? numberOf(hass, room.temperature) : null;
      setText(temp, t == null ? '' : degrees(t));
      setStyle(el, 'background', t == null ? 'var(--none)' : ROOM_TINTS.find(([below]) => t < below)[1]);
      setStyle(el, 'color', t == null ? 'var(--ink)' : '#162231');
      // No air moves when the system or the zone is off, wherever the damper sits.
      const off = [aircon, room.zone].some((id) => id && hass.states[id]?.state === 'off');
      const lost = [aircon, room.zone, room.damper].some((id) => id && problem(hass, id));
      const open = room.damper ? hass.states[room.damper]?.attributes.current_position : null;
      setText(air, lost ? '–' : off || open === 0 ? 'Off' : open == null ? '' : `${open}%`);
    },
  };
}

function housePanel(app, settings) {
  const scene = createScene(app, settings);
  const clock = h('h1', { class: 'clock' });
  const date = h('div', {});
  // The weather's own window, as its history only lists conditions.
  const weather = h('button', { class: 'weather-now fig', type: 'button', onclick: () => app.openHistory(settings.weather, 'info') });
  const outlook = h('div', {});
  const left = h('div', { class: 'scene-text left' }, clock, date);
  const advice = app.config.advice ? adviceLine(app, { cls: 'adv-pill' }) : null;
  const right = h('div', { class: 'scene-text right' }, weather, outlook);
  const rooms = { up: [], down: [] };
  for (const floor of ['up', 'down']) rooms[floor] = (settings.rooms?.[floor] || []).map((r) => roomButton(app, r, settings.aircon?.entity));
  const hasRooms = rooms.up.length + rooms.down.length > 0;

  const outside = h('button', { class: 'cover', type: 'button', 'aria-label': 'Open Energy', onclick: () => app.open('energy') });
  const roomSky = h('div', { class: 'fill' });
  const inside = h('div', { class: 'fill', hidden: '' }, roomSky,
    h('div', { class: 'rooms' }, svg('svg', { viewBox: '0 0 612 46', 'aria-hidden': 'true' }, svg('path', { d: 'M0 30 410 4 612 30V46H0Z', fill: '#1d2735' })),
      h('div', { class: 'floors' }, ['up', 'down'].filter((f) => rooms[f].length).map((f) => h('div', { class: 'floor' }, rooms[f].map((r) => r.el))))));
  const tabs = { out: h('button', { type: 'button', onclick: () => view('out') }, 'Energy'), in: h('button', { type: 'button', onclick: () => view('in') }, 'Rooms') };
  let showing = 'out';
  function view(id) {
    showing = id;
    scene.el.hidden = outside.hidden = id !== 'out';
    inside.hidden = id !== 'in';
    for (const [key, tab] of Object.entries(tabs)) setAttr(tab, 'aria-pressed', key === id);
    if (app.hass) update();
  }

  let forecast = null;
  const outlookPoll = poller(app, async () => {
    if (!settings.forecast) return true;
    const result = await app.hass.callService('weather', 'get_forecasts', { type: 'daily' }, { entity_id: settings.forecast }, false, true);
    forecast = result.response[settings.forecast].forecast;
    update();
    return true;
  }, 30 * 60000);

  function update() {
    const now = new Date();
    const look = scene.update();
    setText(clock, formatTime(now).slice(0, -3));
    setText(date, `${LONG_DAYS[now.getDay()]} ${now.getDate()} ${MONTHS[now.getMonth()]}`);
    setStyle(left, 'color', look.ink);
    setStyle(right, 'color', look.ink);
    const degreesNow = app.hass.states[settings.weather]?.attributes.temperature;
    const words = look.night && look.condition === 'sunny' ? 'clear' : WEATHER[look.condition]?.[1] || '';
    setText(weather, `${degreesNow == null ? '' : `${Math.round(degreesNow)}° `}${words}`);
    setText(outlook, outlookText(forecast, settings.hot_day ?? 35, now));
    advice?.update();
    if (showing === 'in') {
      setStyle(roomSky, 'background', scene.sky.style.background);
      for (const r of [...rooms.up, ...rooms.down]) r.update();
    }
  }
  view('out');
  return {
    el: h('section', { class: 'scene', 'aria-label': 'House' }, scene.el, outside, inside, left, right, advice?.el, hasRooms ? h('div', { class: 'tabs' }, Object.values(tabs)) : null),
    update,
    show() { scene.show(); outlookPoll.start(); },
    hide() { scene.hide(); outlookPoll.stop(); },
    idle() { view('out'); },
  };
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
  const pause = pushButton({ class: 'quick' }, () => runFor(app, 'Smart AC', asList(pausedUntil() ? s.smart.resume : s.smart.pause)));
  const power = pushButton({ class: 'quick' }, () => change({ action: ac().state === 'off' ? 'climate.turn_on' : 'climate.turn_off', target }));
  holdHistory(pause, s.smart?.enabled);
  holdHistory(power, s.entity);
  const card = linkCard(app, 'aircon', 'Air con', 'half',
    h('div', { class: 'ac-temp' }, temp, cooler, goal, warmer), h('div', { class: 'ac-floors' }, floors.map((f) => f.el), mode), h('div', { class: 'pair' }, s.smart ? pause : null, power));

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
    setText(power, running || bad ? 'Turn off' : 'Turn on');
    for (const f of floors) {
      const values = f.ids.map((id) => numberOf(hass, id)).filter((v) => v != null);
      setText(f.el, `${f.name} ${degrees(values.length ? values.reduce((a, b) => a + b, 0) / values.length : null)}`);
    }
    const until = s.smart && smartOn() ? pausedUntil() : null;
    setText(card.note, bad || (!s.smart ? '' : !smartOn() ? 'Smart AC off' : until ? `Paused until ${formatTime(until)}` : 'Smart AC on'));
    setText(pause, until ? 'Resume' : 'Pause');
    setAttr(pause, 'aria-pressed', Boolean(until));
    setAttr(pause, 'aria-disabled', !s.smart || !smartOn() || !app.connected);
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

// The card is only there while something is playing. It stays a moment between songs,
// and for a minute after Pause is tapped here, so that can be undone.
const BETWEEN_SONGS = 10000;
const AFTER_PAUSE = 60000;

function musicCard(app, settings) {
  const s = settings.music;
  if (!s) return unsetCard(app, 'music', 'Music', 'music');
  let last = null; // { player, until }: the one just playing
  let paused = null; // the same, after Pause was tapped here
  let timer = 0;
  function current() {
    const usable = (p) => !problem(app.hass, p.entity);
    const playing = s.players.find((p) => usable(p) && ['playing', 'buffering'].includes(app.hass.states[p.entity].state));
    const now = Date.now();
    if (playing) {
      last = { player: playing, until: now + BETWEEN_SONGS };
      return playing;
    }
    return [paused, last].find((held) => held && now < held.until && usable(held.player))?.player || null;
  }
  const call = (player, action, data) => runFor(app, player.name, [{ action: `media_player.${action}`, target: { entity_id: player.entity }, data }]);
  const picture = h('img', { alt: '', hidden: '' });
  picture.addEventListener('error', () => { picture.hidden = true; });
  const line = h('div', { class: 'one-line' });
  const where = h('div', { class: 'one-line mute' });
  const playIcon = solidIcon(PLAY);
  let busy = false;
  const play = pushButton({ class: 'play', 'aria-label': 'Play' }, async () => {
    if (busy) return;
    const now = current();
    busy = true;
    update();
    if (now) {
      const resume = app.hass.states[now.entity].state === 'paused';
      paused = resume ? null : { player: now, until: Date.now() + AFTER_PAUSE };
      if (!await call(now, resume ? 'media_play' : 'media_pause')) paused = null;
    }
    busy = false;
    update();
  }, playIcon);
  const next = pushButton({ class: 'round disc', 'aria-label': 'Next' }, () => call(current(), 'media_next_track'), solidIcon(NEXT));
  // Each speaker keeps its own waiting volume, in case the music moves before it is sent.
  const volumes = new Map(s.players.map((p) => [p.entity, createStepper({
    read: () => { const v = app.hass.states[p.entity]?.attributes.volume_level; return v == null ? null : Math.round(v * 100); },
    limits: () => [0, 100], send: (value) => call(p, 'volume_set', { volume_level: value / 100 }), changed: () => update(), wait: 500,
  })]));
  const volume = () => volumes.get(current()?.entity);
  const quieter = pushButton({ class: 'round', 'aria-label': 'Quieter' }, () => volume().press(-5), '−');
  const louder = pushButton({ class: 'round', 'aria-label': 'Louder' }, () => volume().press(5), '+');
  const card = linkCard(app, 'music', 'Music', 'music');
  card.el.append(h('span', { class: 'art' }, icon(PAGES.find((p) => p.id === 'music').icon, 36), picture), h('div', { class: 'music-text' }, card.head, line, where), play, next, quieter, louder);

  function update() {
    const { hass } = app;
    const now = current();
    clearTimeout(timer);
    card.el.hidden = !now;
    if (!now) return;
    const state = hass.states[now.entity];
    const playing = ['playing', 'buffering'].includes(state.state);
    // Look again when the time to stay runs out, as nothing else may change.
    if (!playing) timer = setTimeout(update, Math.max(...[paused, last].map((held) => (held?.until ?? 0) - Date.now()), 0) + 50);
    const title = state && [state.attributes.media_title, state.attributes.media_artist].filter(Boolean).join(', ');
    setText(line, busy ? 'Sending' : title || (playing ? 'Playing' : 'Paused'));
    const level = volume().value();
    setText(where, `${now.name}${level == null ? '' : `, volume ${level}`}${state.state === 'paused' ? ', paused' : ''}`);
    const art = state?.attributes.entity_picture;
    const url = art ? hass.hassUrl(art) : '';
    if (picture.dataset.url !== url) {
      picture.dataset.url = url;
      picture.hidden = !url;
      if (url) picture.src = url; else picture.removeAttribute('src');
    }
    setAttr(play, 'aria-label', playing ? 'Pause' : 'Play');
    setAttr(playIcon.firstChild, 'd', playing ? PAUSE : PLAY);
    setAttr(play, 'aria-disabled', busy || !app.connected);
    setAttr(next, 'aria-disabled', !app.connected || !playing);
    for (const b of [quieter, louder]) setAttr(b, 'aria-disabled', !app.connected || level == null);
  }
  card.el.hidden = true;
  return { el: card.el, update, hide() { clearTimeout(timer); } };
}

// ---- Calendar

// "Alex/Sam: Dinner" belongs to Alex and Sam. Anything else before a colon is part of the title.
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
  return { who: [], what: summary || 'Untitled' };
}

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

function calendarCard(app, settings) {
  const id = settings.calendar;
  if (!id) return unsetCard(app, 'calendar', 'Calendar', 'calendar');
  const people = app.config.people || {};
  const list = h('div', { class: 'events' });
  const card = linkCard(app, 'calendar', 'Calendar', 'calendar', list);
  let events = null;
  let failed = false;
  let drawn = '';
  let seen;

  const poll = poller(app, async () => {
    try {
      const result = await app.hass.callService('calendar', 'get_events', { duration: { days: 28 } }, { entity_id: id }, false, true);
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
    else chip.hidden = true;
    return h('div', { class: who.length ? 'event' : 'event nobody' }, h('span', { class: 'when' }, h('b', {}, e.day), h('span', { class: 'mute' }, e.time)), chip, h('span', { class: 'what' }, what));
  }

  function update() {
    // Ask again as soon as the calendar itself changes.
    const stamp = app.hass.states[id]?.last_updated;
    if (seen !== undefined && stamp !== seen) poll.now();
    seen = stamp ?? null;
    const next = upcoming(events).slice(0, 6);
    const key = JSON.stringify([events === null, failed, next.map((e) => [e.day, e.time, e.summary])]);
    if (key === drawn) return;
    drawn = key;
    setText(card.note, failed ? (events ? 'Not updating' : UNAVAILABLE) : '');
    list.replaceChildren(...(next.length ? next.map(row) : [h('p', { class: 'mute' }, events ? 'No events in the next 4 weeks' : failed ? '' : 'Loading')]));
  }
  return { el: card.el, update, show() { poll.start(); }, hide() { poll.stop(); } };
}

// ---- Front door

function doorCard(app, settings) {
  // Two pictures take turns: one shows while the other loads.
  let picture = h('img', { alt: '', draggable: 'false' });
  let loader = h('img', { alt: '', draggable: 'false' });
  const frame = h('span', { class: 'fill' });
  const note = h('span', { class: 'camera-note' }, settings.camera ? 'Loading' : 'Camera not set up');
  let taken = 0;
  let stream = null; // Home Assistant's own live video element, while it is showing

  // Live video where Home Assistant can supply it, which is smooth; the stills below are the fallback.
  async function startLive() {
    if (settings.camera_live === false || stream || !settings.camera) return;
    const ready = await Promise.race([customElements.whenDefined('ha-camera-stream').then(() => true), new Promise((r) => setTimeout(() => r(false), 4000))]);
    if (!ready || stream || !shown) return;
    const el = document.createElement('ha-camera-stream');
    el.className = 'fill';
    el.muted = true;
    el.controls = false;
    el.hass = app.hass;
    el.stateObj = app.hass.states[settings.camera];
    stream = el;
    poll.stop();
    frame.replaceChildren(el);
    taken = Date.now();
    update();
  }
  function stopLive() {
    if (!stream) return;
    stream.remove();
    stream = null;
  }
  let shown = false;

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
    if (ok) { frame.replaceChildren(loader); [picture, loader] = [loader, picture]; taken = Date.now(); }
    update();
    return ok;
  }, (settings.camera_seconds ?? 10) * 1000, (settings.camera_seconds ?? 10) * 1000);

  const alarm = app.config.pages.cameras?.status?.entity;
  const alarmText = h('span', {});
  const alarmButton = h('button', { class: 'alarm', type: 'button', onclick: () => app.open('cameras') }, h('span', {}, 'Alarm'), alarmText);
  holdHistory(alarmButton, alarm);
  const door = settings.door ? createTile(app, settings.door, 'fav') : null;

  function update() {
    if (stream) { stream.hass = app.hass; stream.stateObj = app.hass.states[settings.camera]; taken = Date.now(); }
    if (settings.camera) {
      const old = Date.now() - taken > 60000;
      note.hidden = !old;
      if (old) setText(note, taken ? `Picture from ${formatTime(new Date(taken))}` : problem(app.hass, settings.camera) || 'No picture yet');
    }
    door?.update();
    if (alarm) {
      setText(alarmText, STATUS.alarm(app.hass, { entity: alarm }));
      setAttr(alarmButton, 'data-alert', ['triggered', 'pending'].includes(app.hass.states[alarm]?.state));
    }
  }
  return {
    el: h('section', { class: 'card door', 'aria-label': 'Front door' },
      h('button', { class: 'camera', type: 'button', 'aria-label': 'Front door camera, open Cameras', onclick: () => app.open('cameras') }, frame, note),
      h('div', { class: 'door-buttons' }, door?.el, alarm ? alarmButton : null)),
    update,
    show() { shown = true; if (settings.camera) { poll.start(); startLive(); } },
    hide() { shown = false; poll.stop(); stopLive(); door?.stop(); },
  };
}

// ---- Page

function homePage(app, page, settings) {
  const house = housePanel(app, settings);
  const aircon = airconCard(app, settings);
  const lights = lightsCard(app, settings);
  const music = musicCard(app, settings);
  const calendar = calendarCard(app, settings);
  const door = doorCard(app, settings);
  const parts = [house, aircon, lights, music, calendar, door];
  return {
    el: h('section', { class: 'home', 'aria-label': page.name },
      h('div', { class: 'column' }, house.el, h('div', { class: 'halves' }, aircon.el, lights.el), music.el),
      h('div', { class: 'column' }, calendar.el, door.el)),
    update() { for (const p of parts) p.update(); },
    show() { for (const p of parts) p.show?.(); },
    hide() { for (const p of parts) p.hide?.(); },
    idle() { house.idle(); },
  };
}
