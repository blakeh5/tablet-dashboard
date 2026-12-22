// The full-screen dashboard: side buttons, pages, light/dark, idle return, connection notice.
const THEMES = { auto: 'Auto', light: 'Light', dark: 'Dark' };
const DESIGN = { width: 1280, height: 800 };

class DashboardApp {
  constructor(config, { onExit, onHistory, onLayout }) {
    this.config = config;
    this.onExit = onExit;
    this.onHistory = onHistory;
    this.onLayout = onLayout;
    this.hass = null;
    this.connected = true;
    this.page = null;
    this.built = {};
    this.theme = store.get('theme', config.theme || 'auto');
    if (!THEMES[this.theme]) this.theme = 'auto';
    this.host = document.createElement('tablet-dashboard-screen');
    this.host.style.cssText = 'position:fixed;inset:0;z-index:7;display:block;overflow:hidden';
    this.root = this.host.attachShadow({ mode: 'open' });
    this.draw();
    this.fit = this.fit.bind(this);
    this.touched = this.touched.bind(this);
    this.systemDark = matchMedia('(prefers-color-scheme: dark)');
    this.applyTheme = this.applyTheme.bind(this);
  }

  draw() {
    this.nav = PAGES.filter((page) => !page.menu).map((page) => {
      const status = h('span', { class: 'nav-status' });
      const el = h('button', { class: 'nav', type: 'button', onclick: () => { haptic(this.host); this.open(page.id); } }, icon(page.icon), h('span', { class: 'nav-name' }, page.name), status);
      holdHistory(el, () => statusEntity(this.hass, this.config.pages[page.id]?.status));
      if (page.allowed) el.hidden = true;
      return { page, el, status };
    });
    this.themeButton = h('button', { class: 'theme', type: 'button', 'aria-label': 'Light, dark or auto. Hold for options.' });
    this.holdForOptions(this.themeButton);
    this.main = h('main');
    this.notice = h('div', { class: 'notice', role: 'status', hidden: '' }, 'No connection to Home Assistant. Showing the last known values.');
    this.toastEl = h('div', { class: 'toast', role: 'status', hidden: '' });
    this.options = this.drawOptions();
    this.advice = this.config.advice ? adviceSheet(this) : null;
    this.thinking = thinkingSheet(this);
    this.station = stationSheet(this);
    this.handback = handbackSheet(this);
    this.nightOff = nightOffSheet(this);
    this.stage = h('div', { class: 'stage' }, h('nav', { 'aria-label': 'Pages' }, this.nav.map((n) => n.el), this.themeButton), this.main, this.notice, this.toastEl, this.advice?.el, this.thinking?.el, this.station?.el, this.handback?.el, this.nightOff?.el, this.options);
    this.root.append(h('style', {}, STYLE), this.stage);
    this.dropHold = watchHolds(this, this.root);
    // Vibrate on every control except the side buttons and theme button, which do their own.
    this.main.addEventListener('click', (e) => {
      const button = e.target.closest?.('button');
      if (button && button.getAttribute('aria-disabled') !== 'true') haptic(this.host);
    });
  }

  holdForOptions(button) {
    let timer = 0;
    let held = false;
    const cancel = () => clearTimeout(timer);
    button.addEventListener('pointerdown', () => {
      held = false;
      cancel();
      timer = setTimeout(() => { held = true; haptic(this.host); this.showMenuPages(); this.options.hidden = false; }, 700);
    });
    for (const type of ['pointerup', 'pointerleave', 'pointercancel']) button.addEventListener(type, cancel);
    button.addEventListener('contextmenu', (e) => e.preventDefault());
    button.addEventListener('click', () => {
      if (held) { held = false; return; }
      haptic(this.host);
      const order = Object.keys(THEMES);
      this.theme = order[(order.indexOf(this.theme) + 1) % order.length];
      store.set('theme', this.theme);
      this.applyTheme();
    });
  }

  drawOptions() {
    const vibration = h('button', { type: 'button' });
    const label = () => setText(vibration, `Vibration: ${store.get('vibration', 'on') === 'on' ? 'On' : 'Off'}`);
    vibration.addEventListener('click', () => {
      store.set('vibration', store.get('vibration', 'on') === 'on' ? 'off' : 'on');
      label();
      haptic(this.host);
    });
    label();
    // Phone or tablet layout on this device: Auto picks by the screen's width.
    const LAYOUTS = { auto: 'Auto', phone: 'Phone', tablet: 'Tablet' };
    const layout = h('button', { type: 'button' });
    const layoutLabel = () => setText(layout, `Layout: ${LAYOUTS[store.get('layout', 'auto')] || 'Auto'}`);
    layout.addEventListener('click', () => {
      const order = Object.keys(LAYOUTS);
      store.set('layout', order[(order.indexOf(store.get('layout', 'auto')) + 1) % order.length]);
      layoutLabel();
      haptic(this.host);
      this.onLayout?.();
    });
    layoutLabel();
    const close = () => { this.options.hidden = true; };
    // Pages without a side button (Devices), each shown only to those it allows.
    this.menuPages = PAGES.filter((p) => p.menu).map((page) => {
      const el = h('button', { type: 'button', hidden: '', onclick: () => { close(); this.open(page.id); } }, page.name);
      return { page, el };
    });
    const sheet = h('div', { class: 'sheet', role: 'dialog', 'aria-label': 'Options' },
      h('h2', {}, 'Options'), this.menuPages.map((m) => m.el), vibration, layout,
      h('button', { type: 'button', onclick: () => location.reload() }, 'Reload'),
      h('button', { type: 'button', onclick: () => { close(); this.onExit(); } }, 'Show Home Assistant menu'),
      h('button', { type: 'button', class: 'strong', onclick: close }, 'Close'),
      h('p', {}, 'History: tap a figure, or hold a button.'),
      h('p', {}, `Version ${VERSION}`));
    return h('div', { class: 'shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  }

  // Devices and any other page without a side button: in Options, for those it allows.
  showMenuPages() {
    for (const m of this.menuPages || []) m.el.hidden = m.page.allowed?.(this) === false;
  }

  start() {
    if (this.running) return;
    this.running = true;
    if (!document.getElementById('tablet-dashboard-fonts')) document.head.append(h('style', { id: 'tablet-dashboard-fonts' }, FONTS));
    document.body.append(this.host);
    window.addEventListener('resize', this.fit);
    // The whole window, so that using Home Assistant's history window counts too.
    window.addEventListener('pointerdown', this.touched, true);
    window.addEventListener('keydown', this.touched, true);
    this.systemDark.addEventListener('change', this.applyTheme);
    this.fit();
    this.applyTheme();
    this.touched();
    this.tick();
    this.open(this.page || 'home');
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.built[this.page]?.hide?.();
    window.removeEventListener('resize', this.fit);
    window.removeEventListener('pointerdown', this.touched, true);
    window.removeEventListener('keydown', this.touched, true);
    this.dropHold();
    this.systemDark.removeEventListener('change', this.applyTheme);
    for (const t of ['idleTimer', 'clockTimer', 'lostTimer', 'toastTimer']) { clearTimeout(this[t]); this[t] = 0; }
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.toastEl.hidden = true;
    this.advice?.close();
    this.thinking?.close();
    this.station?.close();
    this.handback?.close();
    this.nightOff?.close();
    this.page = null;
    this.main.replaceChildren();
    this.host.remove();
  }

  // Home Assistant sends a new hass for every change in the house: draw at most once a frame.
  setHass(hass) {
    this.hass = hass;
    if (this.running && !this.frame) this.frame = requestAnimationFrame(() => { this.frame = 0; this.update(); });
  }

  update() {
    if (!this.hass) return;
    this.applyConnection();
    this.applyTheme();
    for (const n of this.nav) {
      setText(n.status, statusText(this.hass, this.config.pages[n.page.id]?.status));
      if (n.page.allowed) n.el.hidden = !n.page.allowed(this);
    }
    this.showMenuPages();
    if (this.page && PAGES.find((p) => p.id === this.page)?.allowed?.(this) === false) this.open('home');
    this.built[this.page]?.update();
    this.advice?.update();
    this.thinking?.update();
    this.station?.update();
    this.handback?.update();
  }

  openAdvice() { if (this.running && this.advice) { this.thinking?.close(); this.advice.open(); } }

  openThinking() { if (this.running && this.thinking) { this.advice?.close(); this.station?.close(); this.thinking.open(); } }

  openHandback() { if (this.running && this.handback) { this.advice?.close(); this.thinking?.close(); this.station?.close(); this.handback.open(); } }

  openStation() { if (this.running && this.station) { this.advice?.close(); this.thinking?.close(); this.station.open(); } }

  // Controls stop straight away; the notice waits 3 seconds so a brief drop doesn't flash.
  applyConnection() {
    this.connected = this.hass.connected !== false;
    if (this.connected) {
      clearTimeout(this.lostTimer);
      this.lostTimer = 0;
      this.notice.hidden = true;
    } else if (!this.lostTimer) {
      this.lostTimer = setTimeout(() => { this.notice.hidden = false; }, 3000);
    }
  }

  applyTheme() {
    const sun = this.hass?.states[this.config.sun || 'sun.sun']?.state;
    const night = sun === 'below_horizon' || (sun !== 'above_horizon' && this.systemDark.matches);
    const dark = this.theme === 'dark' || (this.theme === 'auto' && night);
    setAttr(this.stage, 'data-theme', dark ? 'dark' : 'light');
    setText(this.themeButton, THEMES[this.theme]);
  }

  // Scales the 1280 x 800 design up or down. Spare room goes to the pages, not to black bars.
  fit() {
    const scale = Math.min(innerWidth / DESIGN.width, innerHeight / DESIGN.height) || 1;
    this.stage.style.width = `${innerWidth / scale}px`;
    this.stage.style.height = `${innerHeight / scale}px`;
    this.stage.style.transform = `scale(${scale})`;
  }

  open(id) {
    if (PAGES.find((p) => p.id === id)?.allowed?.(this) === false) id = 'home';
    const changed = this.page !== id || !this.main.firstChild;
    if (changed) {
      if (this.page !== id) this.built[this.page]?.hide?.();
      const page = PAGES.find((p) => p.id === id);
      this.built[id] ??= (page.build || basicPage)(this, page, this.config.pages[id] || {});
      this.page = id;
      this.main.replaceChildren(this.built[id].el);
    }
    for (const n of this.nav) setAttr(n.el, 'aria-current', n.page.id === id ? 'page' : 'false');
    this.update();
    if (changed) this.built[id].show?.();
  }

  touched() {
    clearTimeout(this.idleTimer);
    const minutes = this.config.idle_minutes ?? 5;
    if (minutes > 0) this.idleTimer = setTimeout(() => { this.options.hidden = true; this.advice?.close(); this.thinking?.close(); this.station?.close(); this.handback?.close(); this.nightOff?.close(); this.closeHistory(); this.open('home'); Object.values(this.built).forEach((p) => p.idle?.()); }, minutes * 60000);
  }

  // A sensor's first view already has its chart, and a close button, so it opens there.
  // Anything else opens on the history view, which has no switches on it.
  openHistory(entityId, view = /^(binary_)?sensor\./.test(entityId) ? 'info' : 'history') {
    if (!this.running || !entityId || !this.hass?.states[entityId]) return;
    if (!this.connected) return this.toast('No connection to Home Assistant');
    this.onHistory(entityId, view);
  }

  // Home Assistant closes its window on "back", which it marks in the browser history.
  closeHistory() {
    if (window.history.state?.dialog === 'ha-more-info-dialog') window.history.back();
  }

  // Once a minute, on the minute, for the clock and event times.
  tick() {
    clearTimeout(this.clockTimer);
    this.clockTimer = setTimeout(() => { this.update(); this.tick(); }, 60050 - (Date.now() % 60000));
  }

  toast(text) {
    if (!this.running) return;
    setText(this.toastEl, text);
    this.toastEl.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { this.toastEl.hidden = true; }, 5000);
  }
}
