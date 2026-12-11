// Floor plans: each room outlined by how far it is from its target temperature, with a glow where a light is on.
// Built to be shared: Home shows both floors small; a later Air con page can show them large.

// How a room's outline looks for a temperature against its target.
// Within half a degree it is a faint green. Further off it turns blue (cooler) or orange (warmer),
// darker, thicker and more solid the further it is, up to 4 degrees.
function roomOutline(temp, target) {
  if (temp == null || target == null) return null;
  const off = temp - target;
  if (Math.abs(off) <= 0.5) return { colour: '#3cc77a', width: 2, alpha: 0.5, word: 'comfy' };
  const k = Math.min(1, (Math.abs(off) - 0.5) / 3.5);
  const [light, dark] = off > 0 ? ['#ffc27a', '#c2410c'] : ['#9ecbf5', '#1d5fb4'];
  return { colour: mixColour(light, dark, k), width: Math.round(3 + k * 4), alpha: 0.75 + k * 0.25, word: off > 0 ? 'warm' : 'cool' };
}

// Pictures in Home Assistant's media library need a signed address each time they're loaded.
async function mediaUrl(app, url) {
  const signed = url.startsWith('media-source://') ? (await app.hass.callWS({ type: 'media_source/resolve_media', media_content_id: url })).url : url;
  return app.hass.hassUrl(signed);
}

// The target for a room: its zone's own target, else the air con's, else the comfort setting.
function roomTarget(hass, room, aircon, comfort) {
  for (const id of [room.zone, aircon]) {
    const t = id && Number(hass.states[id]?.attributes.temperature);
    if (Number.isFinite(t) && t > 0) return t;
  }
  return comfort ?? null;
}

// A room's temperature: its own sensor, else what its zone reports.
function roomTemperature(hass, room) {
  if (room.temperature) return numberOf(hass, room.temperature);
  const t = room.zone && Number(hass.states[room.zone]?.attributes.current_temperature);
  return Number.isFinite(t) ? t : null;
}

function planRoom(app, room, options) {
  const temp = h('span', { class: 'plan-temp' });
  const el = h('button', { class: 'plan-room', type: 'button', 'aria-label': room.name, onclick: () => app.open(options.open || 'aircon') },
    h('span', { class: 'plan-name' }, room.name), temp);
  const box = room.plan;
  if (box) el.style.cssText = `left:${box[0]}%;top:${box[1]}%;width:${box[2]}%;height:${box[3]}%`;
  holdHistory(el, room.temperature || room.zone);
  return {
    el,
    update() {
      const { hass } = app;
      const t = roomTemperature(hass, room);
      const look = roomOutline(t, roomTarget(hass, room, options.aircon, options.comfort));
      setText(temp, t == null ? '' : `${t.toFixed(1)}°`);
      setStyle(el, 'boxShadow', look ? `inset 0 0 0 ${look.width}px ${look.colour}${Math.round(look.alpha * 255).toString(16).padStart(2, '0')}` : 'none');
      setAttr(el, 'data-look', look?.word || '');
      setAttr(el, 'data-lit', asList(room.lights).some((id) => hass.states[id]?.state === 'on'));
    },
  };
}

// One floor. With a picture and a view it draws the plan, rooms placed by their `plan` boxes;
// without, the rooms sit side by side so the outlines still show.
function createFloorPlan(app, name, rooms, picture, options) {
  const placed = Boolean(picture?.picture) && rooms.some((r) => r.plan);
  // On a plan, a room needs its box; without a plan, every room shows.
  const parts = rooms.filter((r) => !placed || r.plan).map((r) => planRoom(app, r, options));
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
