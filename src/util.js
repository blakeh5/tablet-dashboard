// Small helper for building elements. Text always goes in as text, never as HTML.
function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else if (key === 'class') el.className = value;
    else el.setAttribute(key, value);
  }
  el.append(...children.flat().filter((c) => c != null));
  return el;
}

function svg(tag, props = {}, ...children) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(props)) el.setAttribute(key, value);
  el.append(...children.flat());
  return el;
}

function icon(path, size = 32) {
  return svg('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, svg('path', { d: path }));
}

// Only touches the page when something really changed.
function setText(el, text) { if (el.textContent !== text) el.textContent = text; }
function setAttr(el, name, value) { if (el.getAttribute(name) !== String(value)) el.setAttribute(name, value); }

// Compares with what was last asked for, because browsers rewrite colours and gradients.
const styles = new WeakMap();
function setStyle(el, name, value) {
  let last = styles.get(el);
  if (!last) styles.set(el, last = {});
  if (last[name] !== value) { last[name] = value; el.style[name] = value; }
}

// Choices kept on this device. If storage is blocked they last until the page reloads.
const choices = {};
const store = {
  get(key, fallback) {
    try { choices[key] ??= localStorage.getItem(`tablet-dashboard.${key}`) ?? undefined; } catch { /* blocked */ }
    return choices[key] ?? fallback;
  },
  set(key, value) {
    choices[key] = value;
    try { localStorage.setItem(`tablet-dashboard.${key}`, value); } catch { /* blocked */ }
  },
};

function formatTime(date) {
  const hour = date.getHours();
  return `${hour % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Runs a job now and then every so often, only while its page is open and the screen is on.
// A job that fails or returns false is tried again sooner.
function poller(app, job, every, retry = 15000) {
  let timer = 0;
  let on = false;
  let busy = false;
  let again = false;
  async function run() {
    clearTimeout(timer);
    if (!on || document.hidden) return;
    if (busy) { again = true; return; }
    busy = true;
    let ok = false;
    try { ok = app.hass && app.connected ? await job() : false; } catch (err) { console.warn('Tablet Dashboard:', err); }
    busy = false;
    if (!on) return;
    clearTimeout(timer);
    timer = setTimeout(run, again ? 1000 : ok ? every : Math.min(retry, every));
    again = false;
  }
  const seen = () => { if (!document.hidden) run(); };
  return {
    start() { if (on) return; on = true; document.addEventListener('visibilitychange', seen); run(); },
    stop() { on = false; clearTimeout(timer); document.removeEventListener('visibilitychange', seen); },
    now() { run(); },
  };
}

// Plus and minus buttons: several quick taps are sent as one change. The new value
// shows straight away and gives way to the real one if the device doesn't follow.
function createStepper({ read, limits, send, changed, wait }) {
  let wanted = null;
  let timer = 0;
  return {
    value: () => wanted ?? read(),
    press(by) {
      const [min, max] = limits();
      wanted = Math.max(min, Math.min(max, (wanted ?? read()) + by));
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const sent = wanted;
        const mine = timer;
        const ok = await send(sent);
        if (timer !== mine) return;
        timer = setTimeout(() => { wanted = null; timer = 0; changed(); }, ok ? 8000 : 0);
      }, wait);
      changed();
    },
  };
}
