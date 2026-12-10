// The Energy page: the house with its energy lines, a replay of the day, and four tabs of figures.
const CHART = { width: 704, height: 150, top: 10 };
const ENERGY_TABS = { solar: 'Solar', battery: 'Battery', use: 'Use', prices: 'Prices' };

const shortHour = (time) => { const t = new Date(time).getHours(); return `${t % 12 || 12} ${t < 12 ? 'am' : 'pm'}`; };
const kwh = (n) => (n == null ? 'No data' : `${n.toFixed(1)} kWh`);

function figure(app, id, big, small) { return historyTap(app, id, { class: 'en-figure' }, h('div', { class: 'en-big' }, big), h('div', { class: 'mute' }, small)); }
function factRows(app, list) { return h('div', { class: 'en-rows' }, list.map(([name, value, id]) => historyTap(app, id, { class: 'en-row' }, h('span', { class: 'mute' }, name), h('b', {}, value)))); }
function barRows(app, list, colour) {
  return h('div', { class: 'en-bars' }, list.map(({ name, text, part, fill, id }) => {
    const bar = h('span', {});
    bar.style.width = `${Math.max(0, Math.min(100, part * 100)).toFixed(1)}%`;
    bar.style.background = `var(--${fill || colour})`;
    return historyTap(app, id, { class: 'en-bar' }, h('span', {}, name), h('span', { class: 'en-track', 'aria-hidden': 'true' }, bar), h('b', {}, text));
  }));
}

function energyPage(app, page, settings) {
  const home = app.config.pages.home || {};
  const source = home.energy;
  if (!source) return basicPage(app, page, settings);
  const capacity = settings.battery_kwh;
  const state = { day: 'today', at: null, tab: 'solar' }; // at: the moment being replayed, or null for now
  let today = null;
  let yesterday = null;
  let typical = null;
  let typicalFor = 0;
  let whole = false;
  let weather = [];
  let failed = false;
  let version = 0;
  let playing = 0;

  // ---- Data
  const history = poller(app, async () => {
    const now = Date.now();
    const start = midnight(now);
    try {
      const [a, b, c] = await Promise.all([
        loadDay(app.hass, source, start, now),
        whole && yesterday?.start === midnight(now, -1) ? yesterday : loadDay(app.hass, source, midnight(now, -1), now),
        typicalFor === start ? typical : loadTypical(app.hass, source, now),
      ]);
      [today, yesterday, typical, typicalFor, failed] = [a, b, c, start, false];
      // Soon after midnight yesterday's last few minutes may not be recorded yet, so read it again next time.
      whole = now - start > 15 * 60000;
    } catch (err) { console.warn('Tablet Dashboard:', err); failed = true; }
    version++;
    update();
    return !failed;
  }, SLOT);
  const skies = poller(app, async () => { weather = await loadWeather(app.hass, home.weather, Date.now()); update(); return weather.length > 0 || !home.weather; }, 15 * 60000, 60000);

  // The rest of today, and the battery up to 8 am. Worked out again every 5 minutes or when the forecast changes.
  let ahead = { key: '', list: [], until: 0 };
  function forecast() {
    const { hass } = app;
    const now = Date.now();
    const from = Math.floor(now / SLOT) * SLOT;
    const level = numberOf(hass, source.battery);
    const ids = settings.forecast || [];
    const key = JSON.stringify([from, version, level == null ? null : Math.round(level), ids.map((id) => hass.states[id]?.last_updated)]);
    if (key === ahead.key) return ahead;
    const eight = [0, 1].map((d) => new Date(midnight(now, d)).setHours(8)).find((t) => t - now > 6 * HOUR) ?? new Date(midnight(now, 1)).setHours(8);
    const list = typical && capacity && level != null && ids.length
      ? project({ from, to: Math.max(eight, midnight(now, 1)), level, solarAt: solarForecast(hass, ids), typical, capacity, reserve: settings.reserve_kwh ?? 0, standby: settings.standby_kw ?? 0.1 }) : [];
    ahead = { key, list, until: eight };
    return ahead;
  }

  const dayStart = () => midnight(Date.now(), state.day === 'today' ? 0 : -1);
  const dayEnd = () => midnight(dayStart(), 1);
  const recorded = () => { const d = state.day === 'today' ? today : yesterday; return d?.start === dayStart() ? d : null; };

  // A reading for one moment: recorded, else forecast.
  function reading(time) {
    const now = Date.now();
    if (time > now) { const { list } = forecast(); return list[Math.floor((time - list[0]?.at) / SLOT)] || null; }
    const slots = recorded()?.slots;
    const i = Math.floor((time - dayStart()) / SLOT);
    // The newest few minutes aren't recorded yet.
    return slots?.[i] || (now - time < 4 * SLOT ? slots?.slice(Math.max(0, i - 4), i).reverse().find(Boolean) : null) || null;
  }

  // ---- House
  const scene = createScene(app, { ...home, front_lights: null });
  const when = h('div', { class: 'en-when' });
  const title = h('div', { class: 'scene-title' }, h('h1', {}, page.name), when);

  // ---- Day chart
  const drawing = svg('svg', { class: 'en-chart', viewBox: `0 0 ${CHART.width} 176`, role: 'img', 'aria-label': 'Solar, house use and battery level through the day' });
  const cursor = svg('path', { 'stroke-width': 3, style: 'stroke:var(--ink)' });
  const scrub = h('input', { type: 'range', class: 'scrub', min: 0, step: 1, 'aria-label': 'Time of day', oninput: () => { state.at = dayStart() + scrub.value * SLOT; stop(); } });
  const other = h('button', { class: 'quick', type: 'button', onclick: () => { stop(); pickDay(state.day === 'today' ? 'yesterday' : 'today'); } }, 'Yesterday');
  const play = h('button', { class: 'quick', type: 'button', onclick: () => (playing ? stop() : start()) });
  const nowButton = h('button', { class: 'quick', type: 'button', onclick: () => { stop(); reset(); } }, 'Now');
  const note = h('div', { class: 'en-note mute' });
  // The chart's key opens the history of each line.
  const key = (name, colour, id) => { const dash = h('i', {}); dash.style.background = `var(--${colour})`; return historyTap(app, id, { class: 'en-key', 'aria-label': `${name} history` }, dash, name); };

  function reset() { state.day = 'today'; state.at = null; if (app.hass) update(); }
  function pickDay(day) {
    state.day = day;
    const clock = new Date();
    state.at = day === 'today' ? null : new Date(dayStart()).setHours(clock.getHours(), clock.getMinutes(), 0, 0);
    update();
  }
  function stop() { clearInterval(playing); playing = 0; if (app.hass) update(); }
  // The whole day in about 24 seconds.
  function start() {
    const last = dayEnd() - SLOT;
    if (state.at == null || state.at >= last) state.at = dayStart();
    playing = setInterval(() => {
      if (!app.connected || document.hidden) return stop();
      state.at = Math.min(dayEnd() - SLOT, state.at + SLOT);
      if (state.at >= dayEnd() - SLOT) stop(); else update();
    }, 83);
    update();
  }

  let drawn = '';
  function drawChart() {
    const from = dayStart();
    const to = dayEnd();
    const past = recorded()?.slots || [];
    const next = state.day === 'today' ? forecast().list.filter((r) => r.at < to) : [];
    const id = JSON.stringify([from, version, failed, next.length, state.day === 'today' && ahead.key]);
    if (id === drawn) return;
    drawn = id;
    const x = (t) => (t - from) / (to - from) * CHART.width;
    const all = [...past.filter(Boolean), ...next];
    const most = Math.max(4, ...all.flatMap((r) => [r.solar ?? 0, r.load ?? 0]));
    const y = (v, of) => CHART.height - v / of * (CHART.height - CHART.top);
    const base = CHART.height;
    const line = (points, name, of) => {
      let d = '';
      let pen = false;
      for (const [t, r] of points) {
        const v = r?.[name];
        if (v == null) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v, of).toFixed(1)}`;
        pen = true;
      }
      return d;
    };
    const before = past.map((r, i) => [from + (i + 0.5) * SLOT, r]);
    // The forecast carries on from the last reading.
    const last = before.filter(([, r]) => r).pop();
    const after = next.length ? [...(last && next[0].at - last[0] < 4 * SLOT ? [last] : []), ...next.map((r) => [r.at + SLOT / 2, r])] : [];
    const parts = [];
    const scale = [];
    const sun = before.filter(([, r]) => r?.solar != null);
    if (sun.length) parts.push(svg('path', { d: `M${x(sun[0][0]).toFixed(1)} ${base}${sun.map(([t, r]) => `L${x(t).toFixed(1)} ${y(r.solar, most).toFixed(1)}`).join('')}V${base}Z`, style: 'fill:var(--solarfill)' }));
    for (let kw = 5; kw < most; kw += 5) {
      parts.push(svg('path', { d: `M0 ${y(kw, most).toFixed(1)}H${CHART.width}`, style: 'stroke:var(--line)' }));
      scale.push(svg('text', { x: 0, y: (y(kw, most) + 5).toFixed(1), class: 'en-axis en-scale' }, `${kw} kW`));
    }
    for (const [name, of, colour] of [['solar', most, 'solar'], ['load', most, 'use'], ['battery', 100, 'bat']]) {
      for (const [points, dash] of [[before, ''], [after, '3 6']]) {
        const d = line(points, name, of);
        if (d) parts.push(svg('path', { d, fill: 'none', 'stroke-width': name === 'battery' ? 3 : 2.5, 'stroke-linejoin': 'round', 'stroke-dasharray': dash || 'none', style: `stroke:var(--${colour})` }));
      }
    }
    parts.push(svg('path', { d: `M0 ${base}H${CHART.width}`, style: 'stroke:var(--line)' }));
    for (const hour of [0, 6, 12, 18, 24]) {
      const t = hour === 24 ? to : new Date(from).setHours(hour);
      parts.push(svg('text', { x: x(t).toFixed(1), y: 171, class: 'en-axis', 'text-anchor': hour === 0 ? 'start' : hour === 24 ? 'end' : 'middle' }, shortHour(t)));
    }
    drawing.replaceChildren(...parts, ...scale, cursor);
    setText(note, failed ? (all.length ? 'History not updating' : 'History unavailable') : all.length ? '' : recorded() ? 'Nothing recorded' : 'Loading');
  }

  // ---- Figures. Each tab gives plain values first, and is only drawn again when they change.
  const missing = (id) => problem(app.hass, id) || 'No data';
  const TABS = {
    solar: {
      ready: () => settings.solar_today,
      read() {
        const { hass } = app;
        return {
          made: numberOf(hass, settings.solar_today), why: missing(settings.solar_today),
          week: (settings.forecast || []).map((id, i) => ({ day: DAYS[new Date(midnight(Date.now(), i)).getDay()], value: numberOf(hass, id), id })),
          arrays: (settings.arrays || []).map((a) => ({ name: a.name, id: a.entity, value: numberOf(hass, a.entity), why: missing(a.entity) })),
        };
      },
      draw({ made, why, week, arrays }) {
        const expect = week[0]?.value;
        const most = Math.max(made ?? 0, expect ?? 0, 1);
        const best = Math.max(1, ...week.map((d) => d.value ?? 0));
        return [
          figure(app, settings.solar_today, made == null ? why : kwh(made), 'today so far'),
          week.length ? barRows(app, [{ name: 'Actual', id: settings.solar_today, text: made == null ? '–' : made.toFixed(1), part: (made ?? 0) / most }, { name: 'Forecast', id: week[0]?.id, text: expect == null ? '–' : expect.toFixed(1), part: (expect ?? 0) / most, fill: 'mute' }], 'solar') : null,
          week.length ? h('h2', {}, 'Forecast, kWh') : null,
          week.length ? h('div', { class: 'en-week' }, week.map((d) => {
            const bar = h('span', { class: 'en-column', 'aria-hidden': 'true' });
            bar.style.height = `${Math.round((d.value ?? 0) / best * 122)}px`;
            return historyTap(app, d.id, { class: 'en-day-column' }, h('b', {}, d.value == null ? '–' : `${Math.round(d.value)}`), bar, h('span', { class: 'mute' }, d.day));
          })) : null,
          arrays.length ? h('h2', {}, 'Arrays now') : null,
          arrays.length ? barRows(app, arrays.map((a) => ({ name: a.name, id: a.id, text: a.value == null ? '–' : `${Math.round(a.value)}%`, part: (a.value ?? 0) / 100 })), 'solar') : null,
        ];
      },
    },
    battery: {
      ready: () => capacity,
      read() {
        const { hass } = app;
        const { list, until } = forecast();
        const shown = list.filter((r) => r.at < until);
        const value = (id, unit) => { const n = numberOf(hass, id); return n == null ? missing(id) : unit === '%' ? `${Math.round(n)}%` : kwh(n); };
        return {
          level: numberOf(hass, source.battery), why: missing(source.battery), until, waiting: !typical && !failed,
          points: shown.length && until - shown.at(-1).at <= 2 * SLOT ? shown.filter((_r, i) => i % 3 === 0 || i === shown.length - 1).map((r) => [r.at, Math.round(r.battery * 10) / 10]) : [],
          facts: [['Charged today', settings.charged_today], ['Used today', settings.discharged_today], ['Margin above minimum', settings.margin], ['Battery health', settings.health, '%']].filter(([, id]) => id).map(([name, id, unit]) => [name, value(id, unit), id]),
        };
      },
      draw({ level, why, until, waiting, points, facts }) {
        const out = [figure(app, source.battery, level == null ? why : `${Math.round(level)}%`, level == null ? '' : `${(level / 100 * capacity).toFixed(1)} kWh stored`), h('h2', {}, 'Forecast to 8 am')];
        if (points.length) {
          const from = points[0][0];
          const x = (t) => (t - from) / (until - from) * 346;
          const y = (v) => 160 - v / 100 * 136;
          const path = points.map(([t, v]) => `${x(t).toFixed(1)} ${y(v).toFixed(1)}`).join('L');
          const end = points.at(-1)[1];
          const mid = Math.round((from + until) / 2 / HOUR * 2) / 2 * HOUR;
          const marks = new Date(mid).getMinutes() ? mid + HOUR / 2 : mid;
          const amount = `${(end / 100 * capacity).toFixed(1)} kWh`;
          out.push(historyTap(app, source.battery, { class: 'en-open', 'aria-label': `Battery forecast, ${amount} at 8 am. Battery history` }, svg('svg', { class: 'en-ahead', viewBox: '0 0 346 186', role: 'img', 'aria-label': `Battery forecast, ${amount} at 8 am` },
            svg('path', { d: `M${path}L346 ${y(end).toFixed(1)}V160H0Z`, style: 'fill:var(--raise)' }),
            svg('path', { d: `M${path}L346 ${y(end).toFixed(1)}`, fill: 'none', 'stroke-width': 4, 'stroke-linejoin': 'round', style: 'stroke:var(--bat)' }),
            svg('path', { d: 'M0 160H346', style: 'stroke:var(--line)' }),
            svg('text', { x: 0, y: 181, class: 'en-axis' }, 'Now'), svg('text', { x: x(marks).toFixed(1), y: 181, class: 'en-axis', 'text-anchor': 'middle' }, shortHour(marks)), svg('text', { x: 346, y: 181, class: 'en-axis', 'text-anchor': 'end' }, '8 am'),
            // Below the line when there is room, otherwise above it.
            svg('text', { x: 342, y: (y(end) < 112 ? y(end) + 28 : y(end) - 34).toFixed(1), class: 'en-mark', 'text-anchor': 'end' }, amount))));
        } else out.push(h('p', { class: 'en-empty mute' }, waiting ? 'Loading' : 'No forecast'));
        out.push(factRows(app, facts));
        return out;
      },
    },
    use: {
      ready: () => true,
      read() {
        const { hass } = app;
        const now = Date.now();
        const devices = (settings.devices || []).map((d) => ({ name: d.name, id: d.entity, watts: (kilowatts(hass, d.entity) ?? NaN) * 1000 }));
        const round = (n) => (n == null ? null : Math.round(n * 10) / 10);
        return {
          load: kilowatts(hass, source.load), why: missing(source.load), waiting: !today && !failed,
          today: today && round(energyOf(today, 'load', now)), yesterday: yesterday && round(energyOf(yesterday, 'load', now)),
          on: devices.filter((d) => d.watts >= 1).map((d) => ({ name: d.name, id: d.id, watts: Math.round(d.watts) })).sort((a, b) => b.watts - a.watts).slice(0, 6),
          off: devices.filter((d) => d.watts < 1).map((d) => d.name), lost: devices.filter((d) => Number.isNaN(d.watts)).map((d) => d.name), any: devices.length > 0,
        };
      },
      draw({ load, why, waiting, today: a, yesterday: b, on, off, lost, any }) {
        const most = Math.max(a ?? 0, b ?? 0, 1);
        const list = (name, names) => (names.length ? h('div', {}, h('h2', {}, name), h('p', { class: 'en-names mute' }, names.join(', '))) : null);
        return [
          figure(app, source.load, load == null ? why : `${load.toFixed(1)} kW`, 'house now'),
          barRows(app, [['Today', a], ['Yesterday', b]].map(([name, v]) => ({ name, id: source.load, text: waiting ? '–' : kwh(v), part: (v ?? 0) / most })), 'use'),
          any ? h('h2', {}, 'On now') : null,
          on.length ? barRows(app, on.map((d) => ({ name: d.name, id: d.id, text: `${d.watts} W`, part: d.watts / on[0].watts })), 'use') : any ? h('p', { class: 'en-names mute' }, 'Nothing') : null,
          list('Off', off), list('Not reporting', lost),
        ];
      },
    },
    prices: {
      ready: () => settings.prices,
      read() {
        const { hass } = app;
        const s = settings.prices;
        const spot = problem(hass, s.now) ? null : hass.states[s.now].attributes.spot_per_kwh;
        return { spot: spot == null ? null : Math.round(spot * 100), why: missing(s.now), bars: problem(hass, s.forecast) ? [] : priceBars(hass.states[s.forecast].attributes.forecasts, Date.now()).map((b) => ({ at: b.at, cents: Math.round(b.cents * 10) / 10 })) };
      },
      draw({ spot, why, bars }) {
        const s = settings.prices;
        const out = [figure(app, s.now, spot == null ? why : money(spot), 'wholesale now, per kWh'), h('h2', {}, 'Next 24 hours')];
        if (bars.length) {
          const high = bars.reduce((a, b) => (b.cents > a.cents ? b : a));
          const low = bars.reduce((a, b) => (b.cents < a.cents ? b : a));
          // Spikes are cut off at 80c, so the ordinary prices can still be read.
          const top = Math.max(20, Math.min(80, high.cents));
          const bottom = Math.max(5, Math.min(20, -low.cents));
          const unit = 130 / (top + bottom);
          const zero = 30 + top * unit;
          const step = 346 / 48;
          const x = (t) => (t - bars[0].at) / (30 * 60000) * step;
          const moment = (t) => `${formatTime(new Date(t))}${midnight(t) === midnight(Date.now()) ? '' : ` ${DAYS[new Date(t).getDay()]}`}`;
          const columns = bars.map((b) => {
            const size = Math.max(1.5, Math.abs(Math.max(-bottom, Math.min(top, b.cents))) * unit);
            return svg('rect', { x: x(b.at).toFixed(1), y: (b.cents < 0 ? zero : zero - size).toFixed(1), width: (step - 1.6).toFixed(1), height: size.toFixed(1), style: `fill:var(--${b.cents >= 30 ? 'solar' : b.cents < 0 ? 'bat' : 'use'})` });
          });
          const hours = bars.filter((b) => new Date(b.at).getMinutes() === 0 && new Date(b.at).getHours() % 6 === 0 && x(b.at) > 14 && x(b.at) < 326);
          const peak = x(high.at);
          out.push(historyTap(app, s.now, { class: 'en-open', 'aria-label': 'Price history' }, svg('svg', { class: 'en-prices', viewBox: '0 0 346 186', role: 'img', 'aria-label': `Wholesale price forecast, highest ${money(high.cents)} at ${moment(high.at)}, lowest ${money(low.cents)} at ${moment(low.at)}` },
            columns, svg('path', { d: `M0 ${zero.toFixed(1)}H346`, style: 'stroke:var(--mute)' }),
            svg('text', { x: Math.max(0, Math.min(346, peak)).toFixed(1), y: 20, class: 'en-mark', 'text-anchor': peak < 70 ? 'start' : peak > 276 ? 'end' : 'middle' }, money(high.cents)),
            hours.map((b) => svg('text', { x: x(b.at).toFixed(1), y: 181, class: 'en-axis', 'text-anchor': 'middle' }, shortHour(b.at))))));
          const first = bars.findIndex((b) => b.cents < 0);
          const back = bars.findIndex((b, i) => i > first && b.cents >= 0);
          const until = back < 0 ? '' : moment(bars[back].at);
          out.push(factRows(app, [['Highest', `${money(high.cents)}, ${moment(high.at)}`], ['Lowest', `${money(low.cents)}, ${moment(low.at)}`],
            ['Below zero', first < 0 ? 'No' : first === 0 ? (until ? `Until ${until}` : 'All day') : `From ${moment(bars[first].at)}`]]));
        } else out.push(h('p', { class: 'en-empty mute' }, 'No forecast'));
        if (s.buy != null || s.sell != null) out.push(h('h2', {}, `${s.retailer ? `${s.retailer} ` : 'Your '}rates`), factRows(app, [['Buy', s.buy], ['Feed-in', s.sell]].filter(([, v]) => v != null).map(([name, v]) => [name, money(v)])));
        return out;
      },
    },
  };
  const tabs = Object.entries(ENERGY_TABS).map(([id, name]) => [id, h('button', { type: 'button', onclick: () => { state.tab = id; update(); } }, name)]);
  const panel = h('section', { class: 'card en-panel' });
  const advice = app.config.advice ? adviceLine(app, { full: true, cls: 'card adv-card' }) : null;
  let shown = '';
  function drawPanel() {
    const tab = TABS[state.tab];
    const values = tab.ready() ? tab.read() : null;
    const id = JSON.stringify([state.tab, values]);
    if (id === shown) return;
    shown = id;
    const groups = [];
    for (const el of values ? tab.draw(values).filter(Boolean) : [h('p', { class: 'en-empty mute' }, 'Not set up')]) {
      // A heading stays with what follows it.
      if (groups.at(-1)?.lastChild?.tagName === 'H2') groups.at(-1).append(el);
      else groups.push(h('div', { class: el.classList.contains('en-empty') ? 'en-group en-fill' : 'en-group' }, el));
    }
    panel.replaceChildren(...groups);
  }

  function update() {
    const now = Date.now();
    // Past midnight, a replay left open belongs to the wrong day.
    if (state.at != null && (state.at < dayStart() || state.at >= dayEnd())) { clearInterval(playing); playing = 0; state.day = 'today'; state.at = null; }
    const time = state.at ?? now;
    const look = scene.update(state.at == null ? null : { time, condition: weatherAt(weather, time), flow: flowOf(reading(time)) });
    setStyle(title, 'color', look.ink);
    setText(when, state.at == null ? `Now, ${formatTime(new Date(now))}` : `${state.day === 'today' ? '' : 'Yesterday, '}${formatTime(new Date(time))}${time > now ? ', forecast' : ''}`);
    drawChart();
    setAttr(cursor, 'd', `M${((time - dayStart()) / (dayEnd() - dayStart()) * CHART.width).toFixed(1)} 0V${CHART.height}`);
    setAttr(scrub, 'max', Math.round((dayEnd() - dayStart()) / SLOT) - 1);
    const spot = String(Math.floor((time - dayStart()) / SLOT));
    if (scrub.value !== spot) scrub.value = spot;
    setAttr(scrub, 'aria-valuetext', formatTime(new Date(time)));
    setAttr(other, 'aria-pressed', state.day !== 'today');
    setAttr(nowButton, 'aria-pressed', state.at == null);
    setText(play, playing ? 'Pause' : 'Play day');
    for (const [id, el] of tabs) setAttr(el, 'aria-pressed', id === state.tab);
    drawPanel();
    advice?.update();
  }

  return {
    el: h('section', { class: 'energy', 'aria-label': page.name },
      h('div', { class: 'column' },
        h('section', { class: 'scene lights-scene', 'aria-label': 'House' }, scene.el, title),
        h('section', { class: 'card en-day', 'aria-label': 'Day' },
          h('div', { class: 'en-top' }, key('Solar', 'solar', source.solar), key('House', 'use', source.load), key('Battery', 'bat', source.battery), h('span', { class: 'en-buttons' }, other, play, nowButton)),
          h('div', { class: 'en-plot' }, drawing, note), scrub)),
      h('div', { class: 'column' }, advice?.el, h('div', { class: 'segments en-tabs' }, tabs.map(([, el]) => el)), panel)),
    update,
    show() { scene.show(); history.start(); skies.start(); },
    hide() { clearInterval(playing); playing = 0; scene.hide(); history.stop(); skies.stop(); },
    idle() { state.tab = 'solar'; state.day = 'today'; state.at = null; },
  };
}
