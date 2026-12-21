// Needs attention: what wants doing or knowing now, in one place at the top of Home (and of the phone's Home).
// Bin and other notices (each clears with two taps), current weather warnings and water leaks, for everyone;
// low batteries and devices that have been offline for a day, for Home Assistant's owner only (or the Devices
// page's `users`). While music plays it shares the row. With nothing to show, the row says so and keeps its place.
// Settings, under pages.home.attention:
//   warnings:      a weather warnings sensor (the BOM's): its `warnings` list gives the current ones, else its count
//   leaks:         each { name, entity }: a water sensor that is on while it sees water
//   batteries:     false to leave out low batteries (the "battery low" sensors of Battery Notes)
//   offline_hours: how long a device the dashboard uses must be unavailable to count as offline (24)
//   ignore:        devices to leave out of the offline list

const ATT_ICONS = {
  warning: 'M12 3 2 20h20zM12 10v4M12 17v.5',
  leak: 'M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z',
  battery: 'M3 8h15v8H3zM18 11h3v2h-3zM6 11h3v2H6z',
  offline: 'M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 12.8a10 10 0 0 1 5-2.7M2 9.3a15 15 0 0 1 4.6-2.9M12 20h.01',
  you: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
};
const ATT_TICK = 'M5 12.5l4.5 4.5L19 7.5';

// Who sees the items that are only for the owner: the Devices page's `users` when set, else Home Assistant's owner.
function ownerOnly(app) {
  const s = app.config.pages.devices;
  if (s && s.users != null) return devicesAllowed(app);
  return Boolean(app.hass?.user?.is_owner);
}

// Every device the dashboard's settings name (not those inside actions), found once per settings.
const ATT_DOMAINS = /^(light|switch|sensor|binary_sensor|media_player|camera|climate|cover|input_boolean|fan|lock|alarm_control_panel|remote|vacuum)\.[a-z0-9_]+$/;
const ATT_SKIP = new Set(['tap', 'on', 'off', 'pause', 'resume', 'start', 'action', 'target', 'data']);
// Each comes with the name the settings give it, where a tile or room names it.
const attSeen = new WeakMap();
function configEntities(config) {
  if (attSeen.has(config)) return attSeen.get(config);
  const out = new Map();
  const walk = (v) => {
    if (typeof v === 'string') { if (ATT_DOMAINS.test(v) && !out.has(v)) out.set(v, null); }
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') {
      // A named tile, room or appliance lends its name to the devices it lists (entity, power, energy...).
      if (typeof v.name === 'string') for (const x of Object.values(v)) if (typeof x === 'string' && ATT_DOMAINS.test(x) && !out.get(x)) out.set(x, v.name);
      for (const [k, x] of Object.entries(v)) if (!ATT_SKIP.has(k)) walk(x);
    }
  };
  walk(config.pages || {});
  const list = [...out].map(([id, name]) => ({ id, name }));
  attSeen.set(config, list);
  return list;
}

// Unavailable (not just unknown) for at least `hours`. Home Assistant restarting resets the clock.
function offlineSince(hass, id, hours = 24) {
  const st = hass?.states[id];
  if (!st || st.state !== 'unavailable') return null;
  const since = Date.parse(st.last_changed);
  return since && Date.now() - since >= hours * 3600000 ? new Date(since) : null;
}

const attName = (hass, id) => hass.states[id]?.attributes.friendly_name || id;
const sinceWords = (date) => {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / DAY);
  return days < 7 ? `since ${DAYS[date.getDay()]}` : `since ${date.getDate()} ${MONTHS[date.getMonth()].slice(0, 3)}`;
};

// The things to show, besides notices. Each has a key, its words, colour and icon, and what a tap does.
// The owner's two scans run at most once a minute: they read every entity in Home Assistant.
function attentionWatcher(app, settings) {
  const s = settings.attention || {};
  let scanned = -1;
  let owner = { batteries: [], offline: [] };
  function scanOwner() {
    const minute = Math.floor(Date.now() / 60000);
    if (minute === scanned) return owner;
    scanned = minute;
    const { hass } = app;
    const batteries = s.batteries === false ? [] : Object.entries(hass.states)
      .filter(([id, st]) => id.startsWith('binary_sensor.') && st?.attributes?.device_class === 'battery' && st.state === 'on')
      .map(([id]) => ({ id, name: attName(hass, id).replace(/\s*battery\+?\s*low$/i, '').trim() || id }));
    const ignore = new Set(asList(s.ignore));
    const seen = new Set();
    const offline = configEntities(app.config).filter((e) => !ignore.has(e.id)).map((e) => ({ ...e, since: offlineSince(hass, e.id, Number(s.offline_hours) || 24) }))
      .filter((o) => o.since).map((o) => ({ ...o, name: o.name || attName(hass, o.id) }))
      .filter((o) => !seen.has(o.name) && seen.add(o.name)); // one row per named device, not per sensor
    owner = { batteries, offline };
    return owner;
  }

  return function items() {
    const { hass } = app;
    const out = [];
    for (const leak of asList(s.leaks)) {
      if (leak?.entity && hass.states[leak.entity]?.state === 'on') {
        out.push({ key: `l:${leak.entity}`, text: `Water leak: ${leak.name || attName(hass, leak.entity)}`, colour: '#ff9c9c', icon: 'leak', tap: () => app.openHistory(leak.entity) });
      }
    }
    if (s.warnings && !problem(hass, s.warnings)) {
      const list = hass.states[s.warnings].attributes.warnings;
      if (Array.isArray(list)) {
        for (const w of list) {
          if (!w || w.phase === 'cancelled' || Date.parse(w.expiry_time) < Date.now()) continue;
          out.push({ key: `w:${w.id || w.title}`, text: w.title || 'Weather warning', colour: '#ffd39a', icon: 'warning', tap: () => openWeather(app, settings) });
        }
      } else {
        const n = numberOf(hass, s.warnings);
        if (n > 0) out.push({ key: 'w', text: n === 1 ? 'Weather warning' : `${n} weather warnings`, colour: '#ffd39a', icon: 'warning', tap: () => openWeather(app, settings) });
      }
    }
    if (ownerOnly(app)) {
      const { batteries, offline } = scanOwner();
      if (batteries.length) {
        out.push({ key: `b:${batteries.map((b) => b.id).join()}`, you: true, icon: 'battery', group: 'Low batteries', text: batteries.length === 1 ? `Low battery: ${batteries[0].name}` : `${batteries.length} low batteries`,
          rows: batteries.map((b) => ({ text: b.name, note: 'Battery low', id: b.id })) });
      }
      if (offline.length) {
        out.push({ key: `o:${offline.map((o) => o.id).join()}`, you: true, icon: 'offline', group: 'Offline for a day or more', text: offline.length === 1 ? `Offline: ${offline[0].name}` : `${offline.length} devices offline`,
          rows: offline.map((o) => ({ text: o.name, note: `Offline ${sinceWords(o.since)}`, id: o.id })) });
      }
    }
    return out;
  };
}

// A chip for one item. Owner-only items carry a small person, so it's clear others don't see them.
function attentionChip(item, onTap) {
  return h('button', { class: 'notice-chip att-chip', type: 'button', 'data-you': String(Boolean(item.you)), style: item.colour ? `background:${item.colour}` : '', onclick: onTap },
    h('span', { class: 'notice-icon' }, icon(ATT_ICONS[item.icon] || ATT_ICONS.warning, 20)), h('span', {}, item.text), item.you ? h('span', { class: 'att-you', title: 'Only you see this' }, icon(ATT_ICONS.you, 16)) : null);
}

// The list of everything, for the "more" chip and for the owner's batteries and offline devices.
function attentionSheet(app) {
  const list = h('div', { class: 'att-list' });
  const close = () => { shade.hidden = true; };
  const sheet = h('div', { class: 'sheet att-sheet', role: 'dialog', 'aria-label': 'Needs attention' },
    h('div', { class: 'att-sheet-head' }, h('h2', {}, 'Needs attention'), h('button', { class: 'att-close', type: 'button', onclick: close }, 'Close')), list);
  const shade = h('div', { class: 'shade att-shade', hidden: '', onclick: (e) => { if (e.target === shade) close(); } }, sheet);
  return {
    el: shade,
    close,
    open(items, notices) {
      const rows = [];
      const own = items.filter((i) => i.you);
      items = items.filter((i) => !i.you);
      for (const item of items) rows.push(h('button', { class: 'att-row', type: 'button', onclick: () => { close(); item.tap?.(); } }, h('i', { style: `background:${item.colour || '#ffffff'}` }), h('b', {}, item.text)));
      // A notice clears from here too, with two taps as on Home.
      for (const n of notices) {
        let asking = 0;
        const clearButton = h('button', { class: 'att-clear-btn', type: 'button', onclick: async () => {
          if (!asking) { asking = setTimeout(() => { asking = 0; setText(clearButton, 'Clear'); }, 4000); setText(clearButton, 'Tap again'); return; }
          clearTimeout(asking); asking = 0; setText(clearButton, 'Clearing');
          const ok = await runFor(app, n.name, [{ action: 'homeassistant.turn_off', target: { entity_id: n.entity } }]);
          setText(clearButton, ok ? 'Cleared' : 'Clear');
        } }, 'Clear');
        rows.push(h('div', { class: 'att-row' }, h('i', { style: `background:${n.colour || '#ffffff'}` }), h('b', {}, n.name), clearButton));
      }
      for (const item of own) {
        if (item.rows) {
          rows.push(h('p', { class: 'att-group' }, item.group || item.text, item.you ? h('span', { class: 'mute' }, ' · only you see these') : ''));
          for (const r of item.rows) rows.push(h('button', { class: 'att-row', type: 'button', onclick: () => { close(); app.openHistory(r.id, 'info'); } }, h('span', { class: 'att-icon' }, icon(ATT_ICONS[item.icon], 18)), h('b', {}, r.text), h('span', { class: 'mute' }, r.note)));
        } else {
          rows.push(h('button', { class: 'att-row', type: 'button', onclick: () => { close(); item.tap?.(); } }, h('i', { style: `background:${item.colour || '#ffffff'}` }), h('b', {}, item.text)));
        }
      }
      list.replaceChildren(...rows);
      shade.hidden = false;
    },
  };
}

// Home's row. `music` is Home's music card, which moves in here.
function attentionCard(app, settings, music) {
  const watch = attentionWatcher(app, settings);
  const notices = noticesRow(app, settings.notices || []);
  const sheet = attentionSheet(app);
  // Leaks and warnings come before the notices; the owner's batteries and offline devices after them.
  const chips = h('div', { class: 'att-chips' });
  const later = h('div', { class: 'att-chips' });
  const more = h('button', { class: 'notice-chip att-more', type: 'button', hidden: '', onclick: () => sheet.open(items, shownNotices()) });
  const row = h('div', { class: 'att-row-wrap' }, chips, notices.el, later, more);
  const clear = h('div', { class: 'att-clear' }, h('span', { class: 'att-tick' }, icon(ATT_TICK, 18)), 'Nothing needs attention');
  // The list sheet goes over the whole page, so Home places it (`sheet`).
  const el = h('section', { class: 'card att', 'aria-label': 'Needs attention' }, row, music?.el, clear);
  let items = [];
  let drawn = '';
  let fitted = '';
  const shownNotices = () => (settings.notices || []).filter((n) => app.hass.states[n.entity]?.state === 'on');
  const tapFor = (item) => () => (item.rows ? sheet.open([item], []) : item.tap?.());

  // Chips that don't fit are left out, and "+N more" opens the whole list.
  function fit() {
    const all = [...chips.children, ...notices.el.children, ...later.children];
    all.forEach((c) => { c.hidden = false; });
    more.hidden = true;
    const room = row.clientWidth;
    if (!room) return;
    let hiddenCount = 0;
    const over = () => all.some((c) => !c.hidden && c.offsetLeft + c.offsetWidth > room + 1);
    for (let i = all.length - 1; i > 0 && over(); i--) { all[i].hidden = true; hiddenCount++; }
    if (hiddenCount) {
      more.hidden = false;
      setText(more, `+${hiddenCount} more`);
      // Room for the "more" chip too.
      for (let i = all.length - hiddenCount - 1; i > 0 && more.offsetLeft + more.offsetWidth > room + 1; i--) { all[i].hidden = true; hiddenCount++; setText(more, `+${hiddenCount} more`); }
    }
  }

  function update() {
    notices.update();
    music?.update();
    items = watch();
    const key = JSON.stringify(items.map((i) => [i.key, i.text]));
    if (key !== drawn) {
      drawn = key;
      chips.replaceChildren(...items.filter((i) => !i.you).map((item) => attentionChip(item, tapFor(item))));
      later.replaceChildren(...items.filter((i) => i.you).map((item) => attentionChip(item, tapFor(item))));
    }
    const playing = Boolean(music && !music.el.hidden);
    const any = !notices.el.hidden || items.length > 0;
    row.hidden = !any;
    clear.hidden = any || playing;
    setAttr(el, 'data-mode', any && playing ? 'both' : playing ? 'music' : any ? 'items' : 'clear');
    const fitKey = [el.dataset.mode, notices.el.textContent, key, row.clientWidth].join('|');
    if (fitKey !== fitted) { fitted = fitKey; fit(); }
  }
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => { fitted = ''; }).observe(row);
  return { el, sheet: sheet.el, update, show() { music?.show?.(); }, hide() { notices.hide(); sheet.close(); music?.hide?.(); } };
}

// The phone's Home splits it in two. At the top, while there is something in it: notices, leaks and warnings.
// At the bottom, for the owner only: low batteries and devices offline (`devices`), in a card of their own.
function phoneAttention(app, settings) {
  const watch = attentionWatcher(app, settings);
  const notices = noticesRow(app, settings.notices || []);
  const sheet = attentionSheet(app);
  const chips = h('div', { class: 'att-chips' });
  const later = h('div', { class: 'att-chips' });
  const el = h('section', { class: 'ph-card ph-att', 'aria-label': 'Needs attention' }, h('div', { class: 'ph-head' }, h('h2', {}, 'Needs attention')), h('div', { class: 'ph-att-chips' }, chips, notices.el));
  const devices = h('section', { class: 'ph-card ph-att ph-att-you', 'aria-label': 'Devices to check' }, h('div', { class: 'ph-head' }, h('h2', {}, 'Devices to check'), h('span', { class: 'ph-att-note' }, icon(ATT_ICONS.you, 14), 'Only you')), h('div', { class: 'ph-att-chips' }, later));
  let drawn = '';
  function update() {
    notices.update();
    const items = watch();
    const key = JSON.stringify(items.map((i) => [i.key, i.text]));
    const urgent = items.filter((i) => !i.you);
    const own = items.filter((i) => i.you);
    if (key !== drawn) {
      drawn = key;
      const chip = (item) => attentionChip(item, () => (item.rows ? sheet.open([item], []) : item.tap?.()));
      chips.replaceChildren(...urgent.map(chip));
      later.replaceChildren(...own.map(chip));
    }
    el.hidden = notices.el.hidden && !urgent.length;
    devices.hidden = !own.length;
  }
  el.hidden = true;
  devices.hidden = true;
  return { el, devices, sheet: sheet.el, update, hide() { notices.hide(); sheet.close(); } };
}
