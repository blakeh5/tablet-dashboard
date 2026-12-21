// Hand back: a sheet that says what Smart AC would do if it were given back control, before anyone taps.
// Two kinds of hand-back: ending the pause (`smart.resume`), which leaves dampers and fans set by hand
// alone, and `smart.resume_manual`, which hands those back too. Shown from the Air con page and from
// Smart AC thinking. Everything comes from the plan sensor (`plan.dampers`, `plan.fans`), so it is
// what Smart AC wants now; it checks again every few minutes.

function handbackSettings(config) {
  const home = config.pages.home || {};
  const air = config.pages.aircon || {};
  const smart = { ...(home.aircon?.smart || {}), ...(air.smart || {}) };
  if (!smart.resume) return null;
  const rooms = ['up', 'down'].flatMap((f) => asList((air.rooms || home.rooms)?.[f])).filter((r) => r?.name);
  return { smart, rooms, entity: air.entity || home.aircon?.entity || null };
}

function handbackSheet(app) {
  const s = handbackSettings(app.config);
  if (!s) return null;
  const body = h('div', { class: 'hb-body' });
  const close = () => { shade.hidden = true; drawn = ''; };
  const sheet = h('div', { class: 'sheet hb-sheet', role: 'dialog', 'aria-label': 'Hand back to Smart AC' },
    h('div', { class: 'hb-head' }, h('h2', {}, 'Hand back to Smart AC'), h('button', { type: 'button', class: 'hb-close', onclick: close }, 'Close')),
    body);
  const shade = h('div', { class: 'shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  let drawn = '';

  const st = (id) => (id ? app.hass.states[id] : null);
  const pausedUntil = () => {
    const t = st(s.smart.paused_until)?.attributes.timestamp * 1000;
    return t > Date.now() ? new Date(t) : null;
  };
  const clock = (text) => String(text || '').replace(/\s*([AP])M$/i, (m, x) => ` ${x.toLowerCase()}m`);
  const nameKey = (room) => String(room.smart_name || room.name).toLowerCase();
  const acWords = (mode, setpoint, fan) => {
    if (!mode || mode === 'off') return 'Off';
    const m = MODES[mode] || mode;
    const t = setpoint != null && !['fan_only', 'off'].includes(mode) ? ` ${Number(setpoint)}°` : '';
    return `${m}${t}${fan ? `, fan ${String(fan).replace(/_/g, ' ')}` : ''}`;
  };
  const fanWords = (v) => (v == null ? '–' : Number(v) === 0 ? 'Off' : `Speed ${v}`);

  // Each damper and fan, with what it is now, what Smart AC wants, and whether it is set by hand.
  function things() {
    const plan = st(s.smart.plan)?.attributes?.plan || null;
    const holds = asList(st(s.smart.control)?.attributes?.damper_holds).filter((x) => x?.zone);
    const out = [];
    for (const room of s.rooms) {
      if (room.smart === false) continue;
      if (room.damper) {
        const held = holds.find((x) => String(x.zone).toLowerCase() === nameKey(room));
        const want = asList(plan?.dampers).find((d) => d?.entity === room.damper);
        const zoneOff = room.zone && st(room.zone)?.state === 'off';
        const pos = st(room.damper)?.attributes.current_position;
        const now = zoneOff || pos === 0 ? 'Off' : pos != null ? `${pos}%` : '–';
        const to = want ? (want.pos === 0 ? 'Off' : `${want.pos}%`) : null;
        // Smart AC only moves a damper by 10% or more, or opens a zone that is off.
        const moves = want && pos != null && (Math.abs(pos - want.pos) >= 10 || (want.pos > 0 && zoneOff));
        out.push({ name: `${room.name} damper`, kind: 'damper', held: Boolean(held), until: held?.until, now, to, moves });
      }
      if (room.fan) {
        const want = asList(plan?.fans).find((f) => f?.room === room.fan.room);
        const byHand = (room.fan.manual && st(room.fan.manual)?.state === 'on') || Boolean(want?.manual);
        const cur = want?.current;
        out.push({ name: `${room.name} fan`, kind: 'fan', held: byHand, now: fanWords(cur), to: want ? fanWords(want.speed) : null, moves: want && want.speed !== cur });
      }
    }
    return { plan, list: out };
  }

  const row = (t, why) => h('div', { class: 'hb-row' }, h('span', {}, t.name),
    t.to == null ? h('em', {}, 'Smart AC decides') : t.moves ? h('b', {}, `${t.now} → ${t.to}`) : h('em', {}, `Stays ${t.now}`),
    why ? h('small', {}, why) : null);

  function draw() {
    const { plan, list } = things();
    const until = pausedUntil();
    const held = list.filter((t) => t.held);
    const free = list.filter((t) => !t.held);
    const manual = s.smart.resume_manual && held.length ? asList(s.smart.resume_manual) : null;
    const acOff = !plan || plan.mode === 'off';
    const ac = st(s.entity);
    const out = [];
    const run = (steps) => { close(); runFor(app, 'Smart AC', steps); };
    const go = (label, steps, cls = '') => pushButton({ class: cls, 'aria-disabled': app.connected ? 'false' : 'true' }, () => run(steps), label);

    if (until) {
      const parts = [];
      if (ac && plan) {
        const now = acWords(ac.state, ac.attributes.temperature, ac.state === 'off' ? null : ac.attributes.fan_mode);
        const to = acWords(plan.mode, plan.setpoint, plan.mode === 'off' ? null : plan.fan_mode);
        parts.push(h('div', { class: 'hb-row' }, h('span', {}, 'Air con'), now === to ? h('em', {}, `Stays ${now}`) : h('b', {}, `${now} → ${to}`)));
      }
      if (acOff) parts.push(h('p', { class: 'hb-note' }, 'Dampers stay where they are while the air con is off.'));
      else for (const t of free) parts.push(row(t));
      if (held.length) parts.push(h('p', { class: 'hb-note' }, `Left as you set them: ${held.map((t) => (t.until ? `${t.name} (until ${clock(t.until)})` : t.name)).join(', ')}.`));
      out.push(h('section', { class: 'hb-part' },
        h('div', { class: 'hb-part-head' }, h('h3', {}, 'Hand back now'), go('Hand back', asList(s.smart.resume))),
        h('p', { class: 'hb-lead' }, `Ends the pause (until ${formatTime(until)}). Within 5 minutes Smart AC would:`),
        parts));
    }
    if (manual) {
      const rows = held.map((t) => row(t, t.kind === 'damper' && acOff ? 'Not while the air con is off' : null));
      out.push(h('section', { class: 'hb-part' },
        h('div', { class: 'hb-part-head' }, h('h3', {}, 'Hand back dampers and fans'), go('Hand back', manual)),
        h('p', { class: 'hb-lead' }, until ? `Stops leaving these as you set them. The air con stays paused until ${formatTime(until)}, so they only move then:` : 'Stops leaving these as you set them. Within 5 minutes Smart AC would:'),
        rows));
    }
    if (until && manual) out.push(go('Hand back everything', [...asList(s.smart.resume), ...manual], 'strong hb-all'));
    if (!out.length) out.push(h('p', { class: 'hb-lead' }, 'Smart AC is already in control of the air con, the dampers and the fans.'));
    out.push(h('p', { class: 'hb-note' }, 'From Smart AC\'s plan now. It may change before it next checks.'));
    body.replaceChildren(...out);
  }

  function update() {
    if (shade.hidden || !app.hass) return;
    const key = JSON.stringify([s.smart.plan, s.smart.control, s.smart.paused_until, s.entity, ...s.rooms.flatMap((r) => [r.damper, r.zone, r.fan?.manual])]
      .map((id) => id && st(id)?.last_updated).concat(app.connected, Math.floor(Date.now() / 60000)));
    if (key === drawn) return;
    drawn = key;
    draw();
  }
  function open() { shade.hidden = false; drawn = ''; update(); }
  // Worth offering: paused, or something set by hand.
  function needed() {
    if (!app.hass || st(s.smart.enabled)?.state !== 'on') return false;
    return Boolean(pausedUntil()) || (Boolean(s.smart.resume_manual) && things().list.some((t) => t.held));
  }
  return { el: shade, open, close, update, needed, heldNames: () => (app.hass ? things().list.filter((t) => t.held).map((t) => t.name) : []) };
}
