// Every page, in side button order. A page is built the first time it is opened.
// build(app, page, settings) returns { el, update(), show?(), hide?(), idle?() }.
// A page with allowed(app) shows only when that says yes (and needs its settings).
// A page with menu: true has no side button; it opens from the Options sheet (hold Auto).
const PAGES = [
  { id: 'home', name: 'Home', icon: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6', build: homePage },
  { id: 'weather', name: 'Weather', icon: 'M7 18h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 18zM8 3.5v1.5M3.5 8H5M4.8 4.8l1 1', build: weatherPage },
  { id: 'calendar', name: 'Calendar', icon: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', build: calendarPage },
  { id: 'aircon', name: 'Air con', icon: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8a2.5 2.5 0 1 1-2.5 2.5', build: airconPage },
  { id: 'cameras', name: 'Cameras', icon: 'M3 7h12v10H3zM15 11l6-4v10l-6-4', build: camerasPage },
  { id: 'energy', name: 'Energy', icon: 'M13 3 5 14h6l-1 7 8-11h-6z', build: energyPage },
  { id: 'lights', name: 'Lights', icon: 'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z', build: lightsPage },
  { id: 'music', name: 'Music', icon: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0', build: musicPage },
  { id: 'devices', name: 'Devices', icon: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4', build: devicesPage, allowed: devicesAllowed, menu: true },
];

// Stands in until a page is built: its title, plus any tiles given in the settings.
function basicPage(app, page, settings) {
  const tiles = (settings.tiles || []).map((t) => createTile(app, t));
  const body = tiles.length
    ? h('div', { class: 'tiles' }, tiles.map((t) => t.el))
    : h('div', { class: 'empty' }, icon(page.icon, 44), 'Not built yet');
  return {
    el: h('section', { class: 'page', 'aria-label': page.name }, h('h1', {}, page.name), body),
    update() { tiles.forEach((t) => t.update()); },
    hide() { tiles.forEach((t) => t.stop()); },
  };
}
