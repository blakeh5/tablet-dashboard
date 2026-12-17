// The Calendar timeline: the next 36 hours running down the page, with a column for each person.
const TIMELINE_HOURS = 36;
const NIGHT_SCALE = 0.35; // hours from 11 pm to 6 am take less room
const SHORTEST = 1; // the least room a block is given, in daytime hours

const isNight = (hour) => hour >= 23 || hour < 6;

// Starts on the hour, at least an hour back, so something just started is still seen.
// place(time) gives how far down it falls, in daytime hours.
function timeScale(now) {
  const from = new Date(now.getTime() - HOUR);
  from.setMinutes(0, 0, 0);
  const hours = Array.from({ length: TIMELINE_HOURS }, (_, i) => new Date(from.getTime() + i * HOUR));
  const sizes = hours.map((d) => (isNight(d.getHours()) ? NIGHT_SCALE : 1));
  const tops = sizes.reduce((all, size) => [...all, all.at(-1) + size], [0]);
  const total = tops.at(-1);
  const to = new Date(from.getTime() + TIMELINE_HOURS * HOUR);
  const place = (time) => {
    const h = Math.max(0, Math.min(TIMELINE_HOURS, (time - from) / HOUR));
    const i = Math.min(TIMELINE_HOURS - 1, Math.floor(h));
    return tops[i] + (h - i) * sizes[i];
  };
  return { from, to, hours, total, place };
}

// Timed events as blocks. People who share one get a single block when their columns
// touch and nothing else of theirs is on then. Events that clash sit side by side.
function timelineBlocks(events, names, scale) {
  const items = events.map((e) => {
    const top = Math.min(scale.place(e.start), scale.total - SHORTEST);
    return {
      e, top, bottom: Math.max(scale.place(e.end), top + SHORTEST),
      columns: e.who.length ? e.who.map((n) => names.indexOf(n)).sort((a, b) => a - b) : [names.length],
    };
  });
  const clash = (a, b) => a.top < b.bottom - 0.01 && b.top < a.bottom - 0.01;
  const blocks = [];
  for (const item of items) {
    const { columns } = item;
    const joined = columns.every((c, i) => i === 0 || c === columns[i - 1] + 1)
      && !items.some((other) => other !== item && clash(item, other) && other.columns.some((c) => columns.includes(c)));
    if (joined) blocks.push({ ...item, column: columns[0], span: columns.length, lane: 0, lanes: 1 });
    else for (const column of columns) blocks.push({ ...item, column, span: 1, lane: 0, lanes: 1 });
  }
  // Within a column, each run of clashing blocks is shared out into lanes.
  for (let column = 0; column <= names.length; column++) {
    let run = [];
    let ends = [];
    const finish = () => { for (const b of run) b.lanes = ends.length; run = []; ends = []; };
    for (const b of blocks.filter((x) => x.column === column).sort((a, b2) => a.top - b2.top)) {
      if (run.length && b.top >= Math.max(...ends) - 0.01) finish();
      let lane = ends.findIndex((end) => b.top >= end - 0.01);
      if (lane < 0) lane = ends.length;
      ends[lane] = b.bottom;
      b.lane = lane;
      run.push(b);
    }
    finish();
  }
  return blocks;
}

// "today 3:30 pm" is just the time; later days are named.
function whenText(time, now) {
  if (sameDay(time, now)) return shortTime(time);
  return `${sameDay(time, addDays(now, 1)) ? 'tomorrow' : DAYS[time.getDay()]} ${shortTime(time)}`;
}

// Whether someone is free now, and until when. All-day events don't count.
function freeText(events, name, now, to) {
  const mine = events.filter((e) => !e.allDay && e.who.includes(name) && e.end > now).sort((a, b) => a.start - b.start);
  if (mine.length && mine[0].start <= now) {
    let end = mine[0].end;
    for (const e of mine) if (e.start <= end && e.end > end) end = e.end;
    return `Busy until ${whenText(end, now)}`;
  }
  return mine.length && mine[0].start < to ? `Free until ${whenText(mine[0].start, now)}` : 'Free';
}

// Draws into `el`. `open(day)` shows that day in full.
function drawTimeline(el, { app, where, events, people, now, open }) {
  const names = Object.keys(people);
  const scale = timeScale(now);
  const inView = events.filter((e) => e.start < scale.to && (e.end > scale.from || e.start >= scale.from));
  const timed = inView.filter((e) => !e.allDay);
  const allDay = inView.filter((e) => e.allDay);
  const other = inView.some((e) => !e.who.length);
  const columns = names.length + (other ? 1 : 0);
  const percent = (units) => `${(units / scale.total * 100).toFixed(3)}%`;
  const across = (units) => `${(units / Math.max(1, columns) * 100).toFixed(3)}%`;
  const dayName = (d) => (sameDay(d, now) ? 'Today' : sameDay(d, addDays(now, 1)) ? 'Tomorrow' : LONG_DAYS[d.getDay()]);

  const heads = [...names, ...(other ? [null] : [])].map((name) => {
    const head = historyTap(app, where?.[name], { class: 'tl-head' }, h('b', {}, name || 'Other'),
      name ? h('span', { class: 'tl-free' }, freeText(events, name, now, scale.to)) : null,
      name ? h('span', { class: 'tl-at' }) : null);
    head.style.background = name ? people[name] : NOBODY_BG;
    head.style.color = name ? inkOn(people[name]) : INK;
    if (name) head.dataset.person = name;
    return head;
  });

  // All-day events sit above the hours, so they don't hide when someone is free.
  const days = [...new Set(scale.hours.map((d) => addDays(d, 0).getTime()))].map((t) => new Date(t));
  const band = [...names, ...(other ? [null] : [])].map((name) => {
    const chips = days.flatMap((day) => eventsOn(allDay, day)
      .filter((e) => (name ? e.who.includes(name) : !e.who.length))
      .map((e) => ({ e, day })));
    // An event over several days is listed once.
    const once = chips.filter((c, i) => chips.findIndex((x) => x.e === c.e) === i);
    return h('div', { class: 'tl-cell' }, once.slice(0, 2).map(({ e, day }) => {
      const chip = h('button', { class: 'tl-chip', type: 'button', onclick: () => open(day) }, h('b', {}, `${dayName(day)} `), e.what);
      chip.style.background = colourFor(e.who, people);
      chip.style.color = inkFor(e.who, people);
      return chip;
    }), once.length > 2 ? h('button', { class: 'tl-more', type: 'button', onclick: () => open(once[2].day) }, `+${once.length - 2}`) : null);
  });

  const axis = h('div', { class: 'tl-axis' });
  const grid = h('div', { class: 'tl-grid' });
  scale.hours.forEach((time, i) => {
    const hour = time.getHours();
    const top = percent(scale.place(time));
    if (isNight(hour)) {
      const shade = h('div', { class: 'tl-night' });
      shade.style.top = top;
      shade.style.height = percent(NIGHT_SCALE);
      grid.append(shade);
    }
    const midnight = hour === 0;
    if (i && (midnight || (!isNight(hour) && hour % 2 === 0))) {
      const label = h('span', { class: midnight ? 'tl-hour day' : 'tl-hour' }, midnight ? `${DAYS[time.getDay()]} ${time.getDate()}` : shortTime(time));
      const line = h('div', { class: midnight ? 'tl-line day' : 'tl-line' });
      label.style.top = line.style.top = top;
      axis.append(label);
      grid.append(line);
    }
  });
  for (let c = 1; c < columns; c++) {
    const rule = h('div', { class: 'tl-rule' });
    rule.style.left = across(c);
    grid.append(rule);
  }
  for (const b of timelineBlocks(timed, names, scale)) {
    const size = b.bottom - b.top;
    const time = shortTime(b.e.start);
    const node = h('button', { class: size < 1.8 ? 'tl-event short' : 'tl-event', type: 'button', 'aria-label': `${time} ${b.e.what}`, onclick: () => open(addDays(b.e.start < scale.from ? scale.from : b.e.start, 0)) },
      h('b', {}, size < 1.8 ? time : timeOn(b.e, addDays(b.e.start, 0), 'line')), h('span', {}, b.e.what),
      size >= 3 && b.e.where ? h('span', { class: 'tl-where' }, b.e.where) : null);
    // Across a shared block the colours run sideways, to match the columns.
    const colour = colourFor(b.e.who, people);
    node.style.background = b.span > 1 ? colour.replace('linear-gradient(', 'linear-gradient(90deg,') : colour;
    node.style.color = inkFor(b.e.who, people);
    node.style.top = percent(b.top);
    node.style.height = percent(size);
    node.style.left = across(b.column + b.lane * b.span / b.lanes);
    node.style.width = across(b.span / b.lanes);
    grid.append(node);
  }
  const line = h('div', { class: 'tl-now' });
  line.style.top = percent(scale.place(now));
  grid.append(line);

  el.style.setProperty('--columns', Math.max(1, columns));
  el.replaceChildren(h('div', { class: 'tl-row' }, h('span', {}), heads),
    ...(allDay.length ? [h('div', { class: 'tl-row' }, h('span', { class: 'tl-label' }, 'All day'), band)] : []),
    h('div', { class: 'tl-body' }, axis, grid));
}
