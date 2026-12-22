// The phone layout: a top bar, one column of short cards that open for more, and five buttons along the bottom.
// It shows on a narrow screen. "Away" (Home Assistant reached through Nabu Casa or any address that isn't on
// the home network) puts the alarm and cameras first on Home, plays one camera at a time and keeps Music for home.

const PH_CHEV = 'M6 9l6 6 6-6';
const PH_MORE = 'M4 7h16M4 12h16M4 17h16';
const PH_PLAY = 'M8 5l11 7-11 7z';
const PH_LOCK = 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3';
const PH_CLOSE = 'M6 6l12 12M18 6 6 18';
const PH_SOLAR_FULL = 12; // kW that fills the Solar card
const PH_HOUSE_FULL = 8; // kW that fills the House and Grid cards
const PH_HOUR = 36e5;
const PH_BATTERY = 'M3 7h15v10H3zM21 10.5v3M7 10.5v3M10.5 10.5v3';

// Phone or tablet: the choice made on this device in Options, else the screen's width.
function layoutChoice(config) {
  const own = store.get('layout', 'auto');
  if (own === 'phone' || own === 'tablet') return own;
  const width = config.phone?.width ?? 700;
  return width > 0 && window.matchMedia?.(`(max-width: ${width - 0.02}px)`).matches ? 'phone' : 'tablet';
}

// Away unless the address is on the home network: a .local name, a private IP address, or one of `home_hosts`.
function phoneAway(config, host = location.hostname) {
  const name = String(host || '').toLowerCase().replace(/^\[|\]$/g, '');
  const list = (key) => asList(config.phone?.[key]).map((x) => String(x).toLowerCase());
  if (list('home_hosts').includes(name)) return false;
  if (list('away_hosts').includes(name) || name.endsWith('nabu.casa')) return true;
  const local = !name || name === 'localhost' || !name.includes('.') && !name.includes(':')
    || /\.(local|lan|home|internal|localdomain|home\.arpa)$/.test(name)
    // Private addresses: four numbers only (not a name like 10.example.com), and IPv6 only with colons.
    || /^\d+\.\d+\.\d+\.\d+$/.test(name) && /^(10\.|127\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(name)
    || name.includes(':') && /^(::1$|fe80:|fd|fc)/.test(name);
  return !local;
}

// ---- Small parts shared by the phone pages

function phCard(cls, ...children) { return h('section', { class: `ph-card ${cls}`.trim() }, ...children); }

function phHead(title, ...right) { return h('div', { class: 'ph-head' }, h('h2', {}, title), ...right); }

// A card whose top opens and closes the rest. Stays open or closed while the page is kept.
function phFold(cls, head, body, label = '') {
  const word = h('span', { class: 'ph-chev-word' }, label);
  const chev = h('span', { class: 'ph-chev' }, word, icon(PH_CHEV, 18));
  const top = h('button', { class: 'ph-fold-top', type: 'button', 'aria-expanded': 'false', onclick: () => set(top.getAttribute('aria-expanded') !== 'true') }, head, chev);
  const inner = h('div', { class: 'ph-fold-body', hidden: '' }, body);
  const el = phCard(`ph-fold ${cls}`, top, inner);
  function set(open) { setAttr(top, 'aria-expanded', open); inner.hidden = !open; }
  return { el, top, word, set, isOpen: () => !inner.hidden };
}

// A full-width button that goes to another page.
function phGo(app, id, text) { return h('button', { class: 'ph-btn ph-wide', type: 'button', onclick: () => app.open(id) }, text); }

// A pill for a state: tone good, warn, bad or plain, or an own colour.
function phPill(cls = '') { return h('span', { class: `ph-pill ${cls}`.trim() }); }
function paintPill(el, text, tone = 'plain', colour = '') {
  setText(el, text);
  el.hidden = !text;
  setAttr(el, 'data-tone', tone);
  setStyle(el, 'background', colour || '');
  setStyle(el, 'color', colour ? '#162231' : '');
}

// The person's own name in the calendar's people: the first word of their Home Assistant user name.
function phoneMe(app) {
  const first = String(app.hass?.user?.name || '').trim().split(/\s+/)[0].toLowerCase();
  return Object.keys(app.config.people || {}).find((n) => n.toLowerCase() === first) || null;
}

// "Everyone" or "Only me", kept on this device. Events with nobody's name on them stay either way.
function phWho(app) {
  const mine = () => store.get('phone.who', 'all') === 'me' && phoneMe(app);
  const buttons = [['all', 'Everyone'], ['me', 'Only me']].map(([id, name]) => ({ id, el: h('button', { type: 'button', onclick: () => { store.set('phone.who', id); app.update(); } }, name) }));
  const el = h('div', { class: 'ph-seg', role: 'group', 'aria-label': 'Whose events' }, buttons.map((b) => b.el));
  return {
    el,
    mine,
    keep: (events) => { const me = mine(); return me ? events.filter((e) => !e.who.length || e.who.includes(me)) : events; },
    update() {
      el.hidden = !phoneMe(app);
      for (const b of buttons) setAttr(b.el, 'aria-pressed', (mine() ? 'me' : 'all') === b.id);
    },
  };
}

// A round dot in the person's tablet colour with their initials; a shared event splits the dot.
function phDot(who, people) {
  const el = h('span', { class: 'ph-pd' });
  if (!who.length) { el.classList.add('none'); el.setAttribute('aria-hidden', 'true'); return el; } // an empty space, so the name stays in line
  const everyone = who.length > 2 && who.length === Object.keys(people).length;
  el.textContent = everyone ? 'All' : who.map((n) => n.charAt(0)).join('');
  const part = 100 / who.length;
  el.style.background = who.length === 1 ? people[who[0]] || NOBODY_BG
    : `linear-gradient(90deg,${who.map((n, i) => `${people[n] || NOBODY_BG} ${i * part}% ${(i + 1) * part}%`).join(',')})`;
  if (el.textContent.length > 2) el.classList.add('small');
  return el;
}

function phEvent(e, day, people, now = Date.now()) {
  const time = timeOn(e, day, 'lines');
  return h('div', { class: `ph-ev${e.end <= now && !e.allDay ? ' past' : ''}` },
    phDot(e.who, people),
    h('div', { class: 'ph-ev-what' }, h('b', {}, e.what), e.where ? h('small', {}, e.where) : null),
    h('div', { class: 'ph-ev-time' }, time));
}

// Events from now on, today and the next `days` days, kept fresh while the page is open.
function phEvents(app, days, onLoad) {
  const entity = app.config.pages.calendar?.entity || app.config.pages.calendar?.status?.entity || app.config.pages.home?.calendar;
  const holidays = app.config.pages.calendar?.holidays;
  let list = [];
  let failed = false;
  const poll = poller(app, async () => {
    if (!entity) return true;
    const from = addDays(new Date(), 0);
    const to = addDays(from, days + 1);
    try {
      const own = await loadEvents(app, entity, from, to);
      let extra = [];
      if (holidays?.entity) { try { extra = holidaysFrom(await loadEvents(app, holidays.entity, from, to), holidays.region); } catch { /* keep going without */ } }
      list = [...own, ...extra];
      failed = false;
    } catch (err) { console.warn('Tablet Dashboard:', err); failed = true; }
    onLoad();
    return !failed;
  }, 10 * 60000, 60000);
  return { entity, poll, list: () => list, failed: () => failed };
}

// Two taps: the first shows "Tap again", the second runs. Gives up after 4 seconds.
function phConfirm(label, run) {
  let asking = 0;
  let busy = false;
  const el = h('button', { class: 'ph-btn', type: 'button', onclick: tap });
  async function tap() {
    if (busy || el.getAttribute('aria-disabled') === 'true') return;
    if (!asking) { asking = setTimeout(() => { asking = 0; draw(); }, 4000); return draw(); }
    clearTimeout(asking);
    asking = 0;
    busy = true;
    draw();
    try { await run(); } finally { busy = false; draw(); }
  }
  function draw() {
    setText(el, busy ? 'Sending' : asking ? 'Tap again' : label());
    setAttr(el, 'data-asking', Boolean(asking));
  }
  return { el, update: draw, stop() { clearTimeout(asking); asking = 0; draw(); } };
}

// ---- Weather numbers shared by Home and the Weather page

function phWeatherIds(app) {
  const home = app.config.pages.home || {};
  const w = app.config.pages.weather || {};
  const nowId = w.weather || home.weather;
  const given = [w.weather, w.forecast, home.weather, home.forecast].filter(Boolean);
  const able = (bit) => [...given, ...given.map((id) => `${id}_hourly`)].find((id) => app.hass?.states[id]?.attributes.supported_features & bit);
  return {
    nowId,
    daily: () => w.forecast || home.forecast || able(1) || nowId,
    hourly: () => w.hourly || able(2) || nowId,
    hot: w.hot_day ?? home.hot_day ?? 35,
    chance: w.rain_chance ?? 30,
    chips: w.chips || [],
    radar: typeof w.radar === 'string' ? w.radar : null,
  };
}

function phWeatherData(app, onLoad) {
  const ids = phWeatherIds(app);
  let daily = [];
  let hourly = [];
  const get = async (id, type) => {
    const result = await app.hass.callService('weather', 'get_forecasts', { type }, { entity_id: id }, false, true);
    return result.response[id]?.forecast || [];
  };
  const dailyPoll = poller(app, async () => { if (!ids.nowId) return true; daily = await get(ids.daily(), 'daily'); onLoad(); return true; }, 30 * 60000, 60000);
  const hourlyPoll = poller(app, async () => { if (!ids.nowId) return true; hourly = await get(ids.hourly(), 'hourly'); onLoad(); return true; }, 30 * 60000, 5 * 60000);
  // Hourly temperatures as { at, t, r, c, night }, in time order.
  const hours = () => hourly.map((f) => ({ at: Date.parse(f.datetime), t: f.temperature ?? null, r: f.precipitation_probability ?? null, c: f.condition, night: f.is_daytime === false }))
    .filter((p) => Number.isFinite(p.at)).sort((a, b) => a.at - b.at);
  // The highest and lowest of the next 24 hours, with when.
  function range(from = Date.now(), span = 24 * PH_HOUR) {
    const inside = hours().filter((p) => p.t != null && p.at >= from - PH_HOUR && p.at <= from + span);
    if (!inside.length) return null;
    const top = inside.reduce((a, b) => (b.t > a.t ? b : a));
    const low = inside.reduce((a, b) => (b.t < a.t ? b : a));
    return { top, low };
  }
  return {
    ids, hours, range,
    days: () => forecastDays(daily, Date.now()),
    start() { dailyPoll.start(); hourlyPoll.start(); },
    stop() { dailyPoll.stop(); hourlyPoll.stop(); },
  };
}

const phTemp = (t) => (t == null ? '–' : `${Number(t).toFixed(1)}°`);
const phWhen = (at) => formatTime(new Date(at));

// ---- Movement from the cameras' detection sensors, today

function phMovement(app, cams, onChange) {
  let events = [];
  let loaded = 0;
  let askedFor = 0;
  const lastOn = {};
  const detects = cams.flatMap((cam) => asList(cam.detect).map((d) => (typeof d === 'string' ? { entity: d } : d)).map((d) => ({ ...d, cam })));
  const startOfDay = () => new Date(new Date().setHours(0, 0, 0, 0)).getTime();
  function add(d, at) {
    const kind = camKind(app.hass, d);
    const near = events.find((e) => e.cam === d.cam && Math.abs(e.at - at) < 60000);
    if (near) { if (near.kind === 'Movement' && kind !== 'Movement') near.kind = kind; return; }
    events.push({ cam: d.cam, kind, at });
  }
  const poll = poller(app, async () => {
    const ids = detects.map((d) => d.entity).filter((id) => app.hass.states[id]);
    if (!ids.length) return true;
    const from = startOfDay();
    const found = await app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date().toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false,
    });
    events = [];
    for (const d of detects) {
      for (const x of found[d.entity] || []) { const at = (x.lc ?? x.lu) * 1000; if (x.s === 'on' && at >= from) add(d, at); }
      const st = app.hass.states[d.entity];
      if (st?.state === 'on') lastOn[d.entity] = st.last_changed;
    }
    events.sort((a, b) => b.at - a.at);
    loaded = Date.now();
    onChange();
    return true;
  }, 15 * 60000, 60000);
  function watch() {
    let added = false;
    for (const d of detects) {
      const st = app.hass.states[d.entity];
      if (st?.state !== 'on' || lastOn[d.entity] === st.last_changed) continue;
      lastOn[d.entity] = st.last_changed;
      if (!loaded) continue;
      add(d, Date.parse(st.last_changed) || Date.now());
      added = true;
    }
    if (added) { events.sort((a, b) => b.at - a.at); onChange(); }
    // A new day: ask once for today's list (not on every update while that answer is on its way).
    const day = startOfDay();
    if (loaded && loaded < day && askedFor !== day) { askedFor = day; poll.now?.(); }
  }
  return { list: () => events, loaded: () => loaded, has: detects.length > 0, watch, start: () => poll.start(), stop: () => poll.stop() };
}

// Home's battery and grid figures: + into the battery or out to the grid, − the other way. Both show while
// both are flowing; otherwise only the one that is, and the battery when neither is.
function phFlowFigures(buy, sell, charge, discharge) {
  const signed = (into, out) => (into == null && out == null ? null : (into ?? 0) > 0.05 ? into : (out ?? 0) > 0.05 ? -out : 0);
  const battery = signed(charge, discharge);
  const grid = signed(sell, buy);
  const figure = (value, inTone) => ({
    tone: !value ? '' : value < 0 ? 'draw' : inTone,
    text: value == null ? '–' : !value ? '0 kW' : `${value > 0 ? '+' : '−'}${kw(Math.abs(value))}`,
  });
  return {
    battery: { ...figure(battery, 'charge'), show: Boolean(battery) || !grid },
    grid: { ...figure(grid, ''), show: Boolean(grid) },
  };
}

// ---- Home

// The alarm a phone page uses: the Cameras page's `alarm`, else its alarm status line.
function phCameraAlarm(camSettings) {
  const pick = camSettings.alarm || (camSettings.status?.type === 'alarm' && camSettings.status.entity);
  return typeof pick === 'string' ? pick : null;
}

// The alarm card: its state, Home, Away and Night (two taps each) and Disarm (two taps; Home Assistant's
// keypad when it needs a code). `extra` goes under it. Null with neither an alarm nor anything extra.
function phAlarmCard(app, alarm, extra = null) {
  if (!alarm && !extra) return null;
  const alarmState = phPill();
  const arm = (mode) => phConfirm(() => ALARM_TEXT[`armed_${mode}`] || mode, () => runFor(app, 'Alarm', [{ action: `alarm_control_panel.alarm_arm_${mode}`, target: { entity_id: alarm } }]));
  const arms = alarm ? ['home', 'away', 'night'].map((mode) => ({ mode, ...arm(mode) })) : [];
  const disarm = alarm ? phConfirm(() => 'Disarm', async () => {
    if (app.hass.states[alarm].attributes.code_format) return app.openHistory(alarm, 'info');
    await runFor(app, 'Alarm', [{ action: 'alarm_control_panel.alarm_disarm', target: { entity_id: alarm } }]);
  }) : null;
  if (alarm) holdHistory(alarmState, alarm);
  const el = phCard('ph-alarm',
    alarm ? phHead('Alarm', alarmState) : null,
    alarm ? h('div', { class: 'ph-g3 ph-arms' }, arms.map((b) => b.el)) : null,
    disarm ? h('div', { class: 'ph-disarm' }, disarm.el) : null,
    extra);
  return {
    el,
    update() {
      if (!alarm) return;
      const bad = problem(app.hass, alarm);
      const state = bad ? '' : app.hass.states[alarm].state;
      paintPill(alarmState, bad || ALARM_TEXT[state] || state, ['triggered', 'pending'].includes(state) ? 'bad' : state.startsWith('armed') ? 'warn' : 'plain');
      for (const b of arms) { b.update(); setAttr(b.el, 'aria-pressed', state === `armed_${b.mode}`); setAttr(b.el, 'aria-disabled', Boolean(bad) || !app.connected); }
      disarm.update();
      disarm.el.hidden = bad || state === 'disarmed';
      setAttr(disarm.el, 'aria-disabled', Boolean(bad) || !app.connected);
    },
    hide() { arms.forEach((b) => b.stop()); disarm?.stop(); },
  };
}

function phoneHome(app, page, settings) {
  const away = app.away;
  const people = app.config.people || {};
  const parts = [];
  const cards = [];

  // Needs attention first, while there is something in it (the owner's devices card goes last).
  const attention = phoneAttention(app, settings);
  cards.push(attention.el);
  parts.push(attention);

  // Away: the alarm, if it is set up, and a button for every camera.
  if (away) {
    const camSettings = app.config.pages.cameras || {};
    const cams = asList(camSettings.cameras).filter((c) => c?.entity);
    const camButtons = cams.map((cam) => h('button', { class: 'ph-btn ph-cam-go', type: 'button', onclick: () => app.openCamera(cam.entity) }, icon(PH_PLAY, 16), cam.name || cam.entity));
    const camFold = cams.length ? phFold('ph-camfold', h('span', { class: 'ph-fold-title' }, icon(CAM_PAGE_ICON, 20), 'Cameras'), h('div', { class: 'ph-g2' }, camButtons)) : null;
    if (camFold) camFold.el.classList.add('ph-inner');
    const card = phAlarmCard(app, phCameraAlarm(camSettings), camFold?.el);
    if (card) { cards.push(card.el); parts.push(card); }
  }

  // Air con: the target, what it is doing and the house temperature. Opens to each room.
  const ac = settings.aircon;
  if (ac) {
    const smart = phPill();
    const goal = h('span', { class: 'ph-big' });
    const doing = h('span', { class: 'ph-sum-text' });
    const rooms = ['up', 'down'].flatMap((f) => asList(settings.rooms?.[f])).filter((r) => r.temperature);
    const band = comfortBand(settings.comfort);
    const chips = rooms.map((room) => {
      const temp = h('em', {});
      const el = h('button', { class: 'ph-room', type: 'button', onclick: () => app.openHistory(room.temperature) }, room.name, temp);
      return { room, el, temp };
    });
    const fold = phFold('ph-ac',
      h('div', { class: 'ph-fold-main' }, h('div', { class: 'ph-head' }, h('h2', {}, 'Air con'), smart), h('div', { class: 'ph-sum' }, goal, doing)),
      h('div', {}, h('div', { class: 'ph-rooms' }, chips.map((c) => c.el)), phGo(app, 'aircon', 'Air con controls')), rooms.length ? 'Rooms' : '');
    cards.push(fold.el);
    parts.push({
      update() {
        const { hass } = app;
        const bad = problem(hass, ac.entity);
        const state = bad ? '' : hass.states[ac.entity].state;
        const running = !bad && state !== 'off';
        setText(goal, bad ? '–' : running ? `${hass.states[ac.entity].attributes.temperature ?? '–'}°` : 'Off');
        const house = numberOf(hass, ac.temperature);
        setText(doing, bad || [running ? AIR_DOING[state] || MODES[state] || '' : '', `house ${phTemp(house)}`].filter(Boolean).join(' · '));
        setAttr(fold.el, 'data-on', running);
        if (ac.smart) {
          const on = hass.states[ac.smart.enabled]?.state === 'on';
          const until = hass.states[ac.smart.paused_until]?.attributes.timestamp * 1000;
          const paused = on && until > Date.now();
          paintPill(smart, !on ? 'Smart AC off' : paused ? 'Smart AC paused' : 'Smart AC', !on ? 'plain' : paused ? 'warn' : 'good');
        } else smart.hidden = true;
        for (const c of chips) {
          const t = roomTemperature(hass, c.room);
          const look = roomOutline(t, band);
          setText(c.temp, t == null ? '–' : `${t.toFixed(1)}°`);
          setStyle(c.el, 'boxShadow', look ? `inset 0 0 0 ${look.width + 0.5}px ${look.colour}` : '');
        }
      },
    });
  }

  // Weather now, the top and low of the next 24 hours, and tomorrow when opened.
  const wx = phWeatherData(app, () => app.update());
  if (wx.ids.nowId) {
    const uv = phPill();
    const deg = h('span', { class: 'ph-big' });
    const words = h('span', { class: 'ph-sum-text' });
    const pic = h('span', { class: 'ph-wx-icon' });
    const range = h('div', { class: 'ph-range' });
    const tomorrow = h('div', {});
    const chips = h('div', { class: 'ph-chips' });
    const fold = phFold('ph-wx',
      h('div', { class: 'ph-fold-main' }, h('div', { class: 'ph-head' }, h('h2', {}, 'Weather'), uv), h('div', { class: 'ph-sum' }, pic, deg, words), range),
      h('div', {}, tomorrow, chips, phGo(app, 'weather', 'Weather page')));
    cards.push(fold.el);
    let drawn = '';
    parts.push({
      update() {
        const { hass } = app;
        const st = hass.states[wx.ids.nowId];
        const night = hass.states[app.config.sun || 'sun.sun']?.state === 'below_horizon';
        const r = wx.range();
        const days = wx.days();
        const next = days.find((d) => d.away === 1)?.f;
        const looks = wx.ids.chips.map((c) => [c, chipLook(hass, c)]).filter(([, look]) => look);
        const uvLook = looks.find(([c]) => c.kind === 'uv');
        const wet = humidNote(outsideHumidity(hass, app.config.pages?.home || {}), app.config.humidity_range);
        const condition = conditionNow(app, wx.ids.nowId);
        const key = JSON.stringify([wet, st?.state, condition, st?.attributes.temperature, night, r && [r.top.at, r.top.t, r.low.at, r.low.t], next, looks.map(([, l]) => l)]);
        if (key === drawn) return;
        drawn = key;
        pic.replaceChildren(wxIcon(condition, 34, night));
        setText(deg, phTemp(st?.attributes.temperature));
        words.replaceChildren(problem(hass, wx.ids.nowId) || wxWords(condition, night), ...(wet ? [h('span', { class: 'wx-humid', 'data-tone': wet.tone }, wet.text)] : []));
        if (uvLook) paintPill(uv, uvLook[1].text.replace(/^UV (\d+).*/, 'UV $1'), 'own', uvLook[1].colour); else uv.hidden = true;
        range.replaceChildren(...(r ? [
          h('span', {}, 'Top ', h('b', { class: r.top.t >= wx.ids.hot ? 'ph-hot' : '' }, phTemp(r.top.t)), ' ', h('span', { class: 'mute' }, phWhen(r.top.at))),
          h('span', {}, 'Low ', h('b', {}, phTemp(r.low.t)), ' ', h('span', { class: 'mute' }, phWhen(r.low.at))),
        ] : []));
        tomorrow.replaceChildren(...(next ? [h('b', {}, 'Tomorrow '), `${wxWords(next.condition).toLowerCase()}, top `, h('b', { class: next.temperature >= wx.ids.hot ? 'ph-hot' : '' }, phTemp(next.temperature)), next.templow != null ? `, low ${phTemp(next.templow)}` : ''] : []));
        chips.replaceChildren(...looks.map(([c, look]) => historyTap(app, c.entity, { class: 'ph-pill', 'data-tone': look.colour ? 'own' : 'plain', style: look.colour ? `background:${look.colour};color:#162231` : null }, look.text)));
      },
      show() { wx.start(); },
      hide() { wx.stop(); },
    });
  }

  // Energy: the advice, battery level and the three flows. Opens the Energy page.
  const energy = settings.energy;
  if (energy) {
    const advice = phPill();
    const bar = h('i', {});
    const pct = h('b', { class: 'ph-pct' });
    const meter = h('div', { class: 'ph-meter' }, bar);
    const figs = ['Solar', 'House', 'Battery', 'Grid'].map((name) => { const value = h('strong', {}); return { value, el: h('div', { class: 'ph-fig' }, h('b', {}, name), value) }; });
    const reason = h('div', { class: 'ph-note' });
    const el = h('button', { class: 'ph-card ph-energy', type: 'button', onclick: () => app.open('energy') },
      phHead('Energy', advice), h('div', { class: 'ph-meter-row' }, h('span', { class: 'ph-batt', role: 'img', 'aria-label': 'Battery' }, icon(PH_BATTERY, 22)), meter, pct),
      h('div', { class: 'ph-figs' }, figs.map((f) => f.el)), reason);
    cards.push(el);
    parts.push({
      update() {
        const { hass } = app;
        const level = numberOf(hass, energy.battery);
        bar.style.width = `${Math.max(0, Math.min(100, level ?? 0))}%`;
        setText(pct, level == null ? '–' : `${Math.round(level)}%`);
        const charge = kilowatts(hass, energy.charge);
        const discharge = kilowatts(hass, energy.discharge);
        const flow = (charge ?? 0) > 0.05 ? 'in' : (discharge ?? 0) > 0.05 ? 'out' : '';
        setAttr(meter, 'data-flow', flow);
        const buy = kilowatts(hass, energy.buy);
        const sell = kilowatts(hass, energy.sell);
        setText(figs[0].value, kw(kilowatts(hass, energy.solar)));
        setText(figs[1].value, kw(kilowatts(hass, energy.load)));
        const flows = phFlowFigures(buy, sell, charge, discharge);
        for (const [fig, now] of [[figs[2], flows.battery], [figs[3], flows.grid]]) {
          fig.el.hidden = !now.show;
          setText(fig.value, now.text);
          setAttr(fig.value, 'data-tone', now.tone);
        }
        if (app.config.advice) {
          const now = adviceNow(app);
          paintPill(advice, now.title, now.tone, now.colour);
          setText(reason, now.ok ? now.reason : '');
        } else { advice.hidden = true; setText(reason, ''); }
      },
    });
  }

  // People and where they are.
  const where = settings.where || app.config.pages.calendar?.where;
  if (where && Object.keys(where).length) {
    const list = Object.entries(where).map(([name, id]) => {
      const pic = h('img', { alt: '', hidden: '' });
      pic.addEventListener('error', () => { pic.hidden = true; });
      const face = h('i', {}, name.charAt(0), pic);
      face.style.background = people[name] || NOBODY_BG;
      face.style.color = people[name] ? inkOn(people[name]) : '#162231';
      const place = h('span', {});
      const el = h('button', { type: 'button', onclick: () => app.openHistory(id, 'info') }, face, h('b', {}, name), place);
      return { el, id, pic, place };
    });
    cards.push(phCard('ph-people', phHead('People'), h('div', { class: 'ph-ppl' }, list.map((p) => p.el))));
    parts.push({
      update() {
        for (const p of list) {
          setText(p.place, whereabouts(app.hass, p.id) || '–');
          const art = app.hass.states[p.id]?.attributes.entity_picture;
          const url = art ? app.hass.hassUrl(art) : '';
          if (p.pic.dataset.url !== url) { p.pic.dataset.url = url; p.pic.hidden = !url; if (url) p.pic.src = url; else p.pic.removeAttribute('src'); }
        }
      },
    });
  }

  // Today's next event, and all of today when opened.
  const cal = phEvents(app, 0, () => app.update());
  if (cal.entity) {
    const who = phWho(app);
    const next = h('div', {});
    const all = h('div', {});
    const title = h('h2', {});
    const fold = phFold('ph-today', h('div', { class: 'ph-fold-main' }, h('div', { class: 'ph-head' }, title), next), h('div', {}, all, phGo(app, 'calendar', 'Calendar')));
    const empty = h('button', { class: 'ph-card ph-today-empty', type: 'button', onclick: () => app.open('calendar') }, phHead('Today', h('small', {}, 'Calendar')), h('div', { class: 'mute' }));
    cards.push(fold.el, empty);
    let drawn = '';
    parts.push({
      update() {
        const day = addDays(new Date(), 0);
        const now = Date.now();
        const today = who.keep(eventsOn(cal.list(), day));
        const key = JSON.stringify([today.map((e) => [e.what, +e.start, +e.end, e.who]), Math.floor(now / 60000), who.mine(), cal.failed()]);
        if (key === drawn) return;
        drawn = key;
        const left = today.filter((e) => e.allDay || e.end > now);
        const soon = left.find((e) => !e.allDay) || left[0];
        fold.el.hidden = !soon;
        empty.hidden = Boolean(soon);
        setText(empty.lastChild, cal.failed() && !cal.list().length ? 'Calendar unavailable' : left.length < today.length ? 'Nothing more today.' : 'Nothing on today.');
        setText(title, who.mine() ? 'Today, just me' : 'Today');
        setText(fold.word, today.length > 1 ? `All ${today.length}` : '');
        next.replaceChildren(...(soon ? [phEvent(soon, day, people, now)] : []));
        all.replaceChildren(...today.map((e) => phEvent(e, day, people, now)));
      },
      show() { cal.poll.start(); },
      hide() { cal.poll.stop(); },
    });
  }

  // At home only: music, while something plays.
  if (!away && settings.music) {
    const music = musicCard(app, settings);
    music.el.classList.add('ph-music');
    cards.push(music.el);
    parts.push(music);
  }

  // Last, and only for the owner: low batteries and devices that have been offline a day.
  cards.push(attention.devices);

  return {
    el: h('section', { class: 'page ph-page ph-home', 'aria-label': page.name }, cards, attention.sheet),
    update() { for (const p of parts) p.update?.(); },
    show() { for (const p of parts) p.show?.(); },
    hide() { for (const p of parts) p.hide?.(); },
  };
}

const CAM_PAGE_ICON = 'M3 7h12v10H3zM15 11l6-4v10l-6-4';

// ---- Cameras: at home a live view and pictures of the rest; away, pictures that refresh and one live camera at a time.

function phoneCameras(app, page, settings) {
  const cams = asList(settings.cameras).filter((c) => c?.entity);
  const away = app.away;
  const seconds = away ? app.config.phone?.away_camera_seconds ?? 30 : settings.camera_seconds ?? 10;
  let picked = away ? null : cams[0]?.entity ?? null;
  let shown = false;
  let live = null; // { cam, view, flood }

  const viewerBox = h('div', { class: 'ph-viewer-box' });
  const viewerName = h('span', { class: 'ph-cam-name' });
  const closeLive = h('button', { class: 'ph-cam-close', type: 'button', 'aria-label': 'Stop the live view', onclick: () => pick(null) }, icon(PH_CLOSE, 22));
  const floodBox = h('span', {});
  const frameEl = h('div', { class: 'ph-cam-frame' }, viewerBox, viewerName, floodBox, away ? closeLive : null);
  const viewer = phCard('ph-viewer', frameEl);

  const thumbs = cams.map((cam) => {
    const img = h('img', { alt: '', draggable: 'false' });
    const note = h('span', { class: 'ph-cam-note', hidden: '' });
    const el = h('button', { class: 'ph-thumb', type: 'button', 'aria-label': `${cam.name || 'Camera'}, watch live`, onclick: () => pick(cam.entity) },
      img, h('span', { class: 'ph-cam-name' }, cam.name || ''), away ? h('span', { class: 'ph-cam-play' }, icon(PH_PLAY, 22)) : null, note);
    let taken = 0;
    const loader = h('img', { alt: '' });
    const poll = poller(app, async () => {
      const path = app.hass.states[cam.entity]?.attributes.entity_picture;
      if (!path || problem(app.hass, cam.entity)) { note.hidden = false; setText(note, problem(app.hass, cam.entity) || 'No picture'); return false; }
      const ok = await new Promise((done) => {
        const late = setTimeout(() => done(false), 15000);
        loader.onload = () => { clearTimeout(late); done(true); };
        loader.onerror = () => { clearTimeout(late); done(false); };
        loader.src = app.hass.hassUrl(`${path}${path.includes('?') ? '&' : '?'}time=${Date.now()}`);
      });
      if (ok) { img.src = loader.src; taken = Date.now(); }
      const old = !taken || Date.now() - taken > Math.max(60000, seconds * 3000);
      note.hidden = !old;
      if (old) setText(note, taken ? `Picture from ${formatTime(new Date(taken))}` : 'No picture yet');
      return ok;
    }, seconds * 1000, seconds * 1000);
    return { cam, el, poll };
  });

  function floodButton(cam) {
    let busy = false; // a second tap while the first is on its way would turn it straight back
    const el = h('button', { class: 'cam-flood ph-flood', type: 'button', 'aria-label': `${cam.name || 'Camera'} floodlight`, onclick: async () => {
      if (busy || !app.connected || problem(app.hass, cam.floodlight)) return;
      busy = true;
      const on = app.hass.states[cam.floodlight].state === 'on';
      try { await runFor(app, 'Floodlight', [{ action: `light.turn_${on ? 'off' : 'on'}`, target: { entity_id: cam.floodlight } }]); } finally { busy = false; }
    } }, icon(CAM_FLOOD, 24));
    holdHistory(el, cam.floodlight);
    return {
      el,
      update() {
        const bad = problem(app.hass, cam.floodlight);
        setAttr(el, 'aria-pressed', !bad && app.hass.states[cam.floodlight].state === 'on');
        setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
      },
    };
  }

  function pick(entity) {
    picked = entity;
    drawLive();
    if (entity) app.main.scrollTo?.({ top: 0, behavior: 'smooth' });
  }

  // The picked camera plays live; its picture leaves the grid.
  function drawLive() {
    const cam = cams.find((c) => c.entity === picked) || null;
    if (live?.cam !== cam) {
      live?.view.stop();
      live = null;
      if (cam) {
        const view = camView(app, cam, Math.min(seconds, 10), (shape) => setStyle(frameEl, 'aspectRatio', String(shape)), settings.player);
        const flood = cam.floodlight ? floodButton(cam) : null;
        live = { cam, view, flood };
        viewerBox.replaceChildren(view.el);
        floodBox.replaceChildren(...(flood ? [flood.el] : []));
        setText(viewerName, cam.name || '');
        if (shown) view.start();
      } else { viewerBox.replaceChildren(); floodBox.replaceChildren(); }
    }
    viewer.hidden = !cam;
    for (const t of thumbs) {
      const out = t.cam === cam;
      t.el.hidden = out;
      if (shown && !out) t.poll.start(); else t.poll.stop();
    }
    update();
  }

  // Movement today.
  const moves = phMovement(app, cams, () => drawLog());
  const logList = h('div', { class: 'ph-moves' });
  const log = phFold('ph-log', h('h2', {}, 'Movement today'), logList);
  if (away) log.set(true);
  log.el.hidden = !moves.has;
  let logKey = '';
  function drawLog() {
    const rows = moves.list().slice(0, 30);
    const key = JSON.stringify([moves.loaded() > 0, Math.floor(Date.now() / 60000), rows.map((e) => [e.cam.entity, e.kind, e.at])]); // the minute: the "ago" times move on
    if (key === logKey) return;
    logKey = key;
    setText(log.word, rows.length ? String(moves.list().length) : '');
    logList.replaceChildren(...(rows.length ? rows.map((e) => h('button', { class: 'ph-move', type: 'button', onclick: () => pick(e.cam.entity) },
      h('span', {}, h('b', {}, e.kind), ' ', h('span', { class: 'mute' }, e.cam.name || '')), h('span', { class: 'mute' }, camAgo(e.at))))
      : [h('div', { class: 'mute' }, moves.loaded() ? 'Nothing yet today' : 'Loading')]));
  }

  // The garage door, two taps.
  const doorTile = settings.door || app.config.pages.home?.door;
  const door = doorTile ? createTile(app, { confirm: true, ...doorTile }, 'fav') : null;
  const doorCard = door ? phCard('ph-door', door.el) : null;

  const note = away ? h('p', { class: 'ph-note' }, `Pictures refresh every ${seconds} seconds. Tap a camera to watch it live, one at a time.`) : null;

  // Motion on the floor plans, at the top while the alarm is armed.
  const alarmId = motionAlarm(settings);
  // The alarm at the top of the page, at home and away.
  const alarmCard = phAlarmCard(app, phCameraAlarm(settings));
  const motion = settings.motion ? createMotionPlans(app, settings.motion, { cls: 'ph-card ph-motion' }) : null;
  const motionEl = motion?.has ? motion.el : null;
  if (motionEl) motionEl.hidden = true;
  let motionOn = false;
  function drawMotion() {
    if (!motionEl) return;
    const want = motionWanted(app.hass, settings.motion, alarmId);
    if (want !== motionOn) { motionOn = want; motionEl.hidden = !want; if (want && shown) motion.show(); else motion.hide(); }
    if (want) motion.update();
  }
  const motionTick = motionEl ? poller(app, async () => { drawMotion(); return true; }, 30000) : null;

  function update() {
    live?.view.update();
    live?.flood?.update();
    door?.update();
    moves.watch();
    drawLog();
    drawMotion();
    alarmCard?.update();
  }

  return {
    el: h('section', { class: 'page ph-page ph-cams', 'aria-label': page.name },
      alarmCard?.el, motionEl,
      cams.length ? [note, viewer, h('div', { class: 'ph-thumbs' }, thumbs.map((t) => t.el)), log.el] : h('div', { class: 'ph-card mute' }, 'No cameras set up'),
      doorCard),
    update,
    show() { shown = true; live?.view.start(); drawLive(); moves.start(); drawLog(); if (motionOn) motion.show(); motionTick?.start(); },
    hide() { shown = false; live?.view.stop(); thumbs.forEach((t) => t.poll.stop()); moves.stop(); door?.stop(); alarmCard?.hide(); motion?.hide(); motionTick?.stop(); if (away) { picked = null; drawLive(); } },
    play(entity) { pick(entity); },
  };
}

// ---- Energy

// The lines between the Energy tiles: their height, one moving dot every so many pixels, and how fast
// the dots go. The lines are short, so the dots go far slower than on the tablet's house picture.
const PH_FLOW_H = 72;
const PH_DOT_GAP = 20;
const PH_PX_PER_KW = 6;

function phoneEnergy(app, page, settings) {
  const home = app.config.pages.home || {};
  const source = home.energy;
  if (!source) return basicPage(app, page, settings);
  const capacity = settings.battery_kwh;
  let today = null;
  let week = null;
  let weekFor = 0;
  let failed = false;
  let version = 0;

  const history = poller(app, async () => {
    const now = Date.now();
    const start = midnight(now);
    try {
      const [a, c] = await Promise.all([loadDay(app.hass, source, start, now), weekFor === start ? week : loadWeek(app.hass, source, now)]);
      [today, week, weekFor, failed] = [a, c, start, false];
    } catch (err) { console.warn('Tablet Dashboard:', err); failed = true; }
    version++;
    update();
    return !failed;
  }, SLOT);

  // The rest of today, worked out the same way as the tablet's Energy page.
  let ahead = { key: '', list: [] };
  function forecast() {
    const { hass } = app;
    const now = Date.now();
    const from = Math.floor(now / SLOT) * SLOT;
    const level = numberOf(hass, source.battery);
    const ids = settings.forecast || [];
    const sensor = hass.states[app.config.advice?.entity];
    const key = JSON.stringify([from, version, level == null ? null : Math.round(level), ids.map((id) => hass.states[id]?.last_updated)]);
    if (key === ahead.key && sensor === ahead.sensor) return ahead.list;
    const eight = [0, 1].map((d) => new Date(midnight(now, d)).setHours(8)).find((t) => t - now > 6 * PH_HOUR) ?? new Date(midnight(now, 1)).setHours(8);
    let list = week?.typical && capacity && level != null && ids.length
      ? project({ from, to: Math.max(eight, midnight(now, 1)), level, solarAt: solarForecast(hass, ids), typical: week.typical, capacity, reserve: settings.reserve_kwh ?? 0, standby: settings.standby_kw ?? 0.1 }) : [];
    const s = app.config.advice;
    const a = s && !problem(hass, s.entity) ? hass.states[s.entity].attributes : null;
    const series = a ? adviceSeries(a) : [];
    if (series.length >= 2) list = follow(list, [...series, ...adviceSeries({ forecast: a.later })], { level, now, capacity, reserve: settings.reserve_kwh ?? 0 });
    ahead = { key, sensor, list };
    return list;
  }

  // The advice, coloured by what it says.
  const adviceTitle = h('h2', {});
  const adviceWhy = h('div', {});
  const adviceCard = app.config.advice ? h('button', { class: 'ph-card ph-advice', type: 'button', onclick: () => app.openAdvice() },
    h('div', { class: 'ph-head' }, adviceTitle, h('span', { class: 'ph-pill' }, 'Advice')), adviceWhy) : null;
  if (adviceCard) holdHistory(adviceCard, app.config.advice.entity);
  const smartLink = app.thinking ? h('button', { class: 'ph-card ph-linkcard', type: 'button', onclick: () => app.openThinking() },
    h('b', {}, 'Smart AC and energy'), h('span', { class: 'mute' }, 'What it wants, today and what happened'), icon(ADVICE_CHEVRON, 22)) : null;

  // Solar, Battery, House and Grid, each filled left to right by how full it is.
  const tile = (name, id) => {
    const value = h('strong', {});
    const small = h('span', {});
    const el = historyTap(app, id, { class: 'ph-tile' }, h('b', {}, name), value, small);
    return { el, value, small };
  };
  const solar = tile('Solar', source.solar);
  const battery = tile('Battery', source.battery);
  const house = tile('House', source.load);
  const grid = tile('Grid', () => ((kilowatts(app.hass, source.sell) ?? 0) > 0.05 ? source.sell : source.buy));
  const gridDay = h('span', { hidden: '' });
  grid.el.append(gridDay);
  // Lines between them, as on the tablet's house picture: solar runs into the middle, then out to the house, battery and grid.
  const spokes = LINES.map((line) => {
    const [x, y] = { solar: ['30%', 0], battery: ['70%', 0], house: ['30%', PH_FLOW_H], grid: ['70%', PH_FLOW_H] }[line.id];
    const ends = line.id === 'solar' ? { x1: x, y1: y, x2: '50%', y2: PH_FLOW_H / 2 } : { x1: '50%', y1: PH_FLOW_H / 2, x2: x, y2: y };
    return { id: line.id, base: svg('line', { ...ends, class: 'ph-wire' }), flow: svg('line', { ...ends, class: 'flow ph-flow', stroke: line.colour }), seconds: 0 };
  });
  const flowLines = svg('svg', { class: 'ph-lines', 'aria-hidden': 'true' }, ...spokes.flatMap((s) => [s.base, s.flow]), svg('circle', { cx: '50%', cy: PH_FLOW_H / 2, r: 7, class: 'ph-hub' }));
  function drawFlows() {
    const now = energyNow(app.hass, source);
    for (const s of spokes) {
      const kw = now[s.id];
      const moving = kw != null && Math.abs(kw) >= 0.05;
      setStyle(s.base, 'opacity', moving ? 0.85 : 0.3);
      setAttr(s.flow, 'data-on', moving);
      if (!moving) { s.seconds = 0; continue; }
      const seconds = PH_DOT_GAP / Math.max(3, Math.min(40, Math.abs(kw) * PH_PX_PER_KW));
      if (!s.seconds || Math.abs(seconds / s.seconds - 1) > 0.1) {
        s.seconds = seconds;
        setStyle(s.flow, 'animationDuration', `${seconds.toFixed(3)}s`);
      }
      setStyle(s.flow, 'animationDirection', kw < 0 ? 'reverse' : 'normal');
    }
  }
  const fill = (t, pct, tone) => {
    const p = Math.max(0, Math.min(100, pct || 0)).toFixed(1);
    setStyle(t.el, 'background', tone ? `linear-gradient(90deg,var(--ph-fill-${tone}) ${p}%,var(--card) ${p}%)` : '');
  };

  // Today: battery %, solar and house kW. Solid is what happened, dotted the forecast.
  const chart = svg('svg', { class: 'ph-chart', viewBox: '0 0 340 156', role: 'img', 'aria-label': 'Battery, solar and house use today. Solid is recorded, dotted is the forecast.' });
  const chartNote = h('div', { class: 'ph-note' });
  const dot = (colour) => { const i = h('i', { class: 'ph-dot' }); i.style.background = colour; return i; };
  const chartCard = phCard('ph-today-chart', phHead('Today', h('small', { class: 'ph-keys' }, dot('var(--bat)'), 'battery %', dot('var(--solar)'), 'solar', dot('var(--low)'), 'house kW')), chart, chartNote);

  // Solar forecast: today and tomorrow, then the next days as bars.
  const fcTop = h('div', { class: 'ph-fc-top' });
  const fcBody = h('div', {});
  const fcFold = phFold('ph-fc', h('div', { class: 'ph-fold-main' }, h('h2', {}, 'Solar forecast'), fcTop), fcBody);
  fcFold.el.hidden = !(settings.forecast || []).length;

  let drawnChart = '';
  function drawChart() {
    const now = Date.now();
    const from = midnight(now);
    const to = midnight(now, 1);
    const past = today?.start === from ? today.slots : [];
    const next = forecast().filter((r) => r.at < to);
    const key = JSON.stringify([from, version, next.length, ahead.key, Math.floor(now / SLOT)]);
    if (key === drawnChart) return;
    drawnChart = key;
    const [W, top, bottom, left, right] = [340, 14, 128, 30, 312];
    const x = (t) => left + (right - left) * (t - from) / (to - from);
    const all = [...past.filter(Boolean), ...next];
    const most = Math.max(4, ...all.flatMap((r) => [r.solar ?? 0, r.load ?? 0]));
    const yk = (v) => bottom - (bottom - top) * v / most;
    const yp = (v) => bottom - (bottom - top) * v / 100;
    const before = past.map((r, i) => [from + (i + 0.5) * SLOT, r]).filter(([t]) => t <= now);
    const last = before.filter(([, r]) => r).pop();
    const after = next.length ? [...(last && next[0].at - last[0] < 4 * SLOT ? [last] : []), ...next.map((r) => [r.at + SLOT / 2, r])] : [];
    const line = (points, name, y) => {
      let d = '';
      let pen = false;
      for (const [t, r] of points) {
        const v = r?.[name];
        if (v == null) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v).toFixed(1)}`;
        pen = true;
      }
      return d;
    };
    const parts = [];
    for (const pct of [0, 50, 100]) {
      parts.push(svg('path', { d: `M${left} ${yp(pct).toFixed(1)}H${right}`, class: 'ph-grid' }));
      parts.push(svg('text', { x: left - 4, y: (yp(pct) + 4).toFixed(1), class: 'ph-axis', 'text-anchor': 'end' }, `${pct}%`));
      parts.push(svg('text', { x: right + 3, y: (yp(pct) + 4).toFixed(1), class: 'ph-axis' }, `${Math.round(most * pct / 100)}`));
    }
    for (const [name, y, colour, width] of [['solar', yk, 'var(--solar)', 2.5], ['load', yk, 'var(--low)', 2.5], ['battery', yp, 'var(--bat)', 3]]) {
      for (const [points, dash] of [[before, ''], [after, '2 6']]) {
        const d = line(points, name, y);
        if (d) parts.push(svg('path', { d, fill: 'none', 'stroke-width': width, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': dash || 'none', style: `stroke:${colour}` }));
      }
    }
    const nx = x(now);
    parts.push(svg('path', { d: `M${nx.toFixed(1)} ${top - 6}V${bottom}`, class: 'ph-now' }));
    parts.push(svg('text', { x: (nx + 4).toFixed(1), y: top - 2, class: 'ph-axis' }, 'now'));
    for (const hour of [0, 6, 12, 18, 24]) {
      const t = hour === 24 ? to : new Date(from).setHours(hour);
      parts.push(svg('text', { x: x(t).toFixed(1), y: 148, class: 'ph-axis', 'text-anchor': hour === 0 ? 'start' : hour === 24 ? 'end' : 'middle' }, shortHour(t)));
    }
    chart.replaceChildren(...parts);
    setText(chartNote, failed ? (all.length ? 'History not updating' : 'History unavailable') : all.length ? '' : today ? 'Nothing recorded' : 'Loading');
  }

  let drawnFc = '';
  function drawForecast() {
    const { hass } = app;
    const ids = settings.forecast || [];
    if (!ids.length) return;
    const now = Date.now();
    const days = ids.slice(0, 7).map((id, i) => ({ id, name: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAYS[new Date(midnight(now, i)).getDay()], value: round1(numberOf(hass, id)) }));
    const made = settings.solar_today ? round1(numberOf(hass, settings.solar_today)) : null;
    const key = JSON.stringify([days.map((d) => d.value), made]);
    if (key === drawnFc) return;
    drawnFc = key;
    const val = (d) => (d?.value == null ? '–' : `${Math.round(d.value)} kWh`);
    fcTop.replaceChildren(h('span', {}, 'Today ', h('b', {}, val(days[0]))), days[1] ? h('span', {}, 'Tomorrow ', h('b', {}, val(days[1]))) : null);
    const most = Math.max(60, ...days.map((d) => d.value ?? 0));
    fcBody.replaceChildren(
      made != null ? h('div', { class: 'ph-note' }, `${made.toFixed(1)} kWh made so far today.`) : null,
      ...days.map((d) => {
        const bar = h('i', {});
        const band = d.value == null ? null : bandOf(d.value);
        bar.style.width = `${d.value == null ? 0 : Math.max(2, d.value / most * 100).toFixed(1)}%`;
        if (band) bar.classList.add(`band-${band[1]}`);
        return historyTap(app, d.id, { class: 'ph-sb', 'aria-label': `${d.name}: ${val(d)}. Forecast history` }, h('b', {}, d.name), h('span', { class: 'ph-track' }, bar), h('em', {}, d.value == null ? '–' : String(Math.round(d.value))));
      }),
      h('div', { class: 'ph-note' }, 'kWh. Green over 40, yellow 20 to 40, orange under 20.'));
  }

  function update() {
    const { hass } = app;
    if (adviceCard) {
      const now = adviceNow(app);
      paintTone(adviceCard, now);
      setText(adviceTitle, now.title);
      setText(adviceWhy, now.ok ? now.reason : now.reason || '');
    }
    const sun = kilowatts(hass, source.solar);
    setText(solar.value, sun == null ? problem(hass, source.solar) || '–' : kw(sun));
    setText(solar.small, settings.solar_today && numberOf(hass, settings.solar_today) != null ? `${kwh(round1(numberOf(hass, settings.solar_today)))} so far` : '');
    fill(solar, (sun ?? 0) / PH_SOLAR_FULL * 100, 'good');
    const level = numberOf(hass, source.battery);
    const chargeNow = kilowatts(hass, source.charge);
    const dischargeNow = kilowatts(hass, source.discharge);
    const charge = chargeNow ?? 0;
    const discharge = dischargeNow ?? 0;
    setText(battery.value, level == null ? problem(hass, source.battery) || '–' : `${Math.round(level)}%`);
    setText(battery.small, chargeNow == null && dischargeNow == null ? '' : charge > 0.05 ? `Charging ${kw(charge)}` : discharge > 0.05 ? `Using ${kw(discharge)}` : 'Resting');
    fill(battery, level ?? 0, 'good');
    const load = kilowatts(hass, source.load);
    const acId = home.aircon?.entity;
    const acOn = acId && !problem(hass, acId) && hass.states[acId].state !== 'off';
    setText(house.value, load == null ? problem(hass, source.load) || '–' : kw(load));
    const used = numberOf(hass, settings.today?.house);
    setText(house.small, acOn ? `Air con ${(AIR_DOING[hass.states[acId].state] || 'on').toLowerCase()}` : used == null ? '' : `${kwh(round1(used))} today`);
    fill(house, (load ?? 0) / PH_HOUSE_FULL * 100, 'good');
    const buyNow = kilowatts(hass, source.buy);
    const sellNow = kilowatts(hass, source.sell);
    const gridLost = buyNow == null && sellNow == null;
    const buy = buyNow ?? 0;
    const sell = sellNow ?? 0;
    const selling = sell > 0.05;
    const buying = !selling && buy > 0.05;
    setText(grid.value, gridLost ? problem(hass, source.buy) || '–' : kw(selling ? sell : buying ? buy : 0));
    setText(grid.small, selling ? 'Selling to the grid' : buying ? 'Buying from the grid' : '');
    grid.small.hidden = !selling && !buying;
    const totals = gridToday(hass, settings.today);
    gridDay.hidden = !totals;
    setText(gridDay, totals);
    fill(grid, (selling ? sell : buy) / PH_HOUSE_FULL * 100, selling ? 'good' : buying ? 'low' : '');
    drawFlows();
    drawChart();
    drawForecast();
  }

  return {
    el: h('section', { class: 'page ph-page ph-energy-page', 'aria-label': page.name },
      adviceCard, h('div', { class: 'ph-flowgrid' }, h('div', { class: 'ph-g2' }, solar.el, battery.el), flowLines, h('div', { class: 'ph-g2' }, house.el, grid.el)), chartCard, fcFold.el, smartLink),
    update,
    show() { history.start(); },
    hide() { history.stop(); },
  };
}

// ---- Calendar: today and the next two weeks, as a list

function phoneCalendar(app, page, settings) {
  const people = app.config.people || {};
  const who = phWho(app);
  const list = h('div', {});
  const cal = phEvents(app, 14, () => app.update());
  if (!cal.entity) return basicPage(app, page, settings);
  let drawn = '';
  function update() {
    who.update();
    const now = Date.now();
    const start = addDays(new Date(), 0);
    const events = who.keep(cal.list());
    const key = JSON.stringify([events.map((e) => [e.what, +e.start, +e.end, e.who, e.where]), Math.floor(now / 60000), cal.failed()]);
    if (key === drawn) return;
    drawn = key;
    const out = [];
    for (let i = 0; i <= 14; i++) {
      const day = addDays(start, i);
      const on = eventsOn(events, day);
      if (!on.length && i > 1) continue;
      const name = i === 0 ? `Today, ${DAYS[day.getDay()]} ${day.getDate()}` : i === 1 ? `Tomorrow, ${DAYS[day.getDay()]} ${day.getDate()}` : `${DAYS[day.getDay()]} ${day.getDate()}`;
      out.push(h('div', { class: 'ph-dayh' }, name));
      out.push(...(on.length ? on.map((e) => phEvent(e, day, people, now)) : [h('div', { class: 'mute ph-nothing' }, 'Nothing on')]));
    }
    if (cal.failed() && !cal.list().length) out.unshift(h('div', { class: 'mute' }, 'Calendar unavailable'));
    list.replaceChildren(...out);
  }
  return {
    el: h('section', { class: 'page ph-page ph-cal', 'aria-label': page.name }, who.el, phCard('ph-cal-list', list)),
    update,
    show() { cal.poll.start(); },
    hide() { cal.poll.stop(); },
  };
}

// ---- Weather: now, the next 24 hours as a line that changes colour, and 7 days

function phoneWeather(app, page, settings) {
  const wx = phWeatherData(app, () => app.update());
  if (!wx.ids.nowId) return basicPage(app, page, settings);
  const sunId = app.config.sun || 'sun.sun';
  const big = h('div', { class: 'ph-big' });
  const words = h('b', {});
  const extra = h('div', { class: 'mute' });
  const pic = h('span', { class: 'ph-wx-icon big' });
  const topFig = h('div', { class: 'ph-fig' });
  const lowFig = h('div', { class: 'ph-fig' });
  const chips = h('div', { class: 'ph-chips' });
  const nowCard = phCard('ph-wx-now',
    h('div', { class: 'ph-row' }, pic, historyTap(app, wx.ids.nowId, { class: 'ph-big-tap' }, big), h('div', { class: 'ph-wx-words' }, words, extra)),
    h('div', { class: 'ph-g2' }, topFig, lowFig), chips);
  const chart = svg('svg', { class: 'ph-chart ph-wx-chart', viewBox: '0 0 340 172', role: 'img', 'aria-label': 'Temperature over the next 24 hours' });
  const chartNote = h('div', { class: 'ph-note', hidden: '' });
  const hoursCard = phCard('ph-wx-hours', phHead('Next 24 hours'), chart, chartNote);
  const dayList = h('div', {});
  const daysCard = phCard('ph-wx-days', phHead('7 days', h('small', {}, 'low · top')), dayList);
  const radar = wx.ids.radar ? h('button', { class: 'ph-btn ph-wide', type: 'button', onclick: () => app.openHistory(wx.ids.radar, 'info') }, 'Rain radar') : null;
  const station = app.station ? h('button', { class: 'ph-card ph-linkcard', type: 'button', onclick: () => app.openStation() },
    h('b', {}, 'Weather station'), h('span', { class: 'mute' }, 'Every reading, with the last 24 hours'), icon(ADVICE_CHEVRON, 22)) : null;

  // Colour by temperature: cool under 20, mild to 30, warm to the hot mark, hot above.
  const tone = (t) => (t >= wx.ids.hot ? 'var(--ph-hot)' : t >= 24 ? 'var(--ph-mild)' : t >= 20 ? 'var(--ph-mild)' : 'var(--ph-cool)');

  let drawn = '';
  function update() {
    const { hass } = app;
    const st = hass.states[wx.ids.nowId];
    const a = st?.attributes || {};
    const night = hass.states[sunId]?.state === 'below_horizon';
    const hours = wx.hours();
    const days = wx.days();
    const looks = wx.ids.chips.map((c) => [c, chipLook(hass, c)]).filter(([, look]) => look);
    const condition = conditionNow(app, wx.ids.nowId);
    const key = JSON.stringify([st?.state, condition, a.temperature, a.humidity, a.apparent_temperature, night, hours.length && [hours[0].at, hours.length], days.map((d) => d.f), looks.map(([, l]) => l), Math.floor(Date.now() / (15 * 60000))]);
    if (key === drawn) return;
    drawn = key;
    pic.replaceChildren(wxIcon(condition, 48, night));
    setText(big, phTemp(a.temperature));
    setText(words, problem(hass, wx.ids.nowId) || wxWords(condition, night));
    setText(extra, [a.apparent_temperature != null ? `Feels like ${Math.round(a.apparent_temperature)}°` : '', a.humidity != null ? `Humidity ${Math.round(a.humidity)}%` : ''].filter(Boolean).join(' · '));
    const r = wx.range();
    topFig.replaceChildren(h('b', {}, 'Top, next 24 h'), h('strong', { class: r && r.top.t >= wx.ids.hot ? 'ph-hot' : '' }, phTemp(r?.top.t)), h('span', { class: 'mute' }, r ? `about ${phWhen(r.top.at)}` : ''));
    lowFig.replaceChildren(h('b', {}, 'Low, next 24 h'), h('strong', {}, phTemp(r?.low.t)), h('span', { class: 'mute' }, r ? `about ${phWhen(r.low.at)}` : ''));
    chips.replaceChildren(...looks.map(([c, look]) => historyTap(app, c.entity, { class: 'ph-pill', 'data-tone': look.colour ? 'own' : 'plain', style: look.colour ? `background:${look.colour};color:#162231` : null }, look.text)));
    chips.hidden = !looks.length;
    drawHours(hours);
    drawDays(days, hours);
  }

  function drawHours(points) {
    const now = Date.now();
    const from = hourStart(now);
    const to = from + 24 * PH_HOUR;
    const inside = points.filter((p) => p.t != null && p.at >= from - 3 * PH_HOUR && p.at <= to + 3 * PH_HOUR);
    if (inside.filter((p) => p.at >= from && p.at <= to).length < 2) {
      chart.replaceChildren();
      setText(chartNote, points.length ? "The hourly forecast doesn't reach far enough" : 'Waiting for the hourly forecast');
      chartNote.hidden = false;
      return;
    }
    chartNote.hidden = true;
    const [top, bottom, left, right] = [44, 140, 30, 330];
    const temps = inside.map((p) => p.t);
    let lo = Math.floor(Math.min(...temps) - 1);
    let hi = Math.ceil(Math.max(...temps) + 1);
    if (hi - lo < 8) { const mid = (hi + lo) / 2; lo = Math.floor(mid - 4); hi = Math.ceil(mid + 4); }
    const x = (t) => left + (right - left) * (t - from) / (to - from);
    const y = (v) => bottom - (bottom - top) * (v - lo) / (hi - lo);
    const parts = [];
    for (let t = Math.ceil(lo / 5) * 5; t <= hi; t += 5) {
      parts.push(svg('path', { d: `M${left} ${y(t).toFixed(1)}H${right}`, class: 'ph-grid' }));
      parts.push(svg('text', { x: left - 5, y: (y(t) + 4).toFixed(1), class: 'ph-axis', 'text-anchor': 'end' }, `${t}°`));
    }
    // The line's colour follows the temperature: a gradient from top to bottom of the chart.
    const off = (t) => Math.max(0, Math.min(1, (hi - t) / (hi - lo))).toFixed(3);
    const hot = wx.ids.hot;
    parts.push(svg('defs', {}, svg('linearGradient', { id: 'ph-wx-line', gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: y(hi).toFixed(1), y2: y(lo).toFixed(1) },
      svg('stop', { offset: off(hot), 'stop-color': 'var(--ph-hot)' }), svg('stop', { offset: off(hot - 5), 'stop-color': 'var(--ph-mild)' }),
      svg('stop', { offset: off(24), 'stop-color': 'var(--ph-mild)' }), svg('stop', { offset: off(19), 'stop-color': 'var(--ph-cool)' }))));
    parts.push(svg('path', { class: 'ph-wx-line', d: smoothPath(inside.map((p) => [x(p.at), y(p.t)])) }));
    for (let k = 0; k <= 8; k++) {
      const at = from + k * 3 * PH_HOUR;
      const t = between(inside, at, 't');
      if (t == null) continue;
      const near = inside.reduce((best, p) => (!best || Math.abs(p.at - at) < Math.abs(best.at - at) ? p : best), null);
      const px = x(at);
      const anchor = k === 0 ? 'start' : k === 8 ? 'end' : 'middle';
      const art = svg('svg', { x: (px - 11 + (k === 0 ? 11 : k === 8 ? -11 : 0)).toFixed(1), y: 0, width: 22, height: 22, viewBox: '0 0 24 24' });
      art.innerHTML = WX_ART[wxArt(near.c, near.night)];
      parts.push(art);
      parts.push(svg('circle', { cx: px.toFixed(1), cy: y(t).toFixed(1), r: 3.5, class: 'ph-wx-dot', style: `stroke:${tone(t)}` }));
      parts.push(svg('text', { x: px.toFixed(1), y: (y(t) - 8).toFixed(1), class: 'ph-wx-temp', 'text-anchor': anchor }, `${Math.round(t)}°`));
      parts.push(svg('text', { x: px.toFixed(1), y: bottom + 16, class: 'ph-axis', 'text-anchor': anchor }, k === 0 ? 'Now' : wxHourName(at)));
      if (k < 8) {
        const chance = Math.max(0, ...inside.filter((p) => p.at >= at && p.at < at + 3 * PH_HOUR && p.r != null).map((p) => p.r));
        if (chance >= 10) parts.push(svg('text', { x: x(at + 1.5 * PH_HOUR).toFixed(1), y: bottom + 30, class: 'ph-axis ph-rain', 'text-anchor': 'middle' }, `${Math.round(chance)}%`));
      }
    }
    chart.replaceChildren(...parts);
  }

  // Each day's low (overnight, before midday) and top (in the day), with times from the hourly forecast where it reaches.
  function drawDays(days, hours) {
    if (!days.length) { dayList.replaceChildren(h('div', { class: 'mute' }, 'Waiting for the forecast')); return; }
    dayList.replaceChildren(...days.map((d, i) => {
      const start = d.start;
      const inDay = hours.filter((p) => p.t != null && p.at >= start && p.at < start + 24 * PH_HOUR);
      const morning = inDay.filter((p) => p.at < start + 12 * PH_HOUR);
      const day = inDay.filter((p) => p.at >= start + 6 * PH_HOUR && p.at <= start + 21 * PH_HOUR);
      const lowAt = morning.length >= 3 ? morning.reduce((a, b) => (b.t < a.t ? b : a)).at : null;
      const topAt = day.length >= 3 ? day.reduce((a, b) => (b.t > a.t ? b : a)).at : null;
      const f = d.f;
      const rain = f.precipitation_probability ?? null;
      return h('div', { class: 'ph-wd' },
        h('b', {}, i === 0 ? 'Today' : DAYS[new Date(start).getDay()]),
        wxIcon(f.condition, 26),
        h('div', { class: 'ph-wd-tt' },
          h('span', {}, h('b', {}, f.templow == null ? '–' : `${Math.round(f.templow)}°`), lowAt ? h('small', {}, ` ${phWhen(lowAt)}`) : null),
          h('span', {}, h('b', { class: f.temperature >= wx.ids.hot ? 'ph-hot' : '' }, f.temperature == null ? '–' : `${Math.round(f.temperature)}°`), topAt ? h('small', {}, ` ${phWhen(topAt)}`) : null),
          rain != null && rain >= 10 ? h('small', { class: 'ph-wd-rain' }, `${Math.round(rain)}% chance of rain`) : null));
    }));
  }

  return {
    el: h('section', { class: 'page ph-page ph-weather', 'aria-label': page.name }, nowCard, hoursCard, daysCard, radar, station),
    update,
    show() { wx.start(); },
    hide() { wx.stop(); },
  };
}

// ---- More: the other pages, and the garage door

function phoneMore(app, page) {
  const items = ['calendar', 'weather', 'lights', 'music'].map((id) => {
    const p = PHONE_PAGES.find((x) => x.id === id);
    const state = h('span', {});
    const el = h('button', { class: 'ph-more-item', type: 'button', onclick: () => { if (el.getAttribute('aria-disabled') !== 'true') app.open(id); } }, icon(p.icon, 26), h('b', {}, p.name), state);
    return { id, el, state };
  });
  const doorTile = app.config.pages.cameras?.door || app.config.pages.home?.door;
  const door = doorTile ? createTile(app, { confirm: true, ...doorTile }, 'fav') : null;
  return {
    el: h('section', { class: 'page ph-page ph-more', 'aria-label': page.name },
      h('div', { class: 'ph-g2' }, items.map((i) => i.el)),
      door ? phCard('ph-door', door.el) : null,
      h('p', { class: 'ph-note' }, `Hold the ${THEMES[app.theme]} button at the top for options. Version ${VERSION}.`)),
    update() {
      for (const i of items) {
        const off = i.id === 'music' && app.away;
        setAttr(i.el, 'aria-disabled', off);
        setText(i.state, off ? 'Only at home' : statusText(app.hass, app.config.pages[i.id]?.status) || '');
      }
      door?.update();
    },
    hide() { door?.stop(); },
  };
}

// ---- The phone app itself

const PHONE_PAGES = [
  { id: 'home', name: 'Home', build: phoneHome },
  { id: 'aircon', name: 'Air con', build: airconPage },
  { id: 'cameras', name: 'Cameras', build: phoneCameras },
  { id: 'energy', name: 'Energy', build: phoneEnergy },
  { id: 'more', name: 'More', icon: PH_MORE, build: phoneMore },
  { id: 'calendar', name: 'Calendar', build: phoneCalendar },
  { id: 'weather', name: 'Weather', build: phoneWeather },
  { id: 'lights', name: 'Lights', build: lightsPage },
  { id: 'music', name: 'Music', build: musicPage },
  { id: 'devices', name: 'Devices', build: devicesPage, allowed: devicesAllowed },
].map((p) => ({ ...p, icon: p.icon || PAGES.find((x) => x.id === p.id)?.icon }));
const PHONE_NAV = ['home', 'aircon', 'cameras', 'energy', 'more'];

class PhoneApp extends DashboardApp {
  draw() {
    this.away = phoneAway(this.config);
    this.title = h('h1', { class: 'ph-title' });
    const where = h('span', { class: 'ph-where', 'data-away': String(this.away), title: this.away ? 'Reached from outside the home network' : 'On the home network' }, h('i', {}), this.away ? 'Away' : 'Home');
    this.themeButton = h('button', { class: 'theme ph-theme', type: 'button', 'aria-label': 'Light, dark or auto. Hold for options.' });
    this.holdForOptions(this.themeButton);
    this.main = h('main', { class: 'ph-main' });
    this.nav = PHONE_NAV.map((id) => {
      const page = PHONE_PAGES.find((p) => p.id === id);
      const el = h('button', { class: 'ph-nav', type: 'button', onclick: () => { haptic(this.host); this.open(id); } }, icon(page.icon, 24), h('span', {}, page.name));
      return { page, el };
    });
    this.notice = h('div', { class: 'notice', role: 'status', hidden: '' }, 'No connection to Home Assistant. Showing the last known values.');
    this.toastEl = h('div', { class: 'toast', role: 'status', hidden: '' });
    this.options = this.drawOptions();
    this.advice = this.config.advice ? adviceSheet(this) : null;
    this.thinking = thinkingSheet(this);
    this.station = stationSheet(this);
    this.handback = handbackSheet(this);
    this.nightOff = nightOffSheet(this);
    this.stage = h('div', { class: 'stage', 'data-phone': '' },
      h('header', { class: 'ph-top' }, this.title, where, this.themeButton), this.main,
      h('nav', { class: 'ph-bar', 'aria-label': 'Pages' }, this.nav.map((n) => n.el)),
      this.notice, this.toastEl, this.advice?.el, this.thinking?.el, this.station?.el, this.handback?.el, this.nightOff?.el, this.options);
    this.root.append(h('style', {}, STYLE), this.stage);
    this.dropHold = watchHolds(this, this.root);
    this.main.addEventListener('click', (e) => {
      const button = e.target.closest?.('button');
      if (button && button.getAttribute('aria-disabled') !== 'true') haptic(this.host);
    });
  }

  update() {
    if (!this.hass) return;
    this.applyConnection();
    this.applyTheme();
    this.built[this.page]?.update();
    this.advice?.update();
    this.thinking?.update();
    this.station?.update();
    this.handback?.update();
  }

  // A phone stays on the page it was left on.
  touched() { clearTimeout(this.idleTimer); }

  // The phone's own size, no scaling.
  fit() {
    this.stage.style.width = '100%';
    this.stage.style.height = '100%';
    this.stage.style.transform = 'none';
  }

  open(id) {
    let page = PHONE_PAGES.find((p) => p.id === id) || PHONE_PAGES[0];
    if (page.allowed?.(this) === false) page = PHONE_PAGES[0];
    if (page.id === 'music' && this.away) { this.toast('Music is only at home'); return; }
    const changed = this.page !== page.id || !this.main.firstChild;
    if (changed) {
      if (this.page !== page.id) this.built[this.page]?.hide?.();
      this.built[page.id] ??= page.build(this, page, this.config.pages[page.id] || {});
      this.page = page.id;
      this.main.replaceChildren(this.built[page.id].el);
      this.main.scrollTop = 0;
      setText(this.title, page.name);
      setAttr(this.stage, 'data-page', page.id);
    }
    const tab = PHONE_NAV.includes(page.id) ? page.id : 'more';
    for (const n of this.nav) setAttr(n.el, 'aria-current', n.page.id === tab ? 'page' : 'false');
    this.update();
    if (changed) this.built[page.id].show?.();
  }

  // From the cameras list on Home: the Cameras page, with that camera live.
  openCamera(entity) {
    this.open('cameras');
    this.built.cameras?.play?.(entity);
  }
}
