// Running what a tile does: one Home Assistant action, or several in order.
function asList(steps) { return steps == null ? [] : Array.isArray(steps) ? steps : [steps]; }

// A tile can give `tap`, or `on` and `off`. With neither, its entity is toggled.
function stepsFor(tile, state) {
  if (tile.on || tile.off) return asList(state === 'on' ? tile.off : tile.on);
  if (tile.tap) return asList(tile.tap);
  return [{ action: 'homeassistant.toggle', target: { entity_id: tile.entity } }];
}

// Stops at the first failure, so a helper is never marked on when the command wasn't sent.
async function runSteps(hass, steps) {
  for (const step of steps) {
    const [domain, service] = step.action.split('.');
    await hass.callService(domain, service, step.data || {}, step.target, false);
  }
}

// Short vibration. Fully Kiosk, then the browser; the Home Assistant app listens for the event.
function haptic(root) {
  if (store.get('vibration', 'on') !== 'on') return;
  root.dispatchEvent(new CustomEvent('haptic', { detail: 'light', bubbles: true, composed: true }));
  if (window.externalApp || window.externalAppV2 || window.webkit?.messageHandlers?.externalBus) return;
  try {
    if (typeof window.fully?.vibrate === 'function') window.fully.vibrate(15);
    else navigator.vibrate?.(15);
  } catch { /* no vibration on this device */ }
}

// Runs steps for a named control and says so if they fail. True when they were sent.
async function runFor(app, name, steps) {
  try {
    if (!app.connected) throw new Error('No connection');
    await runSteps(app.hass, steps);
    return true;
  } catch (err) {
    console.error('Tablet Dashboard:', name, err);
    app.toast(`${name} didn't respond`);
    return false;
  }
}
