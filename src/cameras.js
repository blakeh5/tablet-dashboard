// The Cameras page: every camera live at once, each at its own shape and never cropped.
// Tap one for full screen. A floodlight button sits on each camera that has one, and a
// Movement tab slides out today's detections, newest first. The garage door (and, once
// asked for, the alarm) sit in the header. While the alarm is armed, the floor plans show which rooms
// have movement (see motion.js).

const CAM_FLOOD = 'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z';
const CAM_GAP = 10;
const CAM_FRESH = 5 * 60000; // a detection this recent shows in yellow
// What each kind of detection is called, from its entity ID or name. The first that matches wins.
const CAM_KINDS = [['person', 'Person'], ['people', 'Person'], ['visitor', 'Doorbell'], ['doorbell', 'Doorbell'], ['vehicle', 'Vehicle'], ['car', 'Vehicle'], ['animal', 'Animal'], ['pet', 'Animal'], ['dog', 'Animal'], ['package', 'Parcel'], ['motion', 'Movement']];
const CAM_KIND_ICONS = {
  Person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  Vehicle: 'M3 16v-4l2-5h14l2 5v4M3 16h18M7 19a2 2 0 1 0 0-4M17 19a2 2 0 1 0 0-4',
  Animal: 'M5 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM10 6a2 2 0 1 0 0-4M14 6a2 2 0 1 0 0-4M19 10a2 2 0 1 0 0-4M8 20c-2 0-2-3 0-5l4-3 4 3c2 2 2 5 0 5z',
  Doorbell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  Parcel: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
  Movement: 'M4 12h4l2-6 4 12 2-6h4',
};

const camDetects = (cam) => asList(cam.detect).map((d) => (typeof d === 'string' ? { entity: d } : d));

function camKind(hass, detect) {
  if (detect.name) return detect.name;
  const words = `${detect.entity} ${hass?.states[detect.entity]?.attributes.friendly_name || ''}`.toLowerCase();
  return CAM_KINDS.find(([word]) => words.includes(word))?.[1] || 'Movement';
}

// About when Home Assistant last started: the oldest "last changed" of all its entities, as every
// entity gets that time at a start. Worked out once a minute.
let camStart = { at: 0, worked: 0 };
function camHaStart(hass) {
  if (Date.now() - camStart.worked < 60000) return camStart.at;
  let oldest = Infinity;
  for (const st of Object.values(hass.states)) { const t = Date.parse(st.last_changed); if (t < oldest) oldest = t; }
  camStart = { at: Number.isFinite(oldest) ? oldest : 0, worked: Date.now() };
  return camStart.at;
}

// When a detection last started: now if it is on, otherwise when it last changed (when it ended).
// An "off" that only dates from Home Assistant starting up isn't movement, so it doesn't count.
function camLastSeen(hass, cams) {
  let best = null;
  for (const cam of cams) for (const d of camDetects(cam)) {
    const st = hass.states[d.entity];
    if (!st || st.state === 'unavailable' || !st.last_changed) continue;
    const at = st.state === 'on' ? Date.now() : Date.parse(st.last_changed);
    if (st.state !== 'on' && st.state !== 'off') continue;
    if (st.state === 'off' && at - camHaStart(hass) < 120000) continue;
    if (!best || at > best.at) best = { at, cam };
  }
  return best;
}

// "4 min ago" within the hour, otherwise the time.
function camAgo(at) {
  const minutes = Math.floor((Date.now() - at) / 60000);
  return minutes < 1 ? 'just now' : minutes < 60 ? `${minutes} min ago` : formatTime(new Date(at));
}

// Lays the cameras out in rows that fill the width, each picture at its own shape. A row is as tall as
// its pictures need to fill the width; if all the rows are too tall, everything shrinks together.
// Of every order and every way of splitting it into rows, the one whose smallest camera is biggest wins,
// with a bonus for rows that all have the same mix of wide and standard cameras, so it looks tidy.
// `order` keeps the cameras in the places they were first given, so opening the Movement tab only
// shrinks them. With more than 7 cameras only the given order is tried.
function camPlan(ratios, W, H, order) {
  const ids = Object.keys(ratios);
  const orders = order ? [order] : ids.length > 7 ? [ids] : camPerms(ids);
  const mix = (r) => `${r.length}:${r.filter((id) => ratios[id] > 2).length}`;
  let best = null;
  for (const p of orders) for (let m = 0; m < 1 << (p.length - 1); m++) {
    const rows = [[p[0]]];
    for (let i = 1; i < p.length; i++) if (m >> (i - 1) & 1) rows.push([p[i]]); else rows[rows.length - 1].push(p[i]);
    if (rows.length > 4) continue;
    const heights = rows.map((r) => (W - CAM_GAP * (r.length - 1)) / r.reduce((t, id) => t + ratios[id], 0));
    const gaps = CAM_GAP * (rows.length - 1);
    const scale = Math.min(1, (H - gaps) / heights.reduce((t, x) => t + x, 0));
    const smallest = Math.min(...heights.flatMap((x, i) => rows[i].map((id) => ratios[id] * (x * scale) ** 2)));
    const score = smallest * (rows.every((r) => mix(r) === mix(rows[0])) ? 1.2 : 1);
    if (!best || score > best.score + 1) best = { score, rows, heights: heights.map((x) => x * scale) };
  }
  return best;
}

function camPerms(list) {
  return list.length < 2 ? [list] : list.flatMap((x, i) => camPerms([...list.slice(0, i), ...list.slice(i + 1)]).map((p) => [x, ...p]));
}

// One camera's picture: stills every few seconds, with Home Assistant's own live view laid over them
// once it is ready. `card` replaces the live view with any card, such as a WebRTC camera card.
// The video element inside a camera card, through its shadow roots: a <video> (WebRTC or HLS),
// or the <img> of a motion-JPEG stream.
function camMedia(root, depth = 0) {
  if (!root || depth > 40) return null;
  if (root.tagName === 'VIDEO') return root;
  if (root.tagName === 'IMG' && /camera_proxy_stream/.test(root.src || '')) return root;
  for (const kid of [...(root.shadowRoot ? root.shadowRoot.children : []), ...(root.children || [])]) {
    const found = camMedia(kid, depth + 1);
    if (found) return found;
  }
  return null;
}

// Live cards start one after another, a moment apart, so six streams don't all ask at once.
let camQueue = Promise.resolve();
function camTurn() {
  const turn = camQueue.then(() => new Promise((go) => setTimeout(go, 400)));
  camQueue = turn;
  return turn;
}

function camView(app, cam, seconds, onShape, player) {
  let picture = h('img', { alt: '', draggable: 'false' });
  let loader = h('img', { alt: '', draggable: 'false' });
  const frame = h('span', { class: 'fill' });
  const liveBox = h('span', { class: 'camera-live', 'data-playing': 'false' });
  const note = h('span', { class: 'cam-note', hidden: '' });
  const el = h('span', { class: 'cam-view' }, frame, liveBox, note);
  // The WebRTC Camera card when Home Assistant has it (unless `player: home-assistant`), otherwise
  // Home Assistant's own picture card in live view; `card` on a camera picks any card.
  const liveConfig = () => {
    if (cam.card) return cam.card;
    if (cam.live === false) return null;
    if (player === 'webrtc' || (player !== 'home-assistant' && window.customElements?.get('webrtc-camera'))) {
      return { type: 'custom:webrtc-camera', entity: cam.entity, muted: true, style: 'video{object-fit:contain}' };
    }
    return {
      type: 'picture-entity', entity: cam.entity, camera_view: 'live', show_name: false, show_state: false,
      fit_mode: 'contain', tap_action: { action: 'none' }, hold_action: { action: 'none' },
    };
  };
  let live = null;
  let making = false;
  let on = false;
  let taken = 0;
  let playing = false;
  let madeAt = 0;
  let goodAt = 0;
  let lastTime = -1;
  let tries = 0;
  let watch = 0;

  // Stills carry on underneath until the live video is seen moving, and come back if it stops.
  const poll = poller(app, async () => {
    const path = app.hass.states[cam.entity]?.attributes.entity_picture;
    let ok = false;
    if (path && !problem(app.hass, cam.entity)) {
      ok = await new Promise((done) => {
        const late = setTimeout(() => done(false), 15000);
        loader.onload = () => { clearTimeout(late); done(true); };
        loader.onerror = () => { clearTimeout(late); done(false); };
        loader.src = app.hass.hassUrl(`${path}${path.includes('?') ? '&' : '?'}time=${Date.now()}`);
      });
    }
    if (ok) {
      if (loader.naturalWidth && loader.naturalHeight) onShape(loader.naturalWidth / loader.naturalHeight);
      frame.replaceChildren(loader);
      [picture, loader] = [loader, picture];
      taken = Date.now();
    }
    update();
    return ok;
  }, seconds * 1000, seconds * 1000);

  async function startLive() {
    if (!liveConfig() || live || making) return;
    making = true;
    try {
      const helpers = await window.loadCardHelpers?.();
      // Wait until the camera has its place on the page, so the card starts at its real size.
      for (let i = 0; i < 40 && on && !(el.isConnected && el.clientWidth > 0); i++) await new Promise((go) => setTimeout(go, 250));
      await camTurn();
      if (!helpers || !on || live) return;
      const card = helpers.createCardElement(liveConfig());
      card.hass = app.hass;
      live = card;
      liveBox.replaceChildren(card);
      madeAt = Date.now();
      goodAt = 0;
      lastTime = -1;
      setPlaying(false);
    } catch (err) {
      console.warn('Tablet Dashboard: camera card', err);
    } finally { making = false; }
  }

  function dropLive() {
    liveBox.replaceChildren();
    live = null;
    setPlaying(false);
  }

  function setPlaying(now) {
    if (now === playing && liveBox.dataset.playing === String(now)) return;
    playing = now;
    setAttr(liveBox, 'data-playing', now);
    if (now) poll.stop();
    else if (on) poll.start();
    update();
  }

  // Every 2 seconds: is the live video actually moving?
  // Each video's last new frame, from the browser's frame callback where it has one.
  const frames = new WeakMap();
  function watchFrames(video) {
    if (frames.has(video) || !video.requestVideoFrameCallback) return;
    frames.set(video, 0);
    const seen = () => { frames.set(video, Date.now()); if (video.isConnected) video.requestVideoFrameCallback(seen); };
    video.requestVideoFrameCallback(seen);
  }

  // Every 2 seconds: is the live video actually moving? Once it has played, short pauses keep the
  // video showing; only 20 seconds with no new picture brings the stills back.
  function check() {
    if (!on || !live) return;
    const media = camMedia(live);
    let moving = false;
    if (media?.tagName === 'VIDEO') {
      watchFrames(media);
      const frameAt = frames.get(media) || 0;
      moving = (frameAt && Date.now() - frameAt < 4000)
        || (media.readyState >= 2 && media.currentTime !== lastTime && lastTime >= 0);
      lastTime = media.currentTime;
      if (media.paused && media.readyState >= 2) media.play?.().catch(() => {});
    } else if (media) {
      moving = media.complete && media.naturalWidth > 0;
    }
    if (moving) { goodAt = Date.now(); tries = 0; }
    const since = Date.now() - (goodAt || madeAt);
    setPlaying(moving || (playing && since < 20000));
    // No new picture for 45 seconds: make the card again, less often after each failed go.
    if (since > 45000 * Math.min(4, 1 + tries)) { tries += 1; dropLive(); startLive(); }
  }

  function update() {
    if (live) live.hass = app.hass;
    const bad = problem(app.hass, cam.entity);
    const old = !playing && Date.now() - taken > 60000;
    note.hidden = !bad && !old;
    if (!note.hidden) setText(note, bad || (taken ? `Picture from ${formatTime(new Date(taken))}` : 'No picture yet'));
  }

  // With the screen off or the app in the background, the live video stops; it starts again when seen.
  function goLive() { tries = 0; startLive(); clearInterval(watch); watch = setInterval(check, 2000); }
  function seen() {
    if (!on) return;
    if (document.hidden) { clearInterval(watch); dropLive(); } else goLive();
  }

  return {
    el,
    update,
    start() {
      if (on) return;
      on = true;
      poll.start();
      document.addEventListener('visibilitychange', seen);
      if (!document.hidden) goLive();
    },
    stop() { on = false; poll.stop(); clearInterval(watch); document.removeEventListener('visibilitychange', seen); dropLive(); },
  };
}

function camerasPage(app, page, settings) {
  const cams = asList(settings.cameras).filter((c) => c?.entity);
  if (!cams.length) return basicPage(app, page, settings);
  const seconds = settings.camera_seconds ?? 10;
  const keyOf = (cam) => cam.entity;
  const ratios = {};
  for (const cam of cams) ratios[keyOf(cam)] = Number(store.get(`shape.${cam.entity}`, 0)) || cam.shape || 16 / 9;
  let order = null;
  let logOpen = false;
  let full = null; // the camera open full screen
  let shown = false;

  // ---- Movement: today's detections from Home Assistant's history, plus any that start while the page is open.
  let events = [];
  let loaded = 0;
  const lastOn = {};
  const detects = cams.flatMap((cam) => camDetects(cam).map((d) => ({ ...d, cam })));
  const startOfDay = () => new Date(new Date().setHours(0, 0, 0, 0)).getTime();
  function addEvent(d, at) {
    // A camera's motion sensor fires with its person or vehicle sensor: within a minute, the more telling one stays.
    const kind = camKind(app.hass, d);
    const near = events.find((e) => e.cam === d.cam && Math.abs(e.at - at) < 60000);
    if (near) {
      if (near.kind === 'Movement' && kind !== 'Movement') near.kind = kind;
      return;
    }
    events.push({ cam: d.cam, kind, at });
  }
  const historyPoll = poller(app, async () => {
    const ids = detects.map((d) => d.entity).filter((id) => app.hass.states[id]);
    if (!ids.length) return true;
    const from = startOfDay();
    const found = await app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date().toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false,
    });
    events = [];
    for (const d of detects) {
      for (const x of found[d.entity] || []) {
        const at = (x.lc ?? x.lu) * 1000;
        if (x.s === 'on' && at >= from) addEvent(d, at);
      }
      const st = app.hass.states[d.entity];
      if (st?.state === 'on') lastOn[d.entity] = st.last_changed;
    }
    events.sort((a, b) => b.at - a.at);
    loaded = Date.now();
    drawLog();
    return true;
  }, 15 * 60000, 60000);

  function watchDetections() {
    let added = false;
    for (const d of detects) {
      const st = app.hass.states[d.entity];
      if (st?.state !== 'on' || lastOn[d.entity] === st.last_changed) continue;
      lastOn[d.entity] = st.last_changed;
      if (!loaded) continue;
      addEvent(d, Date.parse(st.last_changed) || Date.now());
      added = true;
    }
    if (added) { events.sort((a, b) => b.at - a.at); drawLog(); }
    // A new day starts with an empty list.
    if (loaded && loaded < startOfDay()) historyPoll.now();
  }

  // ---- Camera tiles
  const tiles = cams.map((cam) => {
    const view = camView(app, cam, seconds, (ratio) => setShape(cam, ratio), settings.player);
    const seen = h('span', { class: 'cam-seen', hidden: '' });
    const flood = cam.floodlight ? floodButton(cam, false) : null;
    const el = h('div', { class: 'cam' },
      h('button', { class: 'cam-open', type: 'button', 'aria-label': `${cam.name || 'Camera'}, full screen`, onclick: () => openFull(cam) }, view.el),
      seen, flood?.el);
    return { cam, view, el, seen, flood };
  });
  const grid = h('div', { class: 'cam-grid' }, tiles.map((t) => t.el));

  function setShape(cam, ratio) {
    const key = keyOf(cam);
    if (!(ratio > 0.2 && ratio < 6) || Math.abs(ratios[key] - ratio) < 0.01) return;
    ratios[key] = ratio;
    store.set(`shape.${cam.entity}`, ratio.toFixed(3));
    order = null;
    layout();
  }

  let size = '';
  function layout() {
    const W = grid.clientWidth;
    const H = grid.clientHeight;
    if (!W || !H) return;
    size = `${W}x${H}`;
    const plan = camPlan(ratios, W, H, order);
    order ??= plan.rows.flat();
    const total = plan.heights.reduce((t, x) => t + x, 0) + CAM_GAP * (plan.rows.length - 1);
    let y = (H - total) / 2;
    plan.rows.forEach((row, i) => {
      const height = plan.heights[i];
      const width = row.reduce((t, id) => t + ratios[id] * height, 0) + CAM_GAP * (row.length - 1);
      let x = (W - width) / 2;
      // Standard cameras on the left, wide ones on the right, so the rows line up.
      for (const id of [...row].sort((a, b) => ratios[a] - ratios[b])) {
        const tile = tiles.find((t) => keyOf(t.cam) === id);
        const w = ratios[id] * height;
        Object.assign(tile.el.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${height}px` });
        x += w + CAM_GAP;
      }
      y += height + CAM_GAP;
    });
  }
  const resized = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (`${grid.clientWidth}x${grid.clientHeight}` !== size) layout(); }) : null;
  resized?.observe(grid);

  // ---- Floodlights
  function floodButton(cam, big) {
    const label = big ? h('span', {}) : null;
    const el = h('button', { class: big ? 'cam-flood big' : 'cam-flood', type: 'button', 'aria-label': `${cam.name || 'Camera'} floodlight`, onclick: tap }, icon(CAM_FLOOD, big ? 28 : 26), label);
    holdHistory(el, cam.floodlight);
    let busy = false;
    async function tap() {
      if (busy || !app.connected || problem(app.hass, cam.floodlight)) return;
      busy = true;
      const on = app.hass.states[cam.floodlight].state === 'on';
      update();
      await runFor(app, 'Floodlight', [{ action: `light.turn_${on ? 'off' : 'on'}`, target: { entity_id: cam.floodlight } }]);
      busy = false;
      update();
    }
    function update() {
      const bad = problem(app.hass, cam.floodlight);
      const on = !bad && app.hass.states[cam.floodlight].state === 'on';
      setAttr(el, 'aria-pressed', on);
      setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
      if (label) setText(label, bad || (busy ? 'Sending' : `Floodlight ${on ? 'on' : 'off'}`));
    }
    return { el, update };
  }

  // ---- Full screen
  const fullView = h('div', { class: 'fill' });
  const fullSeen = h('span', { class: 'cam-seen', hidden: '' });
  const fullFlood = h('div', {});
  let fullParts = null;
  const step = (by) => { const i = cams.indexOf(full); openFull(cams[(i + by + cams.length) % cams.length]); };
  const fullEl = h('div', { class: 'cam-full', hidden: '', role: 'dialog', 'aria-label': 'Camera' },
    fullView, fullSeen, fullFlood,
    h('button', { class: 'cam-close', type: 'button', onclick: () => closeFull() }, 'Close'),
    cams.length > 1 ? h('button', { class: 'cam-step left', type: 'button', 'aria-label': 'Previous camera', onclick: () => step(-1) }, icon(CHEVRON, 34)) : null,
    cams.length > 1 ? h('button', { class: 'cam-step right', type: 'button', 'aria-label': 'Next camera', onclick: () => step(1) }, icon(CHEVRON, 34)) : null);

  function openFull(cam) {
    if (full === cam) return;
    fullParts?.view.stop();
    full = cam;
    // Only one stream while full screen is open: the grid's stop until it closes.
    for (const t of tiles) t.view.stop();
    const view = camView(app, cam, seconds, (ratio) => setShape(cam, ratio), settings.player);
    const flood = cam.floodlight ? floodButton(cam, true) : null;
    fullParts = { view, flood };
    fullView.replaceChildren(view.el);
    fullFlood.replaceChildren(...(flood ? [flood.el] : []));
    fullEl.hidden = false;
    view.start();
    update();
  }
  function closeFull() {
    if (!full) return;
    fullParts?.view.stop();
    fullParts = null;
    full = null;
    fullEl.hidden = true;
    fullView.replaceChildren();
    if (shown) for (const t of tiles) t.view.start();
    update();
  }

  // ---- Movement tab
  const list = h('div', { class: 'cam-log-list' });
  const logNote = h('span', { class: 'card-note' }, 'Today');
  const logCard = h('section', { class: 'card cam-log', 'aria-label': 'Movement' }, h('div', { class: 'card-head' }, h('h2', {}, 'Movement'), logNote), list);
  const fold = h('button', { class: 'cam-fold', type: 'button', 'aria-label': 'Show movement', onclick: () => { logOpen = !logOpen; drawFold(); } }, icon(CHEVRON, 22), h('span', {}, 'Movement'));
  const logBox = h('div', { class: 'cam-logbox' }, logCard);
  logBox.addEventListener('transitionend', (e) => { if (e.target === logBox) layout(); });
  const hasLog = detects.length > 0;

  function drawFold() {
    setAttr(body, 'data-open', logOpen);
    setAttr(fold, 'aria-label', logOpen ? 'Hide movement' : 'Show movement');
    if (logOpen) drawLog();
    requestAnimationFrame(layout);
  }

  let drawnLog = '';
  function drawLog() {
    const rows = events.slice(0, 40);
    const key = JSON.stringify([loaded > 0, rows.map((e) => [e.cam.entity, e.kind, e.at]), Math.floor(Date.now() / 60000)]);
    if (key === drawnLog) return;
    drawnLog = key;
    if (!rows.length) {
      list.replaceChildren(h('p', { class: 'mute' }, loaded ? 'Nothing yet today' : 'Loading'));
      return;
    }
    list.replaceChildren(...rows.map((e) => h('button', { class: 'cam-event', type: 'button', onclick: () => openFull(e.cam) },
      icon(CAM_KIND_ICONS[e.kind] || CAM_KIND_ICONS.Movement, 26),
      h('span', { class: 'cam-event-what' }, h('b', {}, e.kind), h('span', { class: 'mute' }, e.cam.name || '')),
      h('span', { class: 'mute' }, camAgo(e.at)))));
  }

  // ---- Header: garage door and alarm
  const door = settings.door ? createTile(app, { confirm: true, ...settings.door }, 'fav') : null; // always two taps
  const alarm = typeof settings.alarm === 'string' ? settings.alarm : null;
  const alarmState = h('span', { class: 'cam-alarm-state' });
  let disarmAsk = 0;
  const arm = (mode) => async () => {
    if (!app.connected || problem(app.hass, alarm)) return;
    await runFor(app, 'Alarm', [{ action: `alarm_control_panel.alarm_arm_${mode}`, target: { entity_id: alarm } }]);
  };
  const armButtons = alarm ? ['home', 'away', 'night'].map((mode) => ({ mode, el: h('button', { class: 'cam-arm', type: 'button', onclick: arm(mode) }, ALARM_TEXT[`armed_${mode}`]) })) : [];
  const disarm = alarm ? h('button', { class: 'cam-arm', type: 'button', onclick: async () => {
    if (!app.connected || problem(app.hass, alarm)) return;
    // When the alarm needs a code: Home Assistant's own window has the keypad.
    if (app.hass.states[alarm].attributes.code_format) return app.openHistory(alarm, 'info');
    if (!disarmAsk) { disarmAsk = setTimeout(() => { disarmAsk = 0; update(); }, 4000); return update(); }
    clearTimeout(disarmAsk);
    disarmAsk = 0;
    update();
    await runFor(app, 'Alarm', [{ action: 'alarm_control_panel.alarm_disarm', target: { entity_id: alarm } }]);
  } }) : null;
  if (alarm) holdHistory(alarmState, alarm);
  const alarmBox = alarm ? h('div', { class: 'cam-alarm', 'aria-label': 'Alarm' }, alarmState, armButtons.map((b) => b.el), disarm) : null;

  // ---- Motion on the floor plans, beside the cameras while the alarm is armed.
  const motion = settings.motion ? createMotionPlans(app, settings.motion) : null;
  if (motion && !motion.has) console.warn('Tablet Dashboard: cameras motion has no rooms with a plan');
  const motionBox = motion?.has ? h('div', { class: 'cam-motion', hidden: '' }, motion.el) : null;
  let motionOn = false;
  function drawMotion() {
    if (!motionBox) return;
    const want = motionWanted(app.hass, settings.motion, motionAlarm(settings));
    if (want !== motionOn) {
      motionOn = want;
      motionBox.hidden = !want;
      if (want && shown) motion.show(); else motion.hide();
      requestAnimationFrame(layout);
    }
    if (want) motion.update();
  }

  const body = h('div', { class: 'cam-body', 'data-open': 'false' }, grid, motionBox, hasLog ? fold : null, hasLog ? logBox : null);
  const el = h('section', { class: 'page cams', 'aria-label': page.name },
    h('div', { class: 'cam-head' }, h('h1', {}, page.name), h('div', { class: 'cam-head-right' }, alarmBox, door?.el)),
    body, fullEl);

  function drawSeen(target, cam) {
    const last = events.find((e) => e.cam === cam);
    const today = last && last.at >= startOfDay();
    target.hidden = !today;
    if (!today) return;
    setText(target, `${last.kind} ${camAgo(last.at)}`);
    setAttr(target, 'data-new', Date.now() - last.at < CAM_FRESH);
  }

  function update() {
    if (!app.hass) return;
    watchDetections();
    for (const t of tiles) { t.view.update(); t.flood?.update(); drawSeen(t.seen, t.cam); }
    if (full) { fullParts.view.update(); fullParts.flood?.update(); drawSeen(fullSeen, full); }
    door?.update();
    if (alarm) {
      const state = app.hass.states[alarm]?.state;
      setText(alarmState, STATUS.alarm(app.hass, { entity: alarm }));
      setAttr(alarmState, 'data-alert', ['triggered', 'pending'].includes(state));
      for (const b of armButtons) setAttr(b.el, 'aria-pressed', state === `armed_${b.mode}`);
      disarm.hidden = !state || state === 'disarmed';
      setAttr(disarm, 'data-asking', Boolean(disarmAsk));
      setText(disarm, disarmAsk ? 'Tap again' : 'Disarm');
    }
    if (logOpen) drawLog();
    drawMotion();
  }
  // The fading and the "min" times move on with the clock, not only with Home Assistant.
  const motionTick = motionBox ? poller(app, async () => { drawMotion(); return true; }, 30000) : null;

  return {
    el,
    update,
    show() {
      shown = true;
      if (!full) for (const t of tiles) t.view.start();
      else fullParts?.view.start();
      if (hasLog) historyPoll.start();
      if (motionOn) motion.show();
      motionTick?.start();
      requestAnimationFrame(layout);
    },
    hide() {
      shown = false;
      for (const t of tiles) t.view.stop();
      fullParts?.view.stop();
      historyPoll.stop();
      motion?.hide();
      motionTick?.stop();
      door?.stop();
    },
    // Back to the grid with the Movement tab folded, as after a fresh start.
    idle() {
      closeFull();
      for (const t of tiles) t.view.stop();
      if (logOpen) { logOpen = false; drawFold(); }
    },
  };
}
