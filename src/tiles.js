// A button for one device. Shows its real state, and says so when it can't be used.
function createTile(app, tile, look = '') {
  const state = h('span', { class: 'tile-state' });
  const el = h('button', { class: look || 'tile', type: 'button', onclick: tap }, h('span', { class: 'tile-name' }, tile.name), state);
  let busy = false;
  let asking = 0;
  holdHistory(el, tile.entity);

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
    await runFor(app, tile.name, stepsFor(tile, tile.entity && app.hass.states[tile.entity].state));
    busy = false;
    update();
  }

  function update() {
    const bad = tile.entity ? problem(app.hass, tile.entity) : '';
    const now = tile.entity && !bad ? app.hass.states[tile.entity].state : '';
    const on = now === 'on';
    setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
    setAttr(el, 'aria-pressed', on);
    setAttr(el, 'data-asking', Boolean(asking));
    const words = on ? 'On' : now === 'off' ? 'Off' : now === 'unknown' ? 'State unknown' : '';
    // Infrared and radio lights can't report back, so say it is only what was last sent.
    const sent = on || now === 'off' ? `Sent: ${now}` : words;
    setText(state, bad || (asking ? 'Tap again to confirm' : busy ? 'Sending' : tile.assumed ? sent : look ? '' : words));
  }

  return { el, update, stop() { clearTimeout(asking); asking = 0; } };
}
