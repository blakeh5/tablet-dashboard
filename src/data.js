// Reading Home Assistant states.
const MISSING = 'Not found';
const UNAVAILABLE = 'Unavailable';

// Why an entity can't be used, or '' when it can. "unknown" is normal for
// buttons, scenes and devices that don't report back, so it isn't a problem here.
function problem(hass, id) {
  const state = hass.states[id];
  if (!state) return MISSING;
  return state.state === 'unavailable' ? UNAVAILABLE : '';
}

function numberOf(hass, id) {
  const state = hass.states[id];
  if (!state || state.state === '') return null;
  const n = Number(state.state);
  return Number.isFinite(n) ? n : null;
}

function kilowatts(hass, id) {
  const n = numberOf(hass, id);
  if (n == null) return null;
  const unit = hass.states[id].attributes.unit_of_measurement;
  return unit === 'W' ? n / 1000 : unit === 'MW' ? n * 1000 : n;
}

// "2026-01-31 19:00:00" in the home's own time, as calendars report it.
function parseLocal(text) {
  const m = /^(\d+)-(\d+)-(\d+)(?:[ T](\d+):(\d+))?/.exec(text || '');
  return m ? new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : null;
}

const ALARM_TEXT = { disarmed: 'Disarmed', armed_home: 'Home', armed_away: 'Away', armed_night: 'Night', armed_vacation: 'Holiday', armed_custom_bypass: 'Armed', arming: 'Arming', pending: 'Pending', triggered: 'Alarm!', disarming: 'Disarming' };

// The small line under each side button. Each returns text for the current state.
const STATUS = {
  clock: () => formatTime(new Date()),

  value(hass, s) {
    const n = numberOf(hass, s.entity);
    if (n == null) return problem(hass, s.entity) || 'No reading';
    return `${n.toFixed(s.decimals ?? 1)}${s.unit ?? ''}`;
  },

  // The weather now, from a weather entity's temperature.
  weather(hass, s) {
    const bad = problem(hass, s.entity);
    if (bad) return bad;
    const t = Number(hass.states[s.entity].attributes.temperature ?? NaN);
    return Number.isFinite(t) ? `${t.toFixed(s.decimals ?? 0)}°` : 'No reading';
  },

  next_event(hass, s) {
    const bad = problem(hass, s.entity);
    if (bad) return bad;
    const { state, attributes } = hass.states[s.entity];
    const start = parseLocal(attributes.start_time);
    if (!start) return 'No events';
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const away = Math.round((day - today) / 864e5);
    if (attributes.all_day) return away <= 0 ? 'Today' : away < 7 ? DAYS[day.getDay()] : `${day.getDate()}/${day.getMonth() + 1}`;
    if (state === 'on') return 'Now';
    if (away <= 0) return 'Today';
    return away < 7 ? DAYS[day.getDay()] : `${day.getDate()}/${day.getMonth() + 1}`;
  },

  alarm(hass, s) {
    return problem(hass, s.entity) || ALARM_TEXT[hass.states[s.entity].state] || 'Unknown';
  },

  // Power, or a battery level once the power drops to nothing (solar at night).
  power(hass, s) {
    const kw = kilowatts(hass, s.entity);
    if (kw != null && (Math.abs(kw) >= 0.05 || !s.battery)) return `${kw.toFixed(1)} kW`;
    const level = s.battery ? numberOf(hass, s.battery) : null;
    if (level != null) return `${Math.round(level)}%`;
    return problem(hass, s.entity) || 'No reading';
  },

  count_on(hass, s) {
    const usable = s.entities.filter((id) => !problem(hass, id));
    if (!usable.length) return UNAVAILABLE;
    return `${usable.filter((id) => hass.states[id].state === 'on').length} on`;
  },

  // When a camera last saw something, with the camera's first word if it fits.
  movement(hass, s) {
    const last = camLastSeen(hass, s.cameras || []);
    if (!last || last.at < new Date().setHours(0, 0, 0, 0)) return 'Quiet';
    const time = formatTime(new Date(last.at)).replace(/ [ap]m$/, '');
    const text = `${(last.cam.name || '').split(' ')[0]} ${time}`.trim();
    return text.length <= 11 ? text : time;
  },

  playing(hass, s) {
    const usable = s.entities.filter((id) => !problem(hass, id));
    if (!usable.length) return UNAVAILABLE;
    return usable.some((id) => hass.states[id].state === 'playing') ? 'Playing' : 'Off';
  },
};
const STATUS_NEEDS = { value: 'entity', weather: 'entity', next_event: 'entity', alarm: 'entity', power: 'entity', count_on: 'entities', playing: 'entities', movement: 'cameras' };

// The one entity behind a side button's figure, for its history. Counts and clocks have none.
function statusEntity(hass, status) {
  if (!hass || !['value', 'weather', 'power', 'alarm'].includes(status?.type)) return null;
  const kw = status.type === 'power' ? kilowatts(hass, status.entity) : null;
  return status.type === 'power' && status.battery && !(Math.abs(kw ?? 0) >= 0.05) ? status.battery : status.entity;
}

function statusText(hass, status) {
  return status ? STATUS[status.type](hass, status) : '';
}
