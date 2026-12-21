// The Lights page: the front of the house on its picture, colours and looks, and every room.
const FRONT = { left_up: 'Left up', left_down: 'Left down', right_up: 'Right up', right_down: 'Right down', strip: 'LED strip', plants: 'Plants' };
const PILLARS = ['left_up', 'left_down', 'right_up', 'right_down'];
// Pillar colours cross over: left up matches right down, and left down matches right up.
const PAIRS = [['left_up', 'right_down'], ['left_down', 'right_up']];
// Where each light's button sits on the house picture.
const SPOTS = { left_up: [327, 525], left_down: [327, 645], right_up: [622, 517], right_down: [622, 640], strip: [1100, 520], plants: [1590, 858] };
const SWATCHES = { warm: ['Warm', '#ffd9a0'], white: ['White', '#f4f8ff'], red: ['Red', '#ff3b3b'], green: ['Green', '#1fdc74'], blue: ['Blue', '#3f8cff'], pink: ['Pink', '#ff5fc4'], purple: ['Purple', '#a565ff'] };
const WARM_KELVIN = 2700;
const GOLD = '#ff9a2e';

const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function frontControls(app, front) {
  const usable = (keys) => keys.map((k) => front[k]).filter((id) => id && !problem(app.hass, id));
  const isOn = (id) => app.hass.states[id]?.state === 'on';
  const power = (on, ids) => ({ action: `homeassistant.turn_${on ? 'on' : 'off'}`, target: { entity_id: ids } });
  // Warm uses the bulb's own warm white where it has one.
  const paint = (ids, hex) => {
    const warm = hex === SWATCHES.warm[1];
    const white = warm ? ids.filter((id) => app.hass.states[id].attributes.supported_color_modes?.includes('color_temp')) : [];
    const rest = ids.filter((id) => !white.includes(id));
    return [
      white.length ? { action: 'light.turn_on', target: { entity_id: white }, data: { color_temp_kelvin: WARM_KELVIN } } : null,
      rest.length ? { action: 'light.turn_on', target: { entity_id: rest }, data: { rgb_color: rgbOf(hex) } } : null,
    ].filter(Boolean);
  };
  // Nothing is sent when none of the lights can be reached.
  const run = async (name, steps) => {
    if (!steps.length) return app.toast(`${name} is unavailable`);
    await runFor(app, name, steps);
  };
  return { usable, isOn, power, paint, run };
}

function toggleButton(cls, label, onclick) {
  const state = h('span', { class: 'tile-state' });
  const el = pushButton({ class: cls }, onclick, h('span', { class: 'tile-name' }, label), state);
  return { el, state };
}

// The house picture with a button on each front light.
function lightsScene(app, home, front) {
  const scene = createScene(app, { weather: home.weather, rain: home.rain, pictures: home.pictures, front_lights: front });
  const { isOn, power, run } = frontControls(app, front);
  const spots = Object.entries(SPOTS).filter(([key]) => front[key]).map(([key, [x, y]]) => {
    const dot = h('span', { class: 'dot' });
    const el = pushButton({ class: 'spot', 'aria-label': FRONT[key] }, () => run(FRONT[key], problem(app.hass, front[key]) ? [] : [power(!isOn(front[key]), [front[key]])]), dot);
    el.style.left = `${x / PICTURE.width * 100}%`;
    el.style.top = `${y / PICTURE.height * 100}%`;
    holdHistory(el, front[key]);
    return { key, el, dot };
  });
  scene.house.append(...spots.map((s) => s.el));
  const title = h('h1', { class: 'scene-title' }, 'Lights');
  return {
    el: h('section', { class: 'scene lights-scene', 'aria-label': 'Front lights' }, scene.el, title),
    update() {
      setStyle(title, 'color', scene.update().ink);
      for (const { key, el, dot } of spots) {
        const id = front[key];
        const bad = problem(app.hass, id);
        const on = !bad && isOn(id);
        setAttr(el, 'aria-pressed', on);
        setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
        setStyle(dot, 'background', on ? (key === 'plants' ? '#ffe08a' : lightColour(app.hass, id)) : 'transparent');
      }
    },
    show() { scene.show(); },
    hide() { scene.hide(); },
  };
}

// Ready-made looks, colour dots and the three front switches.
function frontCard(app, front) {
  const { usable, isOn, power, paint, run } = frontControls(app, front);
  const all = Object.keys(FRONT);
  const pillars = PILLARS.filter((k) => front[k]);
  const dimmers = (keys) => usable(keys).filter((id) => id.startsWith('light.'));
  const pair = (a, b) => PAIRS.flatMap((keys, i) => (dimmers(keys).length ? paint(dimmers(keys), [a, b][i]) : []));
  const looks = [
    ['Front on', () => [...paint(dimmers([...PILLARS, 'strip']), SWATCHES.warm[1]), ...(usable(['plants']).length ? [power(true, usable(['plants']))] : [])]],
    ['Green, gold', () => pair(SWATCHES.green[1], GOLD)],
    ['Christmas', () => pair(SWATCHES.red[1], SWATCHES.green[1])],
    ['Front off', () => (usable(all).length ? [power(false, usable(all))] : [])],
  ].map(([name, steps]) => pushButton({ class: 'quick look' }, () => run(name, steps()), name));

  let target = pillars.length ? 'pillars' : 'strip';
  const targets = () => (target === 'pillars' ? PILLARS : ['strip']);
  const tabs = [['pillars', 'Pillars', pillars.length], ['strip', 'LED strip', front.strip]].filter((t) => t[2])
    .map(([id, name]) => ({ id, el: pushButton({}, () => { target = id; update(); }, name) }));
  const colours = Object.values(SWATCHES).map(([name, hex]) => {
    const el = pushButton({ class: 'swatch', 'aria-label': name }, () => run(name, dimmers(targets()).length ? paint(dimmers(targets()), hex) : []));
    el.style.background = hex;
    return { hex, el };
  });

  const switches = [['Pillars', PILLARS], ['Plants', ['plants']], ['LED strip', ['strip']]].filter(([, keys]) => keys.some((k) => front[k])).map(([name, keys]) => {
    const button = toggleButton('fav', name, () => run(name, usable(keys).length ? [power(!usable(keys).some(isOn), usable(keys))] : []));
    // The pillars are four lights, so their histories are on the buttons on the picture.
    if (keys.length === 1) holdHistory(button.el, front[keys[0]]);
    return { ...button, keys };
  });

  // A colour is marked when every lamp it applies to is showing it.
  function showing(id, hex) {
    const { state, attributes } = app.hass.states[id];
    if (state !== 'on') return false;
    if (hex === SWATCHES.warm[1] && attributes.color_mode === 'color_temp') return Math.abs(attributes.color_temp_kelvin - WARM_KELVIN) < 200;
    return Array.isArray(attributes.rgb_color) && rgbOf(hex).every((v, i) => Math.abs(v - attributes.rgb_color[i]) <= 12);
  }

  function update() {
    for (const b of looks) setAttr(b, 'aria-disabled', !app.connected);
    for (const t of tabs) setAttr(t.el, 'aria-pressed', t.id === target);
    const ids = dimmers(targets());
    for (const c of colours) {
      setAttr(c.el, 'aria-pressed', ids.length > 0 && ids.every((id) => showing(id, c.hex)));
      setAttr(c.el, 'aria-disabled', !ids.length || !app.connected);
    }
    for (const s of switches) {
      const ids = usable(s.keys);
      const count = s.keys.filter((k) => front[k]).length;
      const on = ids.filter(isOn).length;
      setAttr(s.el, 'aria-pressed', on > 0);
      setAttr(s.el, 'aria-disabled', !ids.length || !app.connected);
      setText(s.state, !ids.length ? UNAVAILABLE : ids.length < count ? `${count - ids.length} unavailable` : on && on < count ? `${on} of ${count} on` : on ? 'On' : 'Off');
    }
  }

  return {
    el: h('section', { class: 'card front', 'aria-label': 'Front of house' }, h('h2', {}, 'Front of house'),
      h('div', { class: 'looks' }, looks),
      h('div', { class: 'colours' }, h('div', { class: 'segments' }, tabs.map((t) => t.el)), colours.map((c) => c.el)),
      h('div', { class: 'switches' }, switches.map((s) => s.el))),
    update,
  };
}

// What "All off" sends for a tile that is on.
function offSteps(tile) {
  if (tile.off) return asList(tile.off);
  if (tile.tap) return asList(tile.tap);
  return [{ action: 'homeassistant.turn_off', target: { entity_id: tile.entity } }];
}

function roomsCard(app, settings, front) {
  const groups = (settings.groups || []).map((g) => ({ name: g.name, tiles: g.tiles.map((t) => ({ config: t, view: createTile(app, t, 'fav') })) }));
  const tiles = groups.flatMap((g) => g.tiles);
  const { usable, isOn, power } = frontControls(app, front);
  const count = h('h2', {});
  let asking = 0;
  let busy = false;
  const stopAsking = () => { clearTimeout(asking); asking = 0; };

  // Takes two taps. Each light is sent on its own, so one failure doesn't stop the rest.
  const allOff = pushButton({ class: 'all-off' }, async () => {
    if (busy) return;
    if (!asking) {
      asking = setTimeout(() => { asking = 0; update(); }, 4000);
      return update();
    }
    stopAsking();
    busy = true;
    update();
    const front_on = usable(Object.keys(FRONT)).filter(isOn);
    if (front_on.length) await runFor(app, 'Front lights', [power(false, front_on)]);
    for (const { config } of tiles) {
      if (config.all_off === false || config.confirm || !config.entity || problem(app.hass, config.entity) || !isOn(config.entity)) continue;
      await runFor(app, config.name, offSteps(config));
    }
    busy = false;
    update();
  });

  function update() {
    setText(count, statusText(app.hass, settings.status));
    setText(allOff, busy ? 'Sending' : asking ? 'Tap again' : 'All off');
    setAttr(allOff, 'aria-disabled', busy || !app.connected);
    for (const { view } of tiles) view.update();
  }

  return {
    el: h('section', { class: 'card rooms-list', 'aria-label': 'Rooms' },
      h('div', { class: 'rooms-head' }, count, allOff),
      groups.map((g) => h('div', { class: 'light-room' }, h('span', {}, g.name), h('div', { class: 'light-tiles' }, g.tiles.map((t) => t.view.el))))),
    update,
    hide() { stopAsking(); tiles.forEach((t) => t.view.stop()); },
  };
}

function lightsPage(app, page, settings) {
  // Settings without a front or groups still show as plain tiles.
  if (!settings.front && !settings.groups) return basicPage(app, page, settings);
  const front = settings.front || {};
  const hasFront = Object.keys(FRONT).some((k) => front[k]);
  const scene = hasFront ? lightsScene(app, app.config.pages.home || {}, front) : null;
  const controls = hasFront ? frontCard(app, front) : null;
  const rooms = roomsCard(app, settings, front);
  const parts = [scene, controls, rooms].filter(Boolean);
  return {
    el: h('section', { class: hasFront ? 'lights' : 'lights only-rooms', 'aria-label': page.name },
      hasFront ? h('div', { class: 'column' }, scene.el, controls.el) : null, rooms.el),
    update() { for (const p of parts) p.update(); },
    show() { for (const p of parts) p.show?.(); },
    hide() { for (const p of parts) p.hide?.(); },
  };
}
