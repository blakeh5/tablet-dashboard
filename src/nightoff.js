// Turning the air con off at night: a small sheet that asks whether to leave it off until morning (the windows
// are open) or only pause Smart AC for 2 hours. It shows only when the plan sensor has a `night` part
// (`plan.night`: on, until, outside, bedroom, windows_open, safety_limit and the three actions) and it is night.
// With no answer it stays off until morning, and Home Assistant may ask on a phone.
function nightNow(app, planId) {
  const plan = app.hass?.states[planId]?.attributes?.plan;
  return plan?.night?.on ? { ...plan.night, season: plan.season } : null;
}
const nightTime = (text) => String(text || '').replace(/\s*([AP])M$/i, (m, x) => ` ${x.toLowerCase()}m`);
const windowsHold = (night) => Boolean(night?.windows_hold && night.shut_action);

function nightOffSheet(app) {
  const air = app.config.pages.aircon || {};
  const smart = { ...(app.config.pages.home?.aircon?.smart || {}), ...(air.smart || {}) };
  if (!smart.plan) return null;
  const heading = h('h2', {});
  const facts = h('p', { class: 'hb-lead' });
  const note = h('p', { class: 'hb-note' });
  const close = () => { shade.hidden = true; };
  const answer = (key) => { const night = nightNow(app, smart.plan); close(); if (night?.[key]) runFor(app, 'Smart AC', [{ action: night[key] }]); };
  const stay = pushButton({ class: 'strong' }, () => answer('off_action'));
  const pause = pushButton({}, () => answer('pause_action'), h('b', {}, 'Pause for 2 hours'), h('small', {}, 'Windows shut. Smart AC takes over again after that.'));
  const sheet = h('div', { class: 'sheet hb-sheet night-sheet', role: 'dialog', 'aria-label': 'Air con off' },
    h('div', { class: 'hb-head' }, heading, h('button', { type: 'button', class: 'hb-close', onclick: close }, 'Close')), facts, stay, pause, note);
  const shade = h('div', { class: 'shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  return {
    el: shade, close,
    // Call after the air con was turned off from this screen.
    ask() {
      const night = nightNow(app, smart.plan);
      if (!night?.off_action || !night.until || app.hass.states[smart.enabled]?.state !== 'on') return;
      const until = nightTime(night.until);
      const cooling = night.season !== 'heat';
      setText(heading, `Air con off until ${until}`);
      setText(facts, night.outside != null && night.bedroom != null ? `Outside ${Math.round(night.outside)}°, warmest bedroom ${Math.round(night.bedroom)}°.` : '');
      stay.replaceChildren(h('b', {}, `Off until ${until}`), h('small', {}, cooling ? 'Windows open, or you just want it off.' : 'Leave it off all night.'));
      pause.lastChild.textContent = cooling ? 'Windows shut. Smart AC takes over again after that.' : 'Smart AC takes over again after that.';
      setText(note, cooling && night.safety_limit ? `Either way, a bedroom at ${Number(night.safety_limit)}° or more for 15 minutes is still cooled.` : '');
      shade.hidden = false;
    },
  };
}
