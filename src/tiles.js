// A button for one device. Shows its real state, and says so when it can't be used.
function createTile(app, tile) {
  const state = h('span', { class: 'tile-state' });
  const el = h('button', { class: 'tile', type: 'button', onclick: tap }, h('span', { class: 'tile-name' }, tile.name), state);
  let busy = false;
  let asking = 0;

  async function tap() {
    if (busy || !app.connected || (tile.entity && problem(app.hass, tile.entity))) return;
    if (tile.confirm && !asking) {
      asking = setTimeout(() => { asking = 0; update(); }, 4000);
      return update();
    }
    clearTimeout(asking);
    asking = 0;
    busy = true;
    update();
    try {
      await runSteps(app.hass, stepsFor(tile, tile.entity && app.hass.states[tile.entity].state));
    } catch (err) {
      console.error('Tablet Dashboard:', tile.name, err);
      app.toast(`${tile.name} didn't respond`);
    }
    busy = false;
    update();
  }

  function update() {
    const bad = tile.entity ? problem(app.hass, tile.entity) : '';
    const now = tile.entity && !bad ? app.hass.states[tile.entity].state : '';
    const on = now === 'on';
    setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
    setAttr(el, 'aria-pressed', on);
    setText(state, bad || (asking ? 'Tap again to confirm' : busy ? 'Sending' : on ? 'On' : now === 'off' ? 'Off' : now === 'unknown' ? 'State unknown' : ''));
  }

  return { el, update, stop() { clearTimeout(asking); asking = 0; } };
}
