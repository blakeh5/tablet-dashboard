// Home Assistant's own history window. One rule everywhere:
// tap a figure or a chart, hold anything whose tap already does something else.
const HOLD_MS = 600;
const HOLD_SLIP = 12; // moving further than this is a scroll or a slip, not a hold
const holds = new WeakMap();

// `entity` is an entity ID, or a function giving the one that applies at that moment.
function holdHistory(el, entity) { holds.set(el, entity); return el; }

const idOf = (entity) => (typeof entity === 'function' ? entity() : entity);

// A figure or chart: a button when there is an entity behind it, otherwise plain.
function historyTap(app, entity, props, ...children) {
  if (!entity) return h('div', props, ...children);
  return h('button', { ...props, class: `${props.class || ''} fig`.trim(), type: 'button', onclick: () => app.openHistory(idOf(entity)) }, ...children);
}

// Watches for holds on the whole screen. The window opens on letting go, so the
// finger coming up can't land on it, and the button's own tap is swallowed.
function watchHolds(app, root) {
  let press = null;
  let swallow = false;
  const clear = () => {
    if (!press) return;
    clearTimeout(press.timer);
    press.el.removeAttribute('data-held');
    press = null;
  };
  const on = (type, fn) => root.addEventListener(type, fn, true);
  on('pointerdown', (e) => {
    clear();
    swallow = false;
    const el = e.composedPath().find((node) => holds.has(node));
    if (!el || !idOf(holds.get(el))) return;
    press = { el, x: e.clientX, y: e.clientY, ready: false };
    press.timer = setTimeout(() => {
      press.ready = true;
      el.setAttribute('data-held', '');
      haptic(app.host);
    }, HOLD_MS);
  });
  on('pointermove', (e) => { if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > HOLD_SLIP) clear(); });
  on('pointercancel', clear);
  on('pointerup', () => {
    if (!press?.ready) return clear();
    const id = idOf(holds.get(press.el));
    clear();
    swallow = true;
    setTimeout(() => app.openHistory(id), 0);
  });
  on('click', (e) => {
    if (!swallow) return;
    swallow = false;
    e.stopPropagation();
    e.preventDefault();
  });
  on('contextmenu', (e) => { if (e.composedPath().some((node) => holds.has(node))) e.preventDefault(); });
  return clear;
}
