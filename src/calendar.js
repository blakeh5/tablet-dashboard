// The Calendar page: a 36 hour timeline, the week with a row for each person, four weeks as a month, and one day in full.
const NOBODY_BG = '#d5dee7';
const INK = '#162231';
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const mondayOf = (date) => addDays(date, -((date.getDay() + 6) % 7));
const sameDay = (a, b) => addDays(a, 0).getTime() === addDays(b, 0).getTime();

// The only part that knows where events come from, so another source can replace it.
// Returns { start, end, allDay, who, what, where, holiday }.
async function loadEvents(app, entity, from, to) {
  const stamp = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} 00:00:00`;
  const result = await app.hass.callService('calendar', 'get_events', { start_date_time: stamp(from), end_date_time: stamp(to) }, { entity_id: entity }, false, true);
  const order = Object.keys(app.config.people || {});
  return result.response[entity].events.map((e) => {
    const event = splitEvent(e.summary, app.config.people || {});
    // Names in row order, so the colours of a shared block line up with its rows.
    event.who.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const allDay = !String(e.start).includes('T');
    return {
      ...event, allDay,
      start: allDay ? parseLocal(e.start) : new Date(e.start),
      end: allDay ? parseLocal(e.end) : new Date(e.end),
      where: e.location || '', about: e.description || '',
    };
  });
}

// A shared holiday calendar covers every state. Keeps national days, observances and the named region.
function holidaysFrom(events, region) {
  return events.filter((e) => !region || !/^public holiday in /i.test(e.about) || e.about.includes(region))
    .map((e) => ({ ...e, who: [], what: e.what.replace(/\s*\(regional holiday\)$/i, ''), where: '', holiday: true }));
}

// Events on one day: all-day ones first, then by start time.
function eventsOn(events, day) {
  const next = addDays(day, 1);
  return events.filter((e) => e.start < next && (e.end > day || e.start >= day))
    .sort((a, b) => (Number(b.allDay) - Number(a.allDay)) || a.start - b.start);
}

const shortTime = (date) => formatTime(date).replace(':00', '');

// When the event runs on this day. `style`: 'start' (just the start), 'line' or 'lines'.
function timeOn(e, day, style) {
  const begins = sameDay(e.start, day);
  const ends = e.end <= addDays(day, 1);
  if (e.allDay || (!begins && !ends)) return 'All day';
  if (!begins) return `Until ${formatTime(e.end)}`;
  if (style === 'start') return shortTime(e.start);
  if (!ends || e.end <= e.start) return formatTime(e.start);
  const from = formatTime(e.start);
  const to = formatTime(e.end);
  if (style === 'lines') return `${from}\nto ${to}`;
  return `${from.slice(-2) === to.slice(-2) ? from.slice(0, -3) : from} to ${to}`;
}

function colourFor(who, people) {
  const names = Object.keys(people);
  if (!who.length || (who.length > 2 && who.length === names.length)) return NOBODY_BG;
  if (who.length === 1) return people[who[0]];
  const part = 100 / who.length;
  return `linear-gradient(${who.map((n, i) => `${people[n]} ${i * part}% ${(i + 1) * part}%`).join(',')})`;
}

// Dark text on light colours and white on dark ones. A block shared by people of both kinds follows the first name, where the text starts.
function inkOn(colour) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(colour).trim());
  if (!m) return INK;
  const hex = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.2 ? '#ffffff' : INK;
}

function inkFor(who, people) {
  if (!who.length || (who.length > 2 && who.length === Object.keys(people).length)) return INK;
  return inkOn(people[who[0]]);
}

const whoText = (who, people) => (who.length > 2 && who.length === Object.keys(people).length ? 'All' : who.join(', '));

// Where one day's events go: a row for each person. Events with no name are left out (the week shows them as a chip).
// People who share events get one block across their rows, if the rows touch and have nothing else.
function dayBlocks(events, names) {
  const rowsOf = (e) => e.who.map((n) => names.indexOf(n)).sort((a, b) => a - b);
  const groups = new Map();
  for (const e of events) {
    const rows = rowsOf(e);
    const key = rows.join();
    if (!groups.has(key)) groups.set(key, { rows, events: [] });
    groups.get(key).events.push(e);
  }
  const all = [...groups.values()];
  const alone = (g) => g.rows.every((r, i) => i === 0 || r === g.rows[i - 1] + 1)
    && all.every((other) => other === g || !other.rows.some((r) => g.rows.includes(r)));
  const blocks = all.filter(alone).map((g) => ({ row: g.rows[0], span: g.rows.length, events: g.events }));
  const split = new Map();
  for (const g of all.filter((x) => !alone(x))) {
    for (const row of g.rows) {
      if (!split.has(row)) split.set(row, { row, span: 1, events: [] });
      split.get(row).events.push(...g.events);
    }
  }
  for (const block of split.values()) block.events = events.filter((e) => block.events.includes(e));
  return [...blocks, ...split.values()];
}

// "Home", "Out" or the name of the zone.
function whereabouts(hass, id) {
  const state = id && hass.states[id]?.state;
  if (!state || state === 'unknown' || state === 'unavailable') return '';
  return state === 'home' ? 'Home' : state === 'not_home' ? 'Out' : state;
}

function calendarPage(app, page, settings) {
  const entity = settings.entity || settings.status?.entity || app.config.pages.home?.calendar;
  if (!entity) return basicPage(app, page, settings);
  const people = app.config.people || {};
  const names = Object.keys(people);
  const weather = settings.weather || app.config.pages.home?.forecast;

  const title = h('h1', {});
  const note = h('span', { class: 'mute' });
  const tabs = ['Timeline', 'Week', 'Month'].map((name) => h('button', { type: 'button', onclick: () => view(name) }, name));
  const timeline = h('div', { class: 'cal-timeline' });
  const week = h('div', { class: 'cal-week' });
  const later = h('div', { class: 'cal-later' });
  const laterFoldText = h('span', {}, 'Later');
  const laterFold = h('button', { class: 'cal-fold', type: 'button', 'aria-expanded': 'false', 'aria-label': 'Show what is later', onclick: () => toggleLater() }, icon(CHEVRON, 22), laterFoldText);
  const weekBody = h('div', { class: 'cal-body', 'data-open': 'false' }, week, laterFold, h('div', { class: 'cal-laterbox' }, later));
  const month = h('div', { class: 'cal-month' });
  const sheet = h('div', { class: 'sheet cal-sheet', role: 'dialog' });
  const shade = h('div', { class: 'shade cal-shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  const el = h('section', { class: 'page cal', 'aria-label': page.name },
    h('header', {}, title, note, h('div', { class: 'segments' }, tabs)), timeline, weekBody, month, shade);

  let showing = 'Week';
  let events = null;
  let holidays = [];
  let forecast = [];
  let loaded = 0; // first day of the events held
  let failed = false;
  let version = 0;
  let drawn = '';
  let open = null;
  let otherOpen = null; // the day whose other events are listed
  let laterOpen = false;
  let seen;

  const poll = poller(app, async () => {
    const from = mondayOf(new Date());
    const to = addDays(from, 49);
    try {
      events = await loadEvents(app, entity, from, to);
      loaded = from.getTime();
      failed = false;
    } catch (err) { failed = true; console.warn('Tablet Dashboard:', err); }
    // Holidays are extra: the calendar still shows without them.
    if (settings.holidays) {
      try { holidays = holidaysFrom(await loadEvents(app, settings.holidays.entity, from, to), settings.holidays.region); } catch { /* keep the last ones */ }
    }
    version++;
    update();
    return !failed;
  }, 5 * 60000);

  const sky = poller(app, async () => {
    if (!weather) return true;
    const result = await app.hass.callService('weather', 'get_forecasts', { type: 'daily' }, { entity_id: weather }, false, true);
    forecast = result.response[weather].forecast;
    version++;
    update();
    return true;
  }, 30 * 60000);

  function view(name) {
    showing = name;
    if (app.hass) update();
  }

  function close() { open = null; shade.hidden = true; }

  function toggleLater() {
    laterOpen = !laterOpen;
    drawLaterFold();
  }

  function drawLaterFold() {
    setAttr(weekBody, 'data-open', laterOpen);
    setAttr(laterFold, 'aria-expanded', laterOpen);
    setAttr(laterFold, 'aria-label', laterOpen ? 'Hide what is later' : 'Show what is later');
    setText(laterFoldText, laterOpen ? 'Hide' : 'Later');
  }

  function showDay(day) {
    if (otherOpen != null) { otherOpen = null; update(); }
    open = day.getTime();
    drawSheet();
    shade.hidden = false;
  }

  const allEvents = () => [...(events || []), ...holidays];
  const longDay = (d) => `${LONG_DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;

  function drawSheet() {
    const day = new Date(open);
    const list = eventsOn(allEvents(), day);
    sheet.setAttribute('aria-label', longDay(day));
    sheet.replaceChildren(
      h('h2', {}, longDay(day)),
      h('div', { class: 'cal-list' }, list.length ? list.map((e) => {
        const bar = h('span', { class: 'cal-bar' });
        bar.style.background = colourFor(e.who, people);
        return h('div', { class: 'cal-item' }, bar,
          h('div', {}, h('b', {}, timeOn(e, day, 'line')), e.who.length ? ` ${whoText(e.who, people)}` : '', h('div', {}, e.what), e.where ? h('div', { class: 'mute' }, e.where) : null));
      }) : h('p', { class: 'mute' }, 'No events')),
      h('button', { type: 'button', class: 'strong', onclick: close }, 'Close'),
    );
  }

  function opener(cls, day, label, ...children) {
    return h('button', { class: cls, type: 'button', 'aria-label': label, onclick: () => showDay(day) }, ...children);
  }

  function place(node, row, column, span = 1) {
    node.style.gridRow = span > 1 ? `${row} / span ${span}` : String(row);
    node.style.gridColumn = String(column);
    return node;
  }

  function heat(day) {
    const f = forecast.find((x) => sameDay(new Date(x.datetime), day));
    if (f?.temperature == null) return null;
    const max = Math.round(f.temperature);
    return h('span', { class: 'cal-temp', 'data-heat': max >= 38 ? 'high' : max >= 32 ? 'warm' : 'none' }, `${max}°`);
  }

  function block(b, day, today) {
    const many = b.events.length > 1;
    // More than two to a row go on one line each.
    const tight = b.events.length > b.span * 2;
    const shown = b.events.slice(0, b.span * 3);
    const items = shown.map((e) => {
      const item = h('span', { class: 'cal-event' },
        h('b', {}, timeOn(e, day, many ? 'start' : today ? 'line' : 'lines')), h('span', {}, e.what));
      item.style.background = colourFor(e.who, people);
      item.style.color = inkFor(e.who, people);
      return item;
    });
    const more = b.events.length - shown.length;
    const label = `${longDay(day)}: ${b.events.map((e) => e.what).join(', ')}`;
    return opener(`cal-block${many ? ' many' : ''}${tight ? ' tight' : ''}${b.span > 1 ? ' tall' : ''}`, day, label, items, more ? h('span', { class: 'cal-more' }, `+${more} more`) : null);
  }

  function drawWeek(today) {
    const days = Array.from({ length: 7 }, (_, i) => addDays(today, i));
    const perDay = days.map((d) => eventsOn(allEvents(), d));
    // Events with no name sit in a chip under the day, not in a row of their own.
    const others = perDay.map((list) => list.filter((e) => !e.who.length));
    const chips = others.some((list) => list.length);
    const first = chips ? 3 : 2;
    const rows = Math.max(1, names.length);
    week.style.gridTemplateRows = `62px ${chips ? '34px ' : ''}repeat(${rows},minmax(0,1fr))`;
    week.classList.toggle('roomy', rows <= 4);
    const nodes = [];
    days.forEach((d, i) => {
      const head = opener(`cal-day${i === 0 ? ' today' : ''}`, d, longDay(d),
        h('span', {}, i === 0 ? 'Today' : DAYS[d.getDay()], h('b', {}, String(d.getDate()))), heat(d));
      nodes.push(place(head, 1, i + 2));
      if (others[i].length) nodes.push(place(otherChip(d, others[i], i), 2, i + 2));
      const weekend = d.getDay() === 0 || d.getDay() === 6;
      for (let r = 0; r < rows; r++) nodes.push(place(h('div', { class: weekend ? 'cal-slot weekend' : 'cal-slot' }), r + first, i + 2));
      for (const b of dayBlocks(perDay[i].filter((e) => e.who.length), names)) nodes.push(place(block(b, d, i === 0), b.row + first, i + 2, b.span));
    });
    names.forEach((name, r) => {
      const at = h('span', { class: 'cal-at' });
      const lane = historyTap(app, settings.where?.[name], { class: 'cal-lane' }, h('span', {}, name), at);
      lane.style.background = people[name];
      lane.style.color = inkOn(people[name]);
      lane.dataset.person = name;
      nodes.push(place(lane, r + first, 1));
    });
    week.replaceChildren(...nodes);

    const after = addDays(today, 7);
    const next = allEvents().filter((e) => e.start >= after).sort((a, b) => a.start - b.start).slice(0, 6);
    later.replaceChildren(h('h2', {}, 'Later'), ...(next.length ? next.map((e) => {
      const bar = h('span', { class: 'cal-bar' });
      bar.style.background = colourFor(e.who, people);
      return opener('cal-next', addDays(e.start, 0), `${longDay(e.start)}: ${e.what}`, bar,
        h('span', {}, h('span', {}, h('b', {}, `${DAYS[e.start.getDay()]} ${e.start.getDate()}`), ` ${whoText(e.who, people)}`), h('span', { class: 'cal-what' }, e.what)));
    }) : [h('span', { class: 'mute' }, events ? 'Nothing more in the next 5 weeks' : '')]));
    drawLaterFold();
  }

  // A small chip under the day heading. Tap it to list that day's events with no name.
  function otherChip(day, list, column) {
    const isOpen = otherOpen === day.getTime();
    const chip = h('button', { class: 'cal-other', type: 'button', 'aria-expanded': String(isOpen),
      'aria-label': `${list.length} other ${list.length === 1 ? 'event' : 'events'} on ${longDay(day)}`,
      onclick: () => { otherOpen = isOpen ? null : day.getTime(); update(); } },
      `${list.length} other`, icon(CHEVRON, 14));
    const slot = h('div', { class: `cal-otherslot${isOpen ? ' open' : ''}` }, chip);
    if (isOpen) {
      slot.append(h('div', { class: `cal-pop${column >= 4 ? ' edge' : ''}` }, list.map((e) => h('button', { class: 'cal-event', type: 'button', onclick: () => showDay(day) },
        h('b', {}, timeOn(e, day, 'line')), h('span', {}, e.what)))));
    }
    return slot;
  }

  function drawMonth(today) {
    const first = mondayOf(today);
    const cells = Array.from({ length: 28 }, (_, i) => {
      const day = addDays(first, i);
      const list = eventsOn(allEvents(), day);
      const shown = list.length > 4 ? list.slice(0, 3) : list;
      const isToday = sameDay(day, today);
      const number = day.getDate() === 1 ? `1 ${MONTHS[day.getMonth()].slice(0, 3)}` : String(day.getDate());
      return opener(`cal-cell${isToday ? ' today' : ''}${day < today ? ' past' : ''}${list.length > 2 ? ' busy' : ''}`, day, longDay(day),
        h('span', { class: 'cal-date' }, isToday ? `${number} Today` : number),
        shown.map((e) => {
          const chip = h('span', { class: 'cal-chip' }, e.allDay ? null : h('b', {}, `${timeOn(e, day, 'start')} `), e.what);
          chip.style.background = colourFor(e.who, people);
          chip.style.color = inkFor(e.who, people);
          return chip;
        }),
        list.length > shown.length ? h('span', { class: 'cal-more' }, `+${list.length - shown.length} more`) : null);
    });
    month.replaceChildren(...WEEKDAYS.map((d) => h('span', { class: 'cal-dow' }, d)), ...cells);
  }

  function update() {
    // Ask again as soon as the calendar itself changes, and when a new week starts.
    const stamp = app.hass.states[entity]?.last_updated;
    if (seen !== undefined && stamp !== seen) poll.now();
    seen = stamp ?? null;
    const today = addDays(new Date(), 0);
    if (loaded && loaded !== mondayOf(today).getTime()) { loaded = 0; poll.now(); }

    setText(title, MONTHS[today.getMonth()]);
    setText(note, failed ? (events ? 'Not updating' : UNAVAILABLE) : events ? '' : 'Loading');
    tabs.forEach((t) => setAttr(t, 'aria-pressed', t.textContent === showing));
    weekBody.hidden = showing !== 'Week';
    month.hidden = showing !== 'Month';
    timeline.hidden = showing !== 'Timeline';

    // The timeline moves on with the clock.
    const minute = showing === 'Timeline' ? Math.floor(Date.now() / 60000) : '';
    const key = `${showing} ${today.getTime()} ${version} ${minute} ${otherOpen}`;
    if (key !== drawn) {
      drawn = key;
      if (showing === 'Week') drawWeek(today);
      else if (showing === 'Month') drawMonth(today);
      else drawTimeline(timeline, { app, where: settings.where, events: allEvents(), people, now: new Date(), open: showDay });
      if (open != null) drawSheet();
    }
    for (const lane of el.querySelectorAll('[data-person]')) {
      setText(lane.lastChild, whereabouts(app.hass, settings.where?.[lane.dataset.person]));
    }
  }

  return {
    el, update,
    show() { poll.start(); sky.start(); },
    hide() { poll.stop(); sky.stop(); close(); },
    // Back to this week when nobody has touched it for a while.
    idle() { close(); showing = 'Week'; otherOpen = null; laterOpen = false; },
  };
}
