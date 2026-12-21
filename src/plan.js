// Floor plans: each room outlined by how its temperature sits against the comfortable band, with a glow where a light is on.
// Built to be shared: Home shows both floors small; the Air con page shows them larger.

// How a room's outline looks for a temperature against the comfortable band, [low, high].
// Inside the band it is on target: a thin, faint green. Outside it turns blue (cooler) or orange
// (warmer), and a little darker, thicker and stronger the further out, reaching its strongest 4 degrees out.
function roomOutline(temp, band) {
  if (temp == null || !band) return null;
  const [low, high] = band;
  if (temp >= low && temp <= high) return { colour: '#3cc77a', width: 1.5, alpha: 0.45, word: 'comfy' };
  const off = temp > high ? temp - high : temp - low;
  const k = Math.min(1, Math.abs(off) / 4);
  const [light, dark] = off > 0 ? ['#ffc27a', '#d9560f'] : ['#9ecbf5', '#2f6fc4'];
  return { colour: mixColour(light, dark, k), width: Math.round((2 + k * 2) * 2) / 2, alpha: 0.6 + k * 0.3, word: off > 0 ? 'warm' : 'cool' };
}

// A room's shape on the plan, as corner points in % of the view. `plan` is either a box
// ([left, top, width, height]) or a list of corners ([[x, y], ...]) for a room that isn't a rectangle.
function roomShape(plan) {
  if (!plan) return null;
  if (Array.isArray(plan[0])) return plan.map(([x, y]) => [Number(x), Number(y)]);
  const [l, t, w, hh] = plan.map(Number);
  return [[l, t], [l + w, t], [l + w, t + hh], [l, t + hh]];
}

// Pictures in Home Assistant's media library need a signed address each time they're loaded.
async function mediaUrl(app, url) {
  const signed = url.startsWith('media-source://') ? (await app.hass.callWS({ type: 'media_source/resolve_media', media_content_id: url })).url : url;
  return app.hass.hassUrl(signed);
}

// The comfortable band: `comfort` as [low, high], or one target with 2 degrees either side. 20 to 24 if not set.
function comfortBand(comfort) {
  if (Array.isArray(comfort)) return [Math.min(...comfort), Math.max(...comfort)];
  return typeof comfort === 'number' && comfort > 0 ? [comfort - 2, comfort + 2] : [20, 24];
}

// A room's temperature, from its own sensor only. A room without one, or one reading 0 (a sensor that
// has lost its value), shows no temperature and no outline.
function roomTemperature(hass, room) {
  const t = room.temperature ? numberOf(hass, room.temperature) : null;
  return t == null || t === 0 ? null : t;
}

// A ceiling fan's speed, 0 when its power flag is off, null with no reading.
function fanSpeed(hass, f) {
  if (!f) return null;
  if (f.power && hass.states[f.power]?.state === 'off') return 0;
  const n = numberOf(hass, f.speed);
  return n == null ? null : Math.max(0, Math.round(n));
}

// A small ceiling fan: three blades round a hub.
function fanIcon() {
  return svg('svg', { class: 'fan-icon', viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' },
    [0, 120, 240].map((a) => svg('path', { d: 'M12 12c-1.2-2.6-1-6.4 1.2-8.4 1.6-1.4 3.6-.6 3.4 1.3-.2 2.4-2.1 4.7-4.6 7.1z', transform: `rotate(${a} 12 12)` })),
    svg('circle', { cx: 12, cy: 12, r: 2 }));
}

function planRoom(app, room, options) {
  const temp = h('span', { class: 'plan-temp' });
  const humid = h('span', { class: 'plan-humid' });
  const edge = svg('polygon', { class: 'plan-edge', 'vector-effect': 'non-scaling-stroke' });
  // On Home a room opens the Air con page; the Air con page gives its own `tap`.
  const el = h('button', { class: 'plan-room', type: 'button', 'aria-label': room.name, onclick: () => (options.tap ? options.tap(room) : app.open(options.open || 'aircon')) },
    svg('svg', { class: 'plan-outline', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, edge),
    h('span', { class: 'plan-name' }, room.name), temp, humid);
  // A room whose ceiling fan is on shows a fan and its speed in the top left corner.
  const fanNum = h('span', {});
  const fanTag = room.fan ? h('span', { class: 'plan-fan', hidden: '' }, fanIcon(), fanNum) : null;
  if (fanTag) el.append(fanTag);
  // Home only: a purple dot in the bottom left for a few minutes after the room's motion sensor saw movement.
  const moves = options.movement?.(room) || null;
  const moveDot = moves ? h('span', { class: 'plan-move', hidden: '' }) : null;
  if (moveDot) el.append(moveDot);
  const shape = options.placed ? roomShape(room.plan) : null;
  if (shape) {
    // The button covers the room's bounds and is cut to its shape, so the outline sits just inside the walls.
    const xs = shape.map((p) => p[0]); const ys = shape.map((p) => p[1]);
    const left = Math.min(...xs); const top = Math.min(...ys);
    const width = Math.max(...xs) - left; const height = Math.max(...ys) - top;
    el.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%`;
    const inner = shape.map(([x, y]) => [((x - left) * 100) / width, ((y - top) * 100) / height]);
    edge.setAttribute('points', inner.map((p) => p.map((n) => n.toFixed(2)).join(',')).join(' '));
    el.style.clipPath = `polygon(${inner.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`;
    if (inner.length !== 4) el.classList.add('shaped');
  } else {
    edge.setAttribute('points', '0,0 100,0 100,100 0,100');
  }
  holdHistory(el, room.temperature);
  return {
    el,
    update() {
      const { hass } = app;
      const t = roomTemperature(hass, room);
      const look = roomOutline(t, comfortBand(options.comfort));
      // A room whose air con zone is off has a dashed outline, grey when its sensor gives no reading.
      // A room with no temperature sensor at all has no outline.
      const off = Boolean(room.temperature && options.isOff?.(room));
      setText(temp, t == null ? '' : `${t.toFixed(1)}°`);
      const wet = humidNote(room.humidity ? numberOf(hass, room.humidity) : null, app.config.humidity_range);
      setText(humid, wet?.text || '');
      setAttr(humid, 'data-tone', wet?.tone || '');
      // Twice the width, since the outer half of the line is cut off at the room's edge.
      setAttr(edge, 'style', look ? `stroke:${look.colour};stroke-opacity:${look.alpha.toFixed(2)};stroke-width:${look.width * 2}px` : off ? 'stroke:#8a98a8;stroke-opacity:.85;stroke-width:4px' : 'stroke:none');
      setAttr(el, 'data-off', off);
      setAttr(el, 'data-look', look?.word || '');
      setAttr(el, 'data-lit', asList(room.lights).some((id) => hass.states[id]?.state === 'on'));
      if (moveDot) {
        const m = motionState(hass, moves, (options.movementMinutes || 5) * 60000);
        moveDot.hidden = !(m.look === 'now' || m.look === 'recent');
        setAttr(moveDot, 'data-now', m.look === 'now');
      }
      if (fanTag) {
        const speed = fanSpeed(hass, room.fan);
        fanTag.hidden = !(speed > 0);
        setText(fanNum, speed > 0 ? String(speed) : '');
        setAttr(el, 'aria-label', speed > 0 ? `${room.name}, fan ${speed}` : room.name);
      }
    },
  };
}

// One floor. With a picture and a view it draws the plan, rooms placed by their `plan` boxes;
// without, the rooms sit side by side so the outlines still show.
function createFloorPlan(app, name, rooms, picture, options) {
  const placed = Boolean(picture?.picture) && rooms.some((r) => r.plan);
  // On a plan, a room needs its box; without a plan, every room shows.
  const parts = rooms.filter((r) => !placed || r.plan).map((r) => planRoom(app, r, { ...options, placed }));
  const img = h('img', { alt: '', draggable: 'false', hidden: '' });
  const view = picture?.view || [0, 0, 100, 100];
  // The picture is stretched so only its `view` part ([left, top, width, height] in %) fills the box.
  img.style.cssText = `width:${(10000 / view[2]).toFixed(3)}%;height:${(10000 / view[3]).toFixed(3)}%;left:${(-view[0] * 100 / view[2]).toFixed(3)}%;top:${(-view[1] * 100 / view[3]).toFixed(3)}%`;
  const box = h('div', { class: placed ? 'plan-box' : 'plan-box plain' }, placed ? img : null, parts.map((p) => p.el));
  if (placed) box.style.aspectRatio = picture.ratio || 1.6;
  const el = h('div', { class: 'plan' }, box, h('span', { class: 'plan-floor' }, name));
  const load = placed ? poller(app, async () => {
    try {
      img.src = await mediaUrl(app, picture.picture);
      await img.decode();
      // The real shape of the view, now the picture's size is known.
      if (!picture.ratio) box.style.aspectRatio = ((img.naturalWidth * view[2]) / (img.naturalHeight * view[3])).toFixed(4);
      img.hidden = false;
      return true;
    } catch { return false; }
  }, DAY) : null;
  return {
    el,
    update() { parts.forEach((p) => p.update()); },
    show() { load?.start(); },
    hide() { load?.stop(); },
  };
}
