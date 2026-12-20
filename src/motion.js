// Motion on the floor plans. Each room with a motion sensor is shaded red while it sees movement,
// then stays marked in amber, fading, for a few minutes after. Shown on the Cameras page (tablet
// and phone) while the alarm is armed, or always with `show: always`.

const MOTION_ARMED = ['armed_home', 'armed_away', 'armed_night', 'armed_vacation', 'armed_custom_bypass', 'arming', 'pending', 'triggered'];
const MOTION_FLOORS = [['down', 'Downstairs'], ['up', 'Upstairs']];

// The alarm the panel follows: motion's own `alarm`, else the Cameras page's `alarm`, else its alarm status line.
function motionAlarm(settings) {
  const pick = settings.motion?.alarm || settings.alarm || (settings.status?.type === 'alarm' && settings.status.entity);
  return typeof pick === 'string' ? pick : null;
}

// Is the panel wanted now? Only while the alarm is armed, unless `show: always`.
function motionWanted(hass, motion, alarm) {
  if (!motion) return false;
  if (motion.show === 'always') return true;
  const state = alarm && hass?.states[alarm]?.state;
  return MOTION_ARMED.includes(state);
}

// A room's sensors: one entity or a list.
const motionIds = (room) => asList(room.entity).filter((id) => typeof id === 'string' && id);

// How a room stands: 'now' while any of its sensors is on; 'recent' with `ago` (ms) for `recent`
// minutes after the last one went off; 'quiet'; or 'missing' when none of its sensors can be read.
// An "off" that only dates from Home Assistant starting up isn't movement, so it doesn't count.
function motionState(hass, room, recentMs) {
  const ids = motionIds(room);
  const states = ids.map((id) => hass.states[id]).filter((st) => st && st.state !== 'unavailable' && st.state !== 'unknown');
  if (!states.length) return { look: 'missing' };
  if (states.some((st) => st.state === 'on')) return { look: 'now', at: Date.now() };
  const ended = Math.max(...states.map((st) => Date.parse(st.last_changed) || 0));
  const ago = Date.now() - ended;
  if (ended && ago < recentMs && ended - camHaStart(hass) > 120000) return { look: 'recent', ago, at: ended };
  return { look: 'quiet', at: ended };
}

function motionAgo(ms) {
  const minutes = Math.floor(ms / 60000);
  return minutes < 1 ? 'Just now' : `${minutes} min`;
}

function motionRoom(app, room) {
  const shape = roomShape(room.plan);
  const xs = shape.map((p) => p[0]); const ys = shape.map((p) => p[1]);
  const left = Math.min(...xs); const top = Math.min(...ys);
  const width = Math.max(...xs) - left; const height = Math.max(...ys) - top;
  const inner = shape.map(([x, y]) => [((x - left) * 100) / width, ((y - top) * 100) / height]);
  const edge = svg('polygon', { class: 'motion-edge', 'vector-effect': 'non-scaling-stroke', points: inner.map((p) => p.map((n) => n.toFixed(2)).join(',')).join(' ') });
  const name = h('span', { class: 'motion-name' }, room.name);
  const when = h('span', { class: 'motion-when' });
  const ids = motionIds(room);
  // Tap for the room's motion history (its first sensor).
  const el = h('button', { class: 'motion-room', type: 'button', 'aria-label': room.name, 'data-look': 'quiet', onclick: () => ids[0] && app.openHistory(ids[0]) },
    svg('svg', { class: 'motion-shape', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, edge));
  el.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%;clip-path:polygon(${inner.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`;
  // The name and time sit on their own layer, over the middle of the room, so a narrow room's label
  // can spill over its walls instead of being cut off.
  const label = h('span', { class: 'motion-label', 'aria-hidden': 'true' }, name, when);
  label.style.cssText = `left:${left + width / 2}%;top:${top + height / 2}%`;
  return {
    room,
    el,
    label,
    update(recentMs) {
      const s = motionState(app.hass, room, recentMs);
      setAttr(el, 'data-look', s.look);
      setAttr(label, 'data-look', s.look);
      // Amber fades from strong to faint over the `recent` minutes.
      el.style.setProperty('--fade', s.look === 'recent' ? (1 - (s.ago / recentMs) * 0.75).toFixed(2) : '1');
      setText(when, s.look === 'now' ? 'Now' : s.look === 'recent' ? motionAgo(s.ago) : '');
      setAttr(el, 'aria-label', s.look === 'now' ? `${room.name}, movement now` : s.look === 'recent' ? `${room.name}, movement ${motionAgo(s.ago)} ago` : room.name);
      return s;
    },
  };
}

// Both floors, each over its plan picture. `plans.<floor>` may give its own `view` and `picture`;
// either left out comes from Home's `plans`.
function createMotionPlans(app, motion, options = {}) {
  const home = app.config.pages.home || {};
  const recentMs = Math.max(1, Number(motion.recent) || 10) * 60000;
  const floors = MOTION_FLOORS.filter(([f]) => asList(motion[f]).some((r) => r?.plan)).map(([f, title]) => {
    const picture = { ...(home.plans?.[f] || {}), ...(motion.plans?.[f] || {}) };
    const view = picture.view || [0, 0, 100, 100];
    const rooms = asList(motion[f]).filter((r) => r?.plan).map((r) => motionRoom(app, r));
    const img = h('img', { alt: '', draggable: 'false', hidden: '' });
    img.style.cssText = `width:${(10000 / view[2]).toFixed(3)}%;height:${(10000 / view[3]).toFixed(3)}%;left:${(-view[0] * 100 / view[2]).toFixed(3)}%;top:${(-view[1] * 100 / view[3]).toFixed(3)}%`;
    const box = h('div', { class: 'motion-box' }, img, rooms.map((r) => r.el), rooms.map((r) => r.label));
    if (picture.ratio) box.style.aspectRatio = picture.ratio;
    const el = h('div', { class: 'motion-floor' }, box, h('span', { class: 'plan-floor' }, title));
    // `width` (in % of the card) draws a floor smaller than the card, so both floors can share one scale.
    if (Number(picture.width) > 0 && Number(picture.width) < 100) el.style.width = `${Number(picture.width)}%`;
    const load = picture.picture ? poller(app, async () => {
      try {
        img.src = await mediaUrl(app, picture.picture);
        await img.decode();
        if (!picture.ratio) box.style.aspectRatio = ((img.naturalWidth * view[2]) / (img.naturalHeight * view[3])).toFixed(4);
        img.hidden = false;
        return true;
      } catch { return false; }
    }, DAY) : null;
    if (!picture.picture) box.classList.add('no-picture');
    return { el, rooms, load, box };
  });

  const note = h('span', { class: 'card-note' });
  const missing = h('p', { class: 'motion-missing', hidden: '' });
  const el = h('section', { class: `card motion ${options.cls || ''}`.trim(), 'aria-label': 'Motion' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Motion'), note),
    h('div', { class: 'motion-floors' }, floors.map((f) => f.el)), missing);

  return {
    el,
    has: floors.length > 0,
    update() {
      if (!app.hass) return;
      let latest = null;
      let lost = 0;
      const nowRooms = [];
      for (const f of floors) for (const r of f.rooms) {
        const s = r.update(recentMs);
        if (s.look === 'missing') lost++;
        if (s.look === 'now') nowRooms.push(r.room.name);
        else if (s.look === 'recent' && (!latest || s.at > latest.at)) latest = { name: r.room.name, at: s.at };
      }
      // The line under the title: who is moving now, else the latest movement, else Quiet.
      setText(note, nowRooms.length ? `Now: ${nowRooms.join(', ')}` : latest ? `${latest.name} ${motionAgo(Date.now() - latest.at).toLowerCase()}${latest.at < Date.now() - 60000 ? ' ago' : ''}` : 'Quiet');
      setAttr(note, 'data-alert', nowRooms.length > 0);
      missing.hidden = !lost;
      setText(missing, `Dashed: no sensor reading for ${lost === 1 ? '1 room' : `${lost} rooms`}`);
    },
    show() { floors.forEach((f) => f.load?.start()); },
    hide() { floors.forEach((f) => f.load?.stop()); },
  };
}
