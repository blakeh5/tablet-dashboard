// The Home Assistant card. It shows the full-screen dashboard, except while the
// Home Assistant dashboard is being edited or its menu has been asked for.
const isBox = (box) => Array.isArray(box) && box.length === 4 && box.every((n) => typeof n === 'number');
const isShape = (shape) => Array.isArray(shape) && shape.length >= 3 && shape.every((p) => Array.isArray(p) && p.length === 2 && p.every((n) => typeof n === 'number'));

function checkHome(home, fail) {
  if (home.rain != null && typeof home.rain !== 'string') fail('home: "rain" must be a rain sensor');
  if (home.door_sound != null && home.door_sound !== false && !(asList(home.door_sound).length && asList(home.door_sound).every((id) => typeof id === 'string'))) fail('home: "door_sound" must be a doorbell sensor, a list of them, or false');
  if (home.camera_card != null && typeof home.camera_card?.type !== 'string') fail('home: "camera_card" must be a card\'s settings with its "type"');
  const need = (group, keys) => {
    if (home[group]) for (const key of keys) if (!home[group][key]) fail(`home: "${group}" needs "${key}"`);
  };
  need('energy', ['solar', 'load', 'buy', 'sell', 'charge', 'discharge', 'battery']);
  need('aircon', ['entity', 'temperature']);
  if (home.aircon?.smart) for (const key of ['enabled', 'paused_until', 'pause', 'resume']) if (!home.aircon.smart[key]) fail(`home: "smart" needs "${key}"`);
  if (home.aircon?.smart) for (const key of ['control', 'plan', 'log']) if (home.aircon.smart[key] != null && typeof home.aircon.smart[key] !== 'string') fail(`home: smart "${key}" must be an entity`);
  if (home.lights && !Array.isArray(home.lights)) fail('home: "lights" must be a list');
  for (const floor of ['up', 'down']) {
    const rooms = home.rooms?.[floor];
    if (rooms && (!Array.isArray(rooms) || rooms.some((r) => !r?.name))) fail(`home: rooms "${floor}" must be a list, each with a "name"`);
    if (rooms?.some((r) => r.plan && !isBox(r.plan) && !isShape(r.plan))) fail(`home: a room's "plan" must be four numbers (left, top, width and height in %) or a list of three or more corners, each [x, y] in %`);
    const plan = home.plans?.[floor];
    if (plan && (!plan.picture || (plan.view && !isBox(plan.view)))) fail(`home: plans "${floor}" needs a "picture", and its "view" must be four numbers`);
  }
  if (home.notices && (!Array.isArray(home.notices) || home.notices.some((n) => !n?.name || !n.entity))) fail('home: "notices" must be a list, each with a "name" and "entity"');
  for (const n of asList(home.notices)) if (n?.icon != null && (typeof n.icon !== 'string' || !(NOTICE_ICONS[n.icon] || /^[a-z]+:\S+$/.test(n.icon)))) fail(`home: notice "${n.name}": "icon" must be ${Object.keys(NOTICE_ICONS).join(', ')} or a Home Assistant icon such as mdi:robot-vacuum`);
  if (home.where && (typeof home.where !== 'object' || Array.isArray(home.where))) fail('home: "where" must give an entity for each name');
  const comfort = home.comfort;
  if (comfort != null && !(typeof comfort === 'number' && comfort > 0) && !(Array.isArray(comfort) && comfort.length === 2 && comfort.every((n) => typeof n === 'number' && n > 0))) fail('home: "comfort" must be a temperature, or two: [low, high]');
  if (home.music) {
    const { players, start } = home.music;
    if (!Array.isArray(players) || players.some((p) => !p?.name || !p.entity)) fail('home: music needs a list of "players", each with a "name" and "entity"');
    if (start && (!start.name || !start.tap || !players.some((p) => p.entity === start.player))) fail('home: music "start" needs "name", "tap" and a "player" from the list');
  }
}

function checkEnergy(energy, fail) {
  if (energy.forecast && !Array.isArray(energy.forecast)) fail('energy: "forecast" must be a list of sensors, today first');
  for (const key of ['arrays', 'devices']) if (energy[key] && (!Array.isArray(energy[key]) || energy[key].some((x) => !x?.name || !x.entity))) fail(`energy: "${key}" must be a list, each with a "name" and "entity"`);
  for (const key of ['battery_kwh', 'reserve_kwh', 'standby_kw']) if (energy[key] != null && !(energy[key] >= 0)) fail(`energy: "${key}" must be a number`);
  if (energy.prices && (!energy.prices.now || !energy.prices.forecast)) fail('energy: "prices" needs "now" and "forecast"');
}

function checkMotion(motion, fail) {
  if (typeof motion !== 'object' || Array.isArray(motion)) return fail('cameras: "motion" must have "down" and/or "up" lists of rooms');
  if (motion.show != null && !['armed', 'always'].includes(motion.show)) fail('cameras: motion "show" must be armed or always');
  if (motion.recent != null && !(motion.recent > 0)) fail('cameras: motion "recent" must be a number of minutes');
  for (const floor of ['up', 'down']) {
    const rooms = motion[floor];
    if (rooms == null) continue;
    if (!Array.isArray(rooms) || rooms.some((r) => !r?.name || !asList(r.entity).length)) fail(`cameras: motion "${floor}" must be a list, each with a "name" and "entity"`);
    else if (rooms.some((r) => !isBox(r.plan) && !isShape(r.plan))) fail(`cameras: motion "${floor}": each room needs a "plan", four numbers (left, top, width and height in %) or a list of corners`);
    const plan = motion.plans?.[floor];
    if (plan?.view && !isBox(plan.view)) fail(`cameras: motion plans "${floor}": "view" must be four numbers`);
  }
}

function checkWeather(weather, fail) {
  const radar = weather.radar;
  if (radar != null && typeof radar !== 'string' && typeof radar?.type !== 'string') fail('weather: "radar" must be a camera or image entity, or a card\'s settings with its "type"');
  for (const key of ['weather', 'forecast', 'hourly', 'rain_today', 'place']) if (weather[key] != null && typeof weather[key] !== 'string') fail(`weather: "${key}" must be ${key === 'place' ? 'a name' : 'an entity'}`);
  for (const key of ['hot_day', 'rain_chance', 'radar_minutes']) if (weather[key] != null && !(weather[key] > 0)) fail(`weather: "${key}" must be a number`);
  const chips = weather.chips;
  if (chips && (!Array.isArray(chips) || chips.some((c) => typeof c?.entity !== 'string'))) fail('weather: "chips" must be a list, each with an "entity"');
  for (const c of chips || []) if (c.kind && !CHIP_KINDS.includes(c.kind)) fail(`weather: chip kind "${c.kind}" is unknown. Use: ${CHIP_KINDS.join(', ')}`);
  const station = weather.station;
  if (station != null) {
    if (typeof station !== 'object' || !Array.isArray(station.sources) || !station.sources.length) fail('weather: "station" needs "sources", a list');
    for (const src of asList(station?.sources)) {
      if (!src || typeof src !== 'object') { fail('weather: each station source must have sensors or a "weather" entity'); continue; }
      for (const [key, value] of Object.entries(src)) {
        if (['name', 'note', 'colour'].includes(key)) continue;
        if (key !== 'weather' && !STATION_KEYS.includes(key)) fail(`weather: station source "${src.name || ''}": "${key}" is unknown. Use: weather, ${STATION_KEYS.join(', ')}`);
        else if (typeof value !== 'string') fail(`weather: station source "${src.name || ''}": "${key}" must be an entity`);
      }
    }
    for (const [key, value] of Object.entries(station?.today || {})) {
      if (!STATION_TODAY.includes(key)) fail(`weather: station today "${key}" is unknown. Use: ${STATION_TODAY.join(', ')}`);
      else if (typeof value !== 'string') fail(`weather: station today "${key}" must be an entity`);
    }
  }
}

function checkDevices(dev, fail) {
  if (dev.users != null && !asList(dev.users).every((u) => typeof u === 'string' && u.trim())) fail('devices: "users" must be a list of names or user IDs');
  if (dev.it != null && (!Array.isArray(dev.it) || dev.it.some((r) => !r?.name || typeof r.entity !== 'string'))) fail('devices: "it" must be a list, each with a "name" and "entity"');
  for (const r of asList(dev.it)) if (r?.warn != null && typeof r.warn !== 'number') fail(`devices: "${r.name}": "warn" must be a number`);
  if (dev.appliances != null && (!Array.isArray(dev.appliances) || dev.appliances.some((a) => !a?.name || (typeof a.power !== 'string' && typeof a.energy !== 'string')))) fail('devices: "appliances" must be a list, each with a "name" and a "power" or "energy" sensor');
}

function checkAircon(air, fail) {
  for (const key of ['entity', 'temperature', 'outside', 'timer']) if (air[key] != null && typeof air[key] !== 'string') fail(`aircon: "${key}" must be an entity`);
  if (air.smart) {
    for (const key of ['enabled', 'paused_until', 'pause', 'resume']) if (!air.smart[key]) fail(`aircon: "smart" needs "${key}"`);
    for (const key of ['control', 'plan', 'log']) if (air.smart[key] != null && typeof air.smart[key] !== 'string') fail(`aircon: smart "${key}" must be an entity`);
    if (air.smart.resume_manual != null && typeof air.smart.resume_manual !== 'object') fail('aircon: smart "resume_manual" must be an action or a list of actions');
  }
  if (air.groups && (!Array.isArray(air.groups) || air.groups.some((g) => !g?.name || typeof g.entity !== 'string'))) fail('aircon: "groups" must be a list, each with a "name" and "entity"');
  if (asList(air.groups).some((g) => g?.floor != null && !['up', 'down'].includes(g.floor))) fail('aircon: a group\'s "floor" can be up or down');
}

function checkRoomControls(rooms, where, fail) {
  for (const room of ['up', 'down'].flatMap((f) => asList(rooms?.[f]))) {
    for (const key of ['zone', 'damper', 'smart_name']) if (room?.[key] != null && typeof room[key] !== 'string') fail(`${where}: room "${room.name}": "${key}" must be ${key === 'smart_name' ? 'a name' : 'an entity'}`);
    if (room?.smart != null && room.smart !== false) fail(`${where}: room "${room.name}": "smart" can only be false`);
    if (room?.tile != null && !['wide', 'left', 'right'].includes(room.tile)) fail(`${where}: room "${room.name}": "tile" can be wide, left or right`);
  }
}

function checkCameras(cams, fail) {
  if (cams.cameras != null && (!Array.isArray(cams.cameras) || cams.cameras.some((c) => typeof c?.entity !== 'string'))) fail('cameras: "cameras" must be a list, each with an "entity"');
  for (const c of cams.cameras || []) {
    const where = `cameras: ${c.name || c.entity}`;
    if (c.floodlight != null && typeof c.floodlight !== 'string') fail(`${where}: "floodlight" must be an entity`);
    if (c.card != null && typeof c.card?.type !== 'string') fail(`${where}: "card" must be a card's settings with its "type"`);
    if (c.shape != null && !(c.shape > 0)) fail(`${where}: "shape" must be a number (width / height)`);
    if (asList(c.detect).some((d) => typeof (d?.entity ?? d) !== 'string')) fail(`${where}: "detect" must be a list of entities`);
  }
  if (cams.alarm != null && typeof cams.alarm !== 'string') fail('cameras: "alarm" must be an alarm entity');
  if (cams.player != null && !['webrtc', 'home-assistant'].includes(cams.player)) fail('cameras: "player" must be webrtc or home-assistant');
  if (cams.camera_seconds != null && !(cams.camera_seconds > 0)) fail('cameras: "camera_seconds" must be a number');
}

function checkMusic(music, fail) {
  const ma = music.assistant;
  if (ma != null) {
    if (!Array.isArray(ma.speakers) || ma.speakers.some((s) => !s?.name || typeof s.entity !== 'string')) fail('music: assistant needs a list of "speakers", each with a "name" and "entity"');
    if (ma.config_entry != null && typeof ma.config_entry !== 'string') fail('music: assistant "config_entry" must be Music Assistant\'s entry ID');
  }
  const ec = music.echos;
  if (ec != null) {
    if (typeof ec.spotify !== 'string') fail('music: echos needs "spotify", the Spotify entity');
    if (!Array.isArray(ec.groups) || ec.groups.some((g) => !g?.name || !Array.isArray(g.echos))) fail('music: echos needs a list of "groups", each with a "name" and a list of "echos"');
    for (const g of ec.groups) if (g.echos.some((e) => !e?.name || typeof e.entity !== 'string')) fail(`music: every Echo in "${g.name}" needs a "name" and "entity"`);
    if (ec.all != null && typeof ec.all !== 'object') fail('music: echos "all" must have a "name" and "source"');
  }
  if (music.pinned != null && (!Array.isArray(music.pinned) || music.pinned.some((p) => typeof p !== 'string'))) fail('music: "pinned" must be a list of playlist names');
}

// The Cameras side button shows the latest movement unless it is given something else.
function withCameras(pages) {
  const c = pages.cameras;
  if (!Array.isArray(c?.cameras)) return pages;
  if (!Object.hasOwn(c, 'status')) return { ...pages, cameras: { ...c, status: { type: 'movement', cameras: c.cameras } } };
  if (c.status?.type === 'movement' && !c.status.cameras) return { ...pages, cameras: { ...c, status: { ...c.status, cameras: c.cameras } } };
  return pages;
}

// The Weather page and its side button work from Home's weather settings until it has its own.
function withWeather(pages) {
  const entity = pages.weather?.weather || pages.home?.weather;
  if (!entity || (pages.weather && Object.hasOwn(pages.weather, 'status'))) return pages;
  return { ...pages, weather: { ...pages.weather, status: { type: 'weather', entity } } };
}

function checkConfig(config) {
  const fail = (text) => { throw new Error(text); };
  const given = config.pages || {};
  if (typeof given !== 'object' || Array.isArray(given)) fail('"pages" must be a list of page names with settings under each');
  const pages = withCameras(withWeather(given));
  if (config.theme && !THEMES[config.theme]) fail('"theme" must be auto, light or dark');
  if (config.idle_minutes != null && !(config.idle_minutes >= 0)) fail('"idle_minutes" must be a number');
  if (config.people_order != null && !Array.isArray(config.people_order)) fail('"people_order" must be a list of names');
  const phone = config.phone;
  if (phone != null && (typeof phone !== 'object' || Array.isArray(phone))) fail('"phone" must have settings under it');
  if (phone?.width != null && !(phone.width >= 0)) fail('phone: "width" must be a number of pixels (0 means never)');
  for (const key of ['home_hosts', 'away_hosts']) if (phone?.[key] != null && asList(phone[key]).some((x) => typeof x !== 'string')) fail(`phone: "${key}" must be a list of addresses`);
  if (phone?.away_camera_seconds != null && !(phone.away_camera_seconds > 0)) fail('phone: "away_camera_seconds" must be a number');
  for (const [id, page] of Object.entries(pages)) {
    if (!PAGES.some((p) => p.id === id)) fail(`Unknown page "${id}". Use: ${PAGES.map((p) => p.id).join(', ')}`);
    const status = page?.status;
    if (status) {
      if (!Object.hasOwn(STATUS, status.type)) fail(`${id}: unknown status type "${status.type}". Use: ${Object.keys(STATUS).join(', ')}`);
      const need = STATUS_NEEDS[status.type];
      if (need === 'entity' && typeof status.entity !== 'string') fail(`${id}: status needs "entity"`);
      if (need === 'entities' && !Array.isArray(status.entities)) fail(`${id}: status needs a list of "entities"`);
      if (need === 'cameras' && !Array.isArray(status.cameras)) fail(`${id}: a movement status needs the page's "cameras"`);
    }
    if (page?.tiles && !Array.isArray(page.tiles)) fail(`${id}: "tiles" must be a list`);
    if (id === 'home' && page) checkHome(page, fail);
    if (id === 'calendar') {
      if (page?.where && (typeof page.where !== 'object' || Array.isArray(page.where))) fail('calendar: "where" must give an entity for each name');
      if (page?.holidays && !page.holidays.entity) fail('calendar: "holidays" needs an "entity"');
    }
    if (id === 'energy' && page) checkEnergy(page, fail);
    if (id === 'cameras' && page?.motion) checkMotion(page.motion, fail);
    if (id === 'weather' && page) checkWeather(page, fail);
    if (id === 'aircon' && page) checkAircon(page, fail);
    if (id === 'cameras' && page) checkCameras(page, fail);
    if (id === 'music' && page) checkMusic(page, fail);
    if (id === 'devices' && page) checkDevices(page, fail);
    if ((id === 'aircon' || id === 'home') && page?.rooms) checkRoomControls(page.rooms, id, fail);
    const grouped = id === 'lights' ? page?.groups : null;
    if (grouped && (!Array.isArray(grouped) || grouped.some((g) => !g?.name || !Array.isArray(g.tiles)))) fail('lights: "groups" must be a list, each with a "name" and "tiles"');
    const roomTiles = (grouped || []).flatMap((g) => g.tiles);
    if (roomTiles.some((t) => t?.assumed && !t.entity)) fail('lights: an "assumed" tile needs an "entity"');
    for (const tile of [page?.tiles, roomTiles, id === 'home' ? page?.lights : null, id === 'home' || id === 'cameras' ? page?.door : null].flatMap(asList)) {
      if (!tile?.name) fail(`${id}: every tile needs a "name"`);
      if (!tile.entity && !tile.tap) fail(`${id}, ${tile.name}: needs an "entity" or a "tap" action`);
      if (Boolean(tile.on) !== Boolean(tile.off)) fail(`${id}, ${tile.name}: give both "on" and "off"`);
      if (tile.on && !tile.entity) fail(`${id}, ${tile.name}: "on" and "off" need an "entity" to show which applies`);
      for (const step of [tile.tap, tile.on, tile.off].flatMap(asList)) {
        if (!/^\w+\.\w+$/.test(step?.action || '')) fail(`${id}, ${tile.name}: each step needs an "action" such as light.turn_on`);
      }
    }
  }
  let advice = null;
  if (config.advice) {
    const a = config.advice;
    if (typeof a.entity !== 'string') fail('advice: needs "entity"');
    if (a.states && (typeof a.states !== 'object' || Array.isArray(a.states))) fail('advice: "states" must give a label and colour for each state');
    if (a.battery_kwh != null && !(a.battery_kwh > 0)) fail('advice: "battery_kwh" must be a number');
    // The battery shown in the detail comes from the Energy settings unless given here.
    advice = { ...a, battery: a.battery || pages.home?.energy?.battery || null, battery_kwh: a.battery_kwh ?? pages.energy?.battery_kwh ?? null };
  }
  return { ...config, people: inOrder(config.people, config.people_order), pages, advice };
}

// People in the order of `people_order`, then any others as given. Saving the settings through some tools
// sorts names alphabetically, and only a list keeps its order.
function inOrder(people, order) {
  if (!people || !order) return people;
  const names = [...asList(order).filter((n) => Object.hasOwn(people, n)), ...Object.keys(people)];
  return Object.fromEntries([...new Set(names)].map((n) => [n, people[n]]));
}

class TabletDashboardCard extends HTMLElement {
  setConfig(config) {
    this.checked = checkConfig(config);
    this.build();
  }

  // The phone layout on a narrow screen (or when chosen in Options), the tablet layout otherwise.
  build() {
    const layout = layoutChoice(this.checked);
    const App = layout === 'phone' ? PhoneApp : DashboardApp;
    this.layout = layout;
    this.app?.stop();
    this.app = new App(this.checked, {
      onExit: () => this.exit(),
      onHistory: (entityId, view) => this.moreInfo(entityId, view),
      onLayout: () => this.relayout(),
    });
    if (this._hass) this.app.setHass(this._hass);
    this.watchWidth();
    this.refresh();
  }

  relayout() { if (this.checked && layoutChoice(this.checked) !== this.layout) this.build(); }

  watchWidth() {
    this.widthQuery?.removeEventListener?.('change', this.onWidth);
    const width = this.checked.phone?.width ?? 700;
    this.onWidth ??= () => this.relayout();
    this.widthQuery = width > 0 ? window.matchMedia?.(`(max-width: ${width - 0.02}px)`) : null;
    this.widthQuery?.addEventListener?.('change', this.onWidth);
  }

  set hass(hass) {
    this._hass = hass;
    this.app?.setHass(hass);
    this.refresh();
  }

  get hass() { return this._hass; }

  // Home Assistant sets one or the other while editing.
  set preview(value) { this._preview = value; this.refresh(); }
  get preview() { return this._preview; }
  set editMode(value) { this._editMode = value; this.refresh(); }
  get editMode() { return this._editMode; }

  // Off the page, the card stops listening for the screen width, so it never builds itself while hidden.
  connectedCallback() {
    if (this.checked && this.app) { this.watchWidth(); this.relayout(); }
    this.refresh();
  }
  disconnectedCallback() {
    this.exited = false;
    clearTimeout(this.returnTimer);
    this.widthQuery?.removeEventListener?.('change', this.onWidth);
    this.widthQuery = null;
    this.app?.stop();
  }

  // Asked from the card itself: the screen sits outside Home Assistant, which wouldn't hear it.
  moreInfo(entityId, view) {
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId, view }, bubbles: true, composed: true }));
  }

  // Comes back by itself, so a wall tablet isn't left on the Home Assistant menu.
  exit() {
    this.exited = true;
    clearTimeout(this.returnTimer);
    this.returnTimer = setTimeout(() => { this.exited = false; this.refresh(); }, 5 * 60000);
    this.refresh();
  }

  refresh() {
    if (!this.app) return;
    const full = this.isConnected && this._hass && !this._preview && !this._editMode && !this.exited;
    if (full) this.app.start(); else this.app.stop();
    this.drawPlaceholder(full);
  }

  drawPlaceholder(full) {
    if (full) { if (this.firstChild) this.replaceChildren(); return; }
    if (this.firstChild) return;
    const open = h('button', { type: 'button', style: 'font:inherit;padding:12px 18px;border:0;border-radius:10px;cursor:pointer;background:var(--primary-color);color:var(--text-primary-color)', onclick: () => { this.exited = false; this.refresh(); } }, 'Open full screen');
    this.append(h('ha-card', { style: 'display:block;padding:20px' }, h('p', { style: 'margin:0 0 14px' }, `Tablet Dashboard ${VERSION}`), open));
  }

  getCardSize() { return 4; }
  static getStubConfig() { return { pages: { home: { status: { type: 'clock' } } } }; }
}

if (!customElements.get('tablet-dashboard')) {
  customElements.define('tablet-dashboard', TabletDashboardCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'tablet-dashboard', name: 'Tablet Dashboard', description: 'Full-screen dashboard for a wall tablet' });
}
