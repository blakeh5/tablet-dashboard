// Air con page: the air con itself and Smart AC on the left, then a card per floor (downstairs, then
// upstairs) with its plan, each room's airflow and its groups. Each part is its own card, so they can stack later.
// It uses Home's air con, rooms, plans and comfort settings unless the page gives its own.

const AIR_MODES = [['off', 'Off'], ['cool', 'Cool'], ['heat', 'Heat'], ['fan_only', 'Fan'], ['dry', 'Dry'], ['auto', 'Auto'], ['heat_cool', 'Auto']];
const AIR_DOING = { cool: 'Cooling', heat: 'Heating', fan_only: 'Fan only', dry: 'Drying', auto: 'Auto', heat_cool: 'Auto' };
const AIR_FANS = { low: 'Low', medium: 'Med', middle: 'Med', high: 'High', auto: 'Auto' };
const AIR_TIMERS = [['30 min', 30], ['1 hour', 60], ['2 hours', 120], ['3 hours', 180]];
const AIR_WAIT = 8000; // how long a change shows before giving way to what the device reports

// "7:01 PM" as Smart AC writes it, in the dashboard's own style.
const airClock = (text) => String(text || '').replace(/\s*([AP])M$/i, (m, x) => ` ${x.toLowerCase()}m`);

// A choice shows as made straight away, then gives way to the device once it agrees or the wait is over.
function airPending(changed) {
  let value = null;
  let was;
  let seen;
  let timer = 0;
  return {
    // The pressed value shows until Home Assistant reports it, reports something new, or the wait runs out.
    get: (real) => {
      seen = real;
      if (value != null && (value === real || real !== was)) { value = null; clearTimeout(timer); }
      return value ?? real;
    },
    set(v) {
      value = v;
      was = seen;
      clearTimeout(timer);
      timer = setTimeout(() => { value = null; changed(); }, AIR_WAIT);
      changed();
    },
  };
}

// A bar to drag or tap for an airflow percentage, in steps of 5. It is sent when the finger lifts.
// A drag bar from 0 to `max` in steps of `step`: a damper's airflow in %.
function airBar(app, label, { read, send, enabled, max = 100, step = 5, show = (v) => `${v}%`, off = 'Off', what = 'airflow' }) {
  const fill = h('i', {});
  const text = h('span', {});
  const el = h('div', { class: 'air-bar', role: 'slider', tabindex: '0', 'aria-label': `${label} ${what}`, 'aria-valuemin': '0', 'aria-valuemax': String(max) }, fill, text);
  let wanted = null;
  let timer = 0;
  let dragging = false;
  let start = null; // where the finger went down, to tell a drag along the bar from a scroll past it
  const at = (e) => {
    const box = el.getBoundingClientRect();
    return Math.max(0, Math.min(max, Math.round(((e.clientX - box.left) / box.width) * (max / step)) * step));
  };
  const hold = () => { clearTimeout(timer); timer = setTimeout(() => { wanted = null; update(); }, AIR_WAIT); };
  const go = () => { const v = wanted; hold(); send(v); update(); };
  el.addEventListener('pointerdown', (e) => {
    if (!enabled()) return;
    dragging = true;
    start = { x: e.clientX, y: e.clientY, along: false };
    clearTimeout(timer);
    wanted = at(e);
    haptic(app.host);
    update();
  });
  const drop = () => { dragging = false; start = null; wanted = null; update(); };
  el.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = Math.abs(e.clientX - start.x);
    const dy = Math.abs(e.clientY - start.y);
    // Up or down first: a scroll of the page, not a change. Nothing is sent.
    if (!start.along && dy > 10 && dy > dx) return drop();
    if (!start.along && dx > 6) { start.along = true; el.setPointerCapture?.(e.pointerId); }
    wanted = at(e);
    update();
  });
  el.addEventListener('pointerup', () => { if (dragging) { dragging = false; start = null; go(); } });
  el.addEventListener('pointercancel', drop);
  el.addEventListener('keydown', (e) => {
    const by = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[e.key];
    if (!by || !enabled()) return;
    e.preventDefault();
    wanted = Math.max(0, Math.min(max, (wanted ?? read() ?? 0) + by));
    clearTimeout(timer);
    timer = setTimeout(go, 900);
    update();
  });
  function update(word) {
    const value = wanted ?? read();
    setStyle(fill, 'width', `${((value ?? 0) / max) * 100}%`);
    setText(text, value === 0 ? off : (wanted == null && word) || (value == null ? '–' : show(value)));
    setAttr(el, 'aria-valuenow', value ?? 0);
    setAttr(el, 'aria-disabled', !enabled());
  }
  return { el, update, busy: () => wanted != null };
}

// A room's ceiling fan: its speed between a − and a + button, off at 0. It goes through Smart AC's own fan
// script (which turns a fan on, sets its direction and its speed), then marks the fan as set by hand, so
// Smart AC leaves it alone until it hands the fans back in the morning. Two quick taps send one change.
//   fan: { speed: input_number.x, room: master, manual: input_boolean.y, power: input_boolean.z }
function fanSteps(app, room) {
  const f = room.fan;
  const most = f.max ?? 6;
  const ok = () => app.connected && !problem(app.hass, f.speed);
  const step = createStepper({
    read: () => fanSpeed(app.hass, f),
    limits: () => [0, most],
    send: (speed) => {
      const steps = f.set ? asList(f.set).map((s) => ({ ...s, data: { ...(s.data || {}), speed } }))
        : [{ action: 'script.smart_ac_set_fan', data: { room: f.room, speed } }];
      if (f.manual) steps.push({ action: 'input_boolean.turn_on', target: { entity_id: f.manual } });
      return runFor(app, `${room.name} fan`, steps);
    },
    changed: () => update(), wait: 900,
  });
  // At either end a press does nothing, so a tap on − at off never sends.
  const press = (by) => {
    const v = step.value();
    if (!ok() || v == null || (by < 0 && v <= 0) || (by > 0 && v >= most)) return;
    haptic(app.host);
    step.press(by);
  };
  const text = h('span', { 'aria-live': 'polite' });
  const slower = pushButton({ class: 'fan-step', 'aria-label': `${room.name} fan slower` }, () => press(-1), '−');
  const faster = pushButton({ class: 'fan-step', 'aria-label': `${room.name} fan faster` }, () => press(1), '+');
  const el = h('div', { class: 'air-fan', role: 'group', 'aria-label': `${room.name} ceiling fan` }, slower, h('b', {}, fanIcon(), text), faster);
  function update() {
    const v = step.value();
    setText(text, v == null ? '–' : v === 0 ? 'Off' : String(v));
    setAttr(el, 'data-on', v > 0);
    setAttr(slower, 'aria-disabled', !ok() || v == null || v <= 0);
    setAttr(faster, 'aria-disabled', !ok() || v == null || v >= most);
  }
  return { el, update, byHand: () => Boolean(f.manual) && app.hass.states[f.manual]?.state === 'on' };
}

// Humidity worth a mention: outside the comfortable range, [low, high] in %, 30 to 60 unless set.
function humidNote(n, range) {
  if (n == null || !Number.isFinite(Number(n)) || n <= 0) return null;
  const [low, high] = Array.isArray(range) ? range : [30, 60];
  if (n > high) return { text: `Humid ${Math.round(n)}%`, tone: 'wet' };
  if (n < low) return { text: `Dry ${Math.round(n)}%`, tone: 'dry' };
  return null;
}

function airconPage(app, page, settings) {
  const home = app.config.pages.home || {};
  const homeAc = home.aircon || {};
  const entity = settings.entity || homeAc.entity;
  if (!entity) return basicPage(app, page, settings);
  const smart = settings.smart || homeAc.smart || null;
  const houseTemp = settings.temperature || homeAc.temperature;
  const outsideId = settings.outside || home.weather;
  const allRooms = settings.rooms || home.rooms || {};
  const plans = settings.plans || home.plans || {};
  const comfort = settings.comfort ?? home.comfort;
  const target = { entity_id: entity };
  const ac = () => app.hass.states[entity];
  const ready = () => app.connected && !problem(app.hass, entity);

  // ---- Smart AC
  const smartOn = () => Boolean(smart) && app.hass.states[smart.enabled]?.state === 'on';
  const pausedUntil = () => {
    const t = app.hass.states[smart?.paused_until]?.attributes.timestamp * 1000;
    return t > Date.now() ? new Date(t) : null;
  };
  // Dampers Smart AC is leaving alone because they were moved by hand. "Hand back now" does not clear these,
  // and neither do fans set by hand, so `resume_manual` (when set) has its own button.
  const damperHolds = () => asList(app.hass.states[smart?.control]?.attributes?.damper_holds).filter((x) => x?.zone);
  // Like Home: a change to the air con itself pauses Smart AC first. Rooms never do: Home Assistant
  // notices a room changed by hand and leaves just that room alone for a while.
  const change = (step) => runFor(app, 'Air con', [...(smartOn() ? asList(smart.pause) : []), step]);

  // ---- The air con
  const outside = h('span', { class: 'card-note' });
  const status = h('div', { class: 'air-status' });
  const house = historyTap(app, houseTemp, { class: 'air-house', 'aria-label': 'House temperature history' });
  const goal = historyTap(app, entity, { class: 'air-goal', 'aria-label': 'Air con history' });
  const step = createStepper({
    read: () => ac()?.attributes.temperature,
    limits: () => [ac()?.attributes.min_temp ?? 16, ac()?.attributes.max_temp ?? 30],
    send: (value) => change({ action: 'climate.set_temperature', target, data: { temperature: value } }),
    changed: () => update(), wait: 900,
  });
  const by = () => ac()?.attributes.target_temp_step || 1;
  const cooler = pushButton({ class: 'air-step', 'aria-label': 'Cooler' }, () => step.press(-by()), '−');
  const warmer = pushButton({ class: 'air-step', 'aria-label': 'Warmer' }, () => step.press(by()), '+');

  const mode = airPending(() => update());
  const fan = airPending(() => update());
  const modeBox = h('div', { class: 'air-btns air-three' });
  const fanBox = h('div', { class: 'air-btns air-four' });
  let modesDrawn = '';
  let fansDrawn = '';
  let modeButtons = [];
  let fanButtons = [];
  const setMode = (m) => {
    mode.set(m);
    change({ action: 'climate.set_hvac_mode', target, data: { hvac_mode: m } }).then((ok) => { if (ok && m === 'off') app.nightOff?.ask(); });
  };
  const setFan = (f) => {
    fan.set(f);
    change({ action: 'climate.set_fan_mode', target, data: { fan_mode: f } });
  };

  // The off timer: a Home Assistant timer that an automation of the house's own turns the air con off with.
  const timerId = settings.timer;
  const timerButtons = AIR_TIMERS.map(([name, minutes]) => pushButton({ 'data-minutes': minutes }, () => runFor(app, 'Off timer',
    [{ action: 'timer.start', target: { entity_id: timerId }, data: { duration: `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}:00` } }]), name));
  const timerText = h('span', {});
  const timerCancel = pushButton({}, () => runFor(app, 'Off timer', [{ action: 'timer.cancel', target: { entity_id: timerId } }]), 'Cancel');
  const timerRow = h('div', { class: 'air-timer', hidden: '' }, timerText, timerCancel);
  const timerBox = h('div', { class: 'air-btns air-four' }, timerButtons);
  const timerPart = timerId ? h('div', {}, h('p', { class: 'air-label' }, 'Turn off'), timerBox, timerRow) : null;
  if (timerId) holdHistory(timerRow, timerId);

  // A switch that turns Smart AC on or off altogether (its `enabled` entity).
  const smartPending = airPending(() => update());
  const smartSwitch = pushButton({ class: 'air-switch', role: 'switch', 'aria-label': 'Smart AC' }, () => {
    const on = smartPending.get(app.hass.states[smart.enabled]?.state) === 'on';
    smartPending.set(on ? 'off' : 'on');
    runFor(app, 'Smart AC', [{ action: on ? 'homeassistant.turn_off' : 'homeassistant.turn_on', target: { entity_id: smart.enabled } }]);
  }, h('i', {}));
  const smartTitle = h('b', {});
  // Pause, or once paused Hand back…, which opens what Smart AC would do before handing back.
  const smartButton = pushButton({ class: 'air-smart-small' }, () => (pausedUntil() && app.handback ? app.openHandback() : runFor(app, 'Smart AC', asList(pausedUntil() ? smart.resume : smart.pause))));
  const smartLine = h('p', {});
  // Set by hand: a small line, and a small Hand back button that opens what Smart AC would do (app.handback).
  const holdsText = h('span', {});
  const holdsButton = app.handback ? pushButton({ class: 'air-smart-small' }, () => app.openHandback(), 'Hand back…') : null;
  const holdsRow = h('div', { class: 'air-smart-holds', hidden: '' }, holdsText, holdsButton);
  // Why it wants what it wants: the line and a button open Smart AC thinking.
  const whyButton = app.thinking ? h('button', { type: 'button', class: 'air-why', 'aria-label': 'Why', onclick: () => app.openThinking() },
    svg('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'aria-hidden': 'true' },
      svg('circle', { cx: 12, cy: 12, r: 9.5 }), svg('path', { d: 'M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.3-1.2 1-1.2 1.8v.5' }), svg('circle', { cx: 12, cy: 17.2, r: 0.6, fill: 'currentColor' }))) : null;
  const smartText = app.thinking ? h('button', { type: 'button', class: 'air-smart-line', onclick: () => app.openThinking() }, smartLine) : smartLine;
  const smartBox = smart ? h('div', { class: 'air-smart' }, h('div', { class: 'air-smart-head' }, h('b', {}, 'Smart AC'), whyButton, smartSwitch), h('div', { class: 'air-smart-top' }, smartTitle, smartButton), smartText, holdsRow) : null;
  // Held off because the windows are probably open: a button to say they're shut.
  const shutButton = pushButton({ class: 'air-smart-small', hidden: '' }, () => runFor(app, 'Smart AC', [{ action: nightNow(app, smart?.plan)?.shut_action }]), 'Windows are shut');
  if (smart) { smartBox.append(shutButton); holdHistory(smartTitle.parentElement, smart.enabled); }

  const changedBy = h('p', { class: 'air-by', hidden: '' }); // who last changed the air con, from the Smart AC log

  const acCard = h('section', { class: 'card air-card air-ac', 'aria-label': 'Air con' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Air con'), outside),
    status, changedBy,
    h('div', { class: 'air-target' }, cooler, h('div', { class: 'air-goalbox' }, goal, house), warmer),
    h('div', {}, h('p', { class: 'air-label' }, 'Mode'), modeBox),
    h('div', {}, h('p', { class: 'air-label' }, 'Fan'), fanBox),
    timerPart, smartBox);

  // What Smart AC would do, from its plan sensor, in one line.
  function planLine(paused) {
    const attrs = app.hass.states[smart.plan]?.attributes;
    const plan = attrs?.plan;
    if (!plan) return '';
    const what = plan.mode === 'off' || !plan.mode ? 'the AC off'
      : plan.mode === 'cool' ? (plan.setpoint != null ? `to cool to ${plan.setpoint}°` : 'to cool')
        : plan.mode === 'heat' ? (plan.setpoint != null ? `to heat to ${plan.setpoint}°` : 'to heat') : `the AC on ${MODES[plan.mode] || plan.mode}`;
    const why = plan.reason ? `: ${plan.reason}` : '';
    const energy = attrs.energy;
    const battery = energy?.proj_pct != null ? `, with the battery at ${Math.round(energy.proj_pct)}% by ${energy.proj_at || 'sunset'}` : '';
    const tier = energy?.tier || plan.tier;
    // Some plans (a bedroom past its night limit) run even while Smart AC is paused.
    return `${paused ? ((plan.safety ?? plan.force) ? 'Even while paused, it wants' : 'When it takes over, it wants') : 'It wants'} ${what}${why}.${tier ? ` Energy is ${tier}${battery}.` : ''}`;
  }

  // ---- Rooms
  const floors = ['down', 'up'].filter((f) => allRooms[f]?.length);
  const rooms = floors.flatMap((f) => allRooms[f]);
  const zoneOff = (room) => {
    const zone = room.zone && app.hass.states[room.zone];
    if (zone) return zone.state === 'off';
    const pos = room.damper && app.hass.states[room.damper]?.attributes.current_position;
    return pos != null && pos === 0;
  };
  const tiles = rooms.map((room) => {
    const temp = historyTap(app, room.temperature, { class: 'air-room-temp', 'aria-label': `${room.name} temperature history` });
    const zonePending = airPending(() => update());
    const note = h('em', {});
    const bar = airBar(app, room.name, {
      read: () => app.hass.states[room.damper]?.attributes.current_position ?? null,
      enabled: () => Boolean(room.damper) && app.connected && !problem(app.hass, room.damper),
      // The bar is the room's on and off too: 0% turns its zone off, anything above turns it back on.
      send: (position) => {
        const zone = room.zone && app.hass.states[room.zone];
        const steps = [{ action: 'cover.set_cover_position', target: { entity_id: room.damper }, data: { position } }];
        if (zone && zone.state !== 'unavailable') {
          const isOff = zonePending.get(zone.state) === 'off';
          const on = (zone.attributes.hvac_modes || []).find((m) => m !== 'off') || 'fan_only';
          if (position === 0 && !isOff) { zonePending.set('off'); steps.push({ action: 'climate.set_hvac_mode', target: { entity_id: room.zone }, data: { hvac_mode: 'off' } }); }
          if (position > 0 && isOff) { zonePending.set(on); steps.unshift({ action: 'climate.set_hvac_mode', target: { entity_id: room.zone }, data: { hvac_mode: on } }); }
        }
        runFor(app, room.name, steps);
      },
    });
    const fan = room.fan ? fanSteps(app, room) : null;
    const el = h('div', { class: 'air-room' }, h('div', { class: 'air-room-top' }, h('b', {}, room.name), temp), bar.el, fan?.el, h('div', { class: 'air-room-foot' }, note));
    function update() {
      const { hass } = app;
      const t = roomTemperature(hass, room);
      const look = roomOutline(t, comfortBand(comfort));
      setText(temp, t != null ? `${t.toFixed(1)}°` : room.temperature ? (problem(hass, room.temperature) || 'No reading') : '');
      setAttr(temp, 'data-none', t == null);
      setStyle(el, 'boxShadow', look ? `inset 0 0 0 ${Math.max(2, look.width)}px ${look.colour}` : '');
      const zone = room.zone && hass.states[room.zone];
      const state = zone ? zonePending.get(zone.state) : null;
      const on = zone ? state !== 'off' : !zoneOff(room);
      setAttr(el, 'data-on', on);
      bar.update(on ? '' : 'Off');
      // Smart AC leaves a damper alone for a while once it has been changed by hand.
      let words = '';
      if (smart && smartOn()) {
        if (room.smart === false) words = 'Smart AC leaves it alone';
        else {
          const name = String(room.smart_name || room.name).toLowerCase();
          const held = asList(hass.states[smart.control]?.attributes.damper_holds).find((x) => String(x?.zone).toLowerCase() === name);
          if (held) words = `Yours until ${airClock(held.until)}`;
        }
      }
      if (fan) {
        fan.update();
        if (!words && fan.byHand()) words = 'Fan set by you';
      }
      setText(note, words);
    }
    return { room, el, update };
  });
  const tileOf = new Map(tiles.map((t) => [t.room, t]));
  const flash = (room) => {
    const tile = tileOf.get(room)?.el;
    if (!tile) return;
    tile.classList.remove('air-flash');
    void tile.offsetWidth;
    tile.classList.add('air-flash');
  };
  // ---- Floors: one card per floor, downstairs on the left, with its plan, its room tiles and its groups.
  // Tiles run left to right as the rooms sit on the plan, two to a row. A room's `tile: wide` takes a whole
  // row and `tile: left` or `tile: right` puts it in that column.
  const plansDrawn = [];
  const tileGrid = (list) => h('div', { class: 'air-grid' }, list.map((t) => {
    const cls = { wide: ' air-wide', left: ' air-left', right: ' air-right-col' }[t.room.tile] || '';
    if (cls) t.el.classList.add(cls.trim());
    return t.el;
  }));
  const across = (room) => {
    const shape = roomShape(room.plan);
    return shape ? shape.reduce((sum, [x]) => sum + x, 0) / shape.length : Infinity;
  };
  const tilesOn = (f) => tiles.filter((t) => allRooms[f].includes(t.room))
    .map((t, i) => [t, i]).sort(([a, i], [b, j]) => across(a.room) - across(b.room) || i - j).map(([t]) => t);

  // ---- Groups: cover groups that move several dampers at once. Each sits on the floor its rooms are on,
  // found from the group's dampers, or set with `floor: up` or `floor: down`.
  const groups = asList(settings.groups).map((g) => {
    const count = h('small', {});
    const bar = airBar(app, g.name, {
      read: () => app.hass.states[g.entity]?.attributes.current_position ?? null,
      enabled: () => app.connected && !problem(app.hass, g.entity),
      send: (position) => runFor(app, g.name, [{ action: 'cover.set_cover_position', target: { entity_id: g.entity }, data: { position } }]),
    });
    const el = h('div', { class: 'air-group' }, h('b', {}, g.name, count), bar.el);
    return {
      g,
      el,
      update() {
        const n = asList(app.hass.states[g.entity]?.attributes.entity_id).length;
        setText(count, n ? `${n} rooms` : '');
        bar.update();
      },
    };
  });
  const groupFloor = (g) => {
    if (floors.includes(g.floor)) return g.floor;
    const members = asList(app.hass?.states[g.entity]?.attributes.entity_id);
    const count = (f) => allRooms[f].filter((r) => r.damper && members.includes(r.damper)).length;
    return floors.reduce((best, f) => (count(f) > count(best) ? f : best), floors[0]);
  };
  const key = (cls, text) => h('span', { class: `key ${cls}` }, h('i', {}), text);
  const keys = h('span', { class: 'card-note air-keys' }, key('cool', 'Cooler'), key('comfy', 'On target'), key('warm', 'Warmer'), key('off', 'Off'));
  const floorCards = floors.map((f, i) => {
    const name = f === 'up' ? 'Upstairs' : 'Downstairs';
    const plan = createFloorPlan(app, name, allRooms[f], plans[f], { comfort, tap: flash, isOff: zoneOff });
    plansDrawn.push(plan);
    const groupBox = h('div', { class: 'air-grid' });
    const card = h('section', { class: 'card air-card air-floor', 'aria-label': name },
      h('div', { class: 'card-head' }, h('h2', {}, name), i === floors.length - 1 ? keys : h('span', { class: 'card-note' }, 'Drag a bar to set airflow')),
      h('div', { class: 'air-floor-plan' }, plan.el),
      tileGrid(tilesOn(f)),
      h('div', { class: 'air-floor-groups' }, h('p', { class: 'air-label' }, 'Groups'), groupBox));
    return { f, card, groupBox };
  });
  let groupsPlaced = '';
  function placeGroups() {
    const where = groups.map((x) => groupFloor(x.g));
    if (where.join() === groupsPlaced) return;
    groupsPlaced = where.join();
    for (const fc of floorCards) {
      const mine = groups.filter((x, i) => where[i] === fc.f).map((x) => x.el);
      fc.groupBox.replaceChildren(...mine);
      fc.groupBox.parentElement.hidden = !mine.length;
    }
  }

  function update() {
    const { hass } = app;
    const bad = problem(hass, entity);
    const real = bad ? 'off' : ac().state;
    const now = mode.get(real);
    const running = !bad && now !== 'off';
    const attrs = bad ? {} : ac().attributes;

    // Outside: a sensor's value, or a weather entity's temperature.
    const out = outsideId ? (outsideId.startsWith('weather.') ? hass.states[outsideId]?.attributes.temperature : numberOf(hass, outsideId)) : null;
    setText(outside, out == null || Number.isNaN(Number(out)) ? '' : `Outside ${Math.round(Number(out))}°`);
    const fanNow = fan.get(attrs.fan_mode);
    setText(status, bad || (!running ? 'Off' : `${AIR_DOING[now] || MODES[now] || now} to ${step.value() ?? '–'}°${fanNow ? `, fan ${(AIR_FANS[fanNow] === 'Med' ? 'medium' : (AIR_FANS[fanNow] || fanNow).toLowerCase())}` : ''}`));
    setAttr(status, 'data-running', running);
    const by = smart?.log ? lastChange(hass.states[smart.log]?.attributes) : '';
    changedBy.hidden = !by;
    setText(changedBy, by);
    setText(goal, bad ? '–' : `${step.value() ?? '–'}°`);
    setText(house, houseTemp ? `House ${degrees(numberOf(hass, houseTemp))}` : '');
    setAttr(acCard, 'data-off', !running);
    for (const b of [cooler, warmer]) setAttr(b, 'aria-disabled', !running || !ready() || step.value() == null);

    // Modes and fan speeds as the air con offers them.
    const has = attrs.hvac_modes || [];
    const offered = AIR_MODES.filter(([m]) => has.includes(m) && !(m === 'heat_cool' && has.includes('auto')));
    const modeKey = offered.map(([m]) => m).join();
    if (modeKey !== modesDrawn) {
      modesDrawn = modeKey;
      modeButtons = offered.map(([m, name]) => pushButton({ 'data-mode': m }, () => setMode(m), name));
      modeBox.replaceChildren(...modeButtons);
    }
    for (const b of modeButtons) {
      setAttr(b, 'aria-pressed', b.dataset.mode === now);
      setAttr(b, 'aria-disabled', !ready());
    }
    const fans = attrs.fan_modes || [];
    if (fans.join() !== fansDrawn) {
      fansDrawn = fans.join();
      fanButtons = fans.map((f) => pushButton({ 'data-fan': f, 'aria-label': `Fan ${f}` }, () => setFan(f), AIR_FANS[f] || f.charAt(0).toUpperCase() + f.slice(1)));
      fanBox.replaceChildren(...fanButtons);
      fanBox.hidden = !fans.length;
    }
    for (const b of fanButtons) {
      setAttr(b, 'aria-pressed', running && b.dataset.fan === fanNow);
      setAttr(b, 'aria-disabled', !running || !ready());
    }

    if (timerId) {
      const timer = hass.states[timerId];
      const ends = timer?.state === 'active' ? new Date(timer.attributes.finishes_at) : null;
      const set = ends && !Number.isNaN(ends.getTime());
      timerBox.hidden = Boolean(set);
      timerRow.hidden = !set;
      if (set) setText(timerText, `Turns off at ${formatTime(ends)}`);
      for (const b of timerButtons) setAttr(b, 'aria-disabled', !running || !app.connected || Boolean(problem(hass, timerId)));
      setAttr(timerCancel, 'aria-disabled', !app.connected);
    }

    if (smart) {
      const on = smartPending.get(hass.states[smart.enabled]?.state) === 'on';
      const until = on ? pausedUntil() : null;
      setAttr(smartBox, 'data-smart', !on ? 'off' : until ? 'paused' : 'on');
      setAttr(smartSwitch, 'aria-checked', on);
      setAttr(smartSwitch, 'aria-disabled', !app.connected || Boolean(problem(hass, smart.enabled)));
      const night = on ? nightNow(app, smart.plan) : null;
      const open = Boolean(until) && night?.windows === 'Open';
      shutButton.hidden = Boolean(until) || !windowsHold(night);
      setAttr(shutButton, 'aria-disabled', !app.connected);
      setText(smartTitle, !on ? 'Off' : until ? `${open ? 'Off' : 'Paused'} until ${formatTime(until)}` : 'In control');
      smartButton.hidden = !on;
      setText(smartButton, until ? (app.handback ? 'Hand back…' : 'Hand back now') : 'Pause');
      setAttr(smartButton, 'aria-disabled', !app.connected);
      setText(smartLine, on ? (open && !hass.states[smart.plan]?.attributes.plan.safety ? `Windows open. Only a bedroom at ${Number(night.safety_limit)}° or more is cooled.` : planLine(Boolean(until))) : 'The air con only changes when you change it.');
      const held = on ? (app.handback ? app.handback.heldNames() : damperHolds().map((x) => `${x.zone} damper`)) : [];
      holdsRow.hidden = !held.length;
      setText(holdsText, held.length ? `Set by you: ${held.join(', ')}` : '');
      // When paused the button above already opens Hand back.
      if (holdsButton) holdsButton.hidden = Boolean(until) || !smart.resume_manual;
    }

    placeGroups();
    tiles.forEach((t) => t.update());
    plansDrawn.forEach((p) => p.update());
    groups.forEach((g) => g.update());
  }

  return {
    el: h('section', { class: 'page air', 'data-floors': floorCards.length, 'aria-label': page.name }, acCard, ...floorCards.map((fc) => fc.card)),
    update,
    show() { plansDrawn.forEach((p) => p.show()); },
    hide() { plansDrawn.forEach((p) => p.hide()); },
  };
}
