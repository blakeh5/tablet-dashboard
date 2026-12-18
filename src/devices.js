// The Devices page, shown only to the people it names: the IT cupboard (the Pi's processor, temperature and
// memory, and the cupboard's own sensor) with the last 24 hours, and how much energy each plug-in appliance uses.
// Settings, under pages.devices:
//   users:      who sees it, by name ("Alex") or user ID. Without it, only Home Assistant's owner does.
//   it:         readings, each { name, entity, warn? }: warn is a level that turns the reading orange.
//   appliances: each { name, power, energy }: a power sensor (W) and an energy meter that counts up (kWh).

const DEVICES_DAYS = 7;

// Whether the person looking may see the Devices page.
function devicesAllowed(app) {
  const s = app.config.pages.devices;
  const user = app.hass?.user;
  if (!s || !user) return false;
  if (s.users == null) return Boolean(user.is_owner);
  const name = String(user.name || '').trim().toLowerCase();
  return asList(s.users).some((u) => {
    const want = String(u).trim().toLowerCase();
    return want === String(user.id).toLowerCase() || want === name || want === name.split(/\s+/)[0];
  });
}

// "4 W", "1.2 kW"
function devWatts(w) {
  if (w == null) return '–';
  return Math.abs(w) >= 1000 ? `${round1(w / 1000)} kW` : `${Math.round(w)} W`;
}
function devKwh(n) {
  if (n == null) return '–';
  return n >= 10 ? `${Math.round(n)} kWh` : n >= 0.1 ? `${round1(n)} kWh` : n > 0 ? `${Math.round(n * 1000)} Wh` : '0 kWh';
}

function devicesPage(app, page, settings) {
  const phone = () => app.stage?.hasAttribute('data-phone');
  const readings = asList(settings.it);
  const appliances = asList(settings.appliances);

  // ---- IT cupboard: each reading now, and its last 24 hours.
  let itPast = null; // { id: [[at, value]] }
  let itLoaded = 0;
  const itRows = h('div', { class: 'dev-it' });
  const itNote = h('span', { class: 'card-note' });
  const itCard = readings.length ? h('section', { class: 'card dev-card', 'aria-label': 'IT cupboard' },
    h('div', { class: 'card-head' }, h('h2', {}, 'IT cupboard'), itNote), itRows) : null;
  const itPoll = poller(app, async () => {
    const ids = readings.map((r) => r.entity).filter((id) => app.hass.states[id]);
    if (!ids.length) return true;
    const end = Date.now();
    const found = await app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(end - DAY).toISOString(), end_time: new Date(end).toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false,
    });
    itPast = historySeries(found, ids);
    itLoaded = end;
    drawnIt = '';
    drawIt();
    return true;
  }, 5 * 60000, 60000);

  let drawnIt = '';
  const itHeld = pressGuard(itRows);
  function drawIt() {
    if (!itCard) return;
    const { hass } = app;
    const key = JSON.stringify([itLoaded, phone(), readings.map((r) => hass.states[r.entity]?.state)]);
    if (key === drawnIt || itHeld()) return;
    drawnIt = key;
    const to = itLoaded || Date.now();
    itRows.replaceChildren(...readings.map((r) => {
      const state = hass.states[r.entity];
      const n = numberOf(hass, r.entity);
      const unit = state?.attributes.unit_of_measurement || '';
      const shown = problem(hass, r.entity) || (n == null ? '–' : unit === '°C' || unit === '°F' ? `${round1(n)}°` : `${Math.round(n * 10) / 10}${unit === '%' ? '%' : unit ? ` ${unit}` : ''}`);
      const warn = r.warn != null && n != null && n >= r.warn;
      const colour = warn ? '#ef7b3a' : 'var(--use)';
      const isPct = unit === '%';
      const chart = itPast
        ? timeChart({ width: phone() ? 230 : 300, height: 84, from: to - DAY, to, series: [{ points: itPast[r.entity] || [], colour }], unit: unit === '°C' || unit === '°F' ? '°' : isPct ? '%' : '', floor: isPct ? 0 : null, ceiling: isPct ? 20 : null, label: `${r.name}, last 24 hours` })
        : h('span', { class: 'stn-wait' }, 'Loading');
      return historyTap(app, r.entity, { class: `dev-reading${problem(hass, r.entity) ? ' off' : ''}`, 'data-warn': String(warn) },
        h('span', { class: 'dev-figure' }, h('small', {}, r.name), h('b', {}, shown)), chart);
    }));
    setText(itNote, itLoaded ? 'Last 24 hours' : '');
  }

  // ---- Appliance energy: power now, today so far and each of the last 7 days.
  let use = null; // { energyId: { days: [kWh by day, oldest first, today last] } }
  let useLoaded = 0;
  const useRows = h('div', { class: 'dev-use' });
  const useTotal = h('span', { class: 'card-note' });
  const useCard = appliances.length ? h('section', { class: 'card dev-card dev-usecard', 'aria-label': 'Appliance energy' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Appliance energy'), useTotal),
    h('div', { class: 'dev-usehead' }, h('span', {}, 'Device'), h('span', {}, 'Now'), h('span', {}, 'Today'), h('span', {}, `Last ${DEVICES_DAYS} days`)),
    useRows) : null;
  const usePoll = poller(app, async () => {
    const ids = appliances.map((a) => a.energy).filter((id) => id && app.hass.states[id]);
    if (!ids.length) return true;
    const now = Date.now();
    const start = midnight(now, -(DEVICES_DAYS - 1));
    const rows = await app.hass.callWS({
      type: 'recorder/statistics_during_period', start_time: new Date(start).toISOString(), end_time: new Date(now).toISOString(),
      statistic_ids: [...new Set(ids)], period: 'hour', types: ['change', 'state'], units: { energy: 'kWh' },
    });
    use = {};
    for (const id of ids) {
      const days = Array.from({ length: DEVICES_DAYS }, () => 0);
      let any = false;
      let lastState = null;
      for (const row of rows[id] || []) {
        const at = typeof row.start === 'number' ? row.start : Date.parse(row.start);
        const i = Math.round((midnight(at) - start) / DAY);
        if (i >= 0 && i < DEVICES_DAYS && row.change != null) { days[i] += Math.max(0, row.change); any = true; }
        if (row.state != null) lastState = row.state;
      }
      use[id] = { days: any ? days : null, lastState };
    }
    useLoaded = now;
    drawnUse = '';
    drawUse();
    return true;
  }, 15 * 60000, 60000);

  // Today so far: the finished hours from the statistics, plus what the meter has counted since the last of them.
  function todayOf(a) {
    const u = use?.[a.energy];
    if (!u?.days) return null;
    let today = u.days[DEVICES_DAYS - 1];
    const now = numberOf(app.hass, a.energy);
    const unit = app.hass.states[a.energy]?.attributes.unit_of_measurement;
    const kwh = now == null ? null : unit === 'Wh' ? now / 1000 : unit === 'MWh' ? now * 1000 : now;
    if (kwh != null && u.lastState != null && kwh >= u.lastState && kwh - u.lastState < 50) today += kwh - u.lastState;
    return today;
  }

  let drawnUse = '';
  const useHeld = pressGuard(useRows);
  let useDay = 0;
  function drawUse() {
    if (!useCard) return;
    const { hass } = app;
    const key = JSON.stringify([useLoaded, phone(), appliances.map((a) => [hass.states[a.power]?.state, hass.states[a.energy]?.state])]);
    if (key === drawnUse || useHeld()) return;
    drawnUse = key;
    const list = appliances.map((a) => {
      const off = (!a.power || problem(hass, a.power)) && (!a.energy || problem(hass, a.energy));
      const w = a.power ? (() => { const k = kilowatts(hass, a.power); return k == null ? null : k * 1000; })() : null;
      const days = use?.[a.energy]?.days ? [...use[a.energy].days] : null;
      const today = todayOf(a);
      if (days && today != null) days[DEVICES_DAYS - 1] = today;
      return { a, off, w, today, days };
    }).sort((x, y) => (x.off - y.off) || ((y.today ?? -1) - (x.today ?? -1)) || ((y.w ?? -1) - (x.w ?? -1)));
    const top = Math.max(0.05, ...list.map((r) => r.today ?? 0));
    const weekTop = Math.max(0.05, ...list.flatMap((r) => r.days || []));
    const total = list.reduce((sum, r) => sum + (r.today ?? 0), 0);
    setText(useTotal, useLoaded ? `${devKwh(total)} today, all of these` : 'Loading');
    useRows.replaceChildren(...list.map(({ a, off, w, today, days }) => {
      const bars = svg('svg', { class: 'dev-week', viewBox: `0 0 ${DEVICES_DAYS * 14} 30`, 'aria-hidden': 'true', preserveAspectRatio: 'none' },
        ...(days || []).map((v, i) => {
          const tall = v > 0 ? Math.max(1.5, 28 * v / weekTop) : 0;
          return svg('rect', { class: i === DEVICES_DAYS - 1 ? 'today' : '', x: i * 14 + 1.5, y: (30 - tall).toFixed(1), width: 11, height: tall.toFixed(1), rx: 2 });
        }));
      const week = days ? days.reduce((s, v) => s + v, 0) : null;
      return h('div', { class: `dev-row${off ? ' off' : ''}`, 'data-on': String((w ?? 0) >= 1) },
        h('span', { class: 'dev-name' }, a.name, off ? h('small', {}, UNAVAILABLE) : null),
        historyTap(app, a.power, { class: 'dev-now' }, off ? '–' : devWatts(w)),
        historyTap(app, a.energy, { class: 'dev-today' },
          h('span', { class: 'dev-bar' }, h('i', { style: `width:${today == null ? 0 : Math.max(today > 0 ? 2 : 0, 100 * today / top)}%` })),
          h('b', {}, today == null ? '–' : devKwh(today))),
        historyTap(app, a.energy, { class: 'dev-weekcell', 'aria-label': week == null ? 'No history' : `${devKwh(week)} over ${DEVICES_DAYS} days` },
          bars, h('small', {}, week == null ? '' : devKwh(week))));
    }));
  }

  const empty = !itCard && !useCard ? h('div', { class: 'empty' }, icon(page.icon, 44), 'Add "it" or "appliances" under devices in the settings') : null;
  return {
    el: h('section', { class: 'page devices', 'aria-label': page.name }, itCard, useCard, empty),
    update() {
      // A new day: today's figures start again, so ask for them once.
      const day = midnight(Date.now());
      if (useLoaded && midnight(useLoaded) !== day && useDay !== day) { useDay = day; usePoll.now(); }
      drawIt(); drawUse();
    },
    show() { itPoll.start(); usePoll.start(); },
    hide() { itPoll.stop(); usePoll.stop(); },
  };
}
