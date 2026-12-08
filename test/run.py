"""Checks the built card in Chrome against a pretend Home Assistant. Screenshots go to test/out."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).parent.parent
OUT = ROOT / "test/out"
OUT.mkdir(exist_ok=True)

SETUP = """() => {
  window.calls = []; window.buzz = 0; window.failNext = false;
  navigator.vibrate = () => { window.buzz++; return true; };
  const st = (state, attributes = {}) => ({ state, attributes });
  const d = new Date(Date.now() + 2 * 864e5), p = (n) => String(n).padStart(2, '0');
  window.states = {
    'sun.sun': st('above_horizon'), 'calendar.a': st('off', { start_time: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} 15:30:00` }),
    'sensor.t': st('22.84'), 'alarm_control_panel.a': st('disarmed'), 'sensor.pv': st('4210', { unit_of_measurement: 'W' }), 'sensor.soc': st('54.2'),
    'light.a': st('on'), 'light.b': st('off'), 'light.dead': st('unavailable'), 'input_boolean.ir': st('off'), 'media_player.a': st('idle'),
  };
  window.push = (patch = {}, connected = true) => {
    Object.assign(window.states, patch);
    card.hass = { connected, states: { ...window.states }, callService: async (...a) => { if (window.failNext) { window.failNext = false; throw new Error('x'); } calls.push(a); } };
  };
  window.st = st;
  const step = (action) => ({ action });
  window.config = { type: 'custom:tablet-dashboard', idle_minutes: 5, pages: {
    home: { status: { type: 'clock' } }, calendar: { status: { type: 'next_event', entity: 'calendar.a' } },
    aircon: { status: { type: 'value', entity: 'sensor.t', unit: '°' } }, cameras: { status: { type: 'alarm', entity: 'alarm_control_panel.a' } },
    energy: { status: { type: 'power', entity: 'sensor.pv', battery: 'sensor.soc' } },
    lights: { status: { type: 'count_on', entities: ['light.a', 'light.b', 'light.dead'] }, tiles: [
      { name: 'Lamp', entity: 'light.a' }, { name: 'Infrared', entity: 'input_boolean.ir', on: [step('remote.send_command'), step('input_boolean.turn_on')], off: [step('input_boolean.turn_off')] },
      { name: 'Dead', entity: 'light.dead' }, { name: 'Gone', entity: 'light.gone' }, { name: 'Door', confirm: true, tap: step('button.press') }] },
    music: { status: { type: 'playing', entities: ['media_player.a'] } } } };
  window.card = document.createElement('tablet-dashboard');
  card.setConfig(config); document.getElementById('ha').append(card); push();
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    page = browser.new_page(viewport={"width": 1280, "height": 800})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.clock.install()
    page.set_content('<body style="margin:0"><div id="ha" style="transform:translateZ(0);height:300px">HA</div>')
    page.add_script_tag(path=str(ROOT / "dist/tablet-dashboard.js"))
    page.evaluate(SETUP)
    page.clock.run_for(100)

    nav = lambda name: page.locator("nav button", has_text=name)
    tile = lambda name: page.locator(".tile", has_text=name)
    theme = page.locator(".theme")
    look = lambda: page.locator(".stage").get_attribute("data-theme")
    def calls():
        out = page.evaluate("calls.map((c) => c[0] + '.' + c[1])"); page.evaluate("calls = []"); return out
    def has(locator, text): assert text in locator.inner_text(), (text, locator.inner_text())
    def push(js="", connected="true"): page.evaluate(f"push({{{js}}}, {connected})"); page.clock.run_for(50)

    # Side buttons, their status lines and every page
    has(nav("Calendar"), "3:30 pm"); has(nav("Air con"), "22.8°"); has(nav("Cameras"), "Disarmed")
    has(nav("Energy"), "4.2 kW"); has(nav("Lights"), "1 on"); has(nav("Music"), "Off")
    page.screenshot(path=OUT / "home-light.png")
    for name in ["Calendar", "Air con", "Cameras", "Energy", "Lights", "Music", "Home"]:
        nav(name).click()
        assert page.locator("h1").inner_text() == name and nav(name).get_attribute("aria-current") == "page"
    assert page.evaluate("buzz") == 7
    for n in page.locator(".nav-status").all():
        assert n.evaluate("e => e.offsetWidth <= 88"), n.inner_text()

    # Solar at zero shows the battery; unavailable is said plainly
    push("'sensor.pv': st('0', {unit_of_measurement: 'W'}), 'sensor.t': st('unavailable')")
    has(nav("Energy"), "54%"); has(nav("Air con"), "Unavailable")

    # Light, dark, auto
    assert look() == "light"
    push("'sun.sun': st('below_horizon')"); assert look() == "dark"
    theme.click(); assert theme.inner_text() == "Light" and look() == "light"
    theme.click(); assert theme.inner_text() == "Dark" and look() == "dark"
    theme.click(); assert theme.inner_text() == "Auto" and look() == "dark"

    # Tiles
    nav("Lights").click()
    tile("Lamp").click(); assert calls() == ["homeassistant.toggle"]
    tile("Infrared").click(); page.clock.run_for(50); assert calls() == ["remote.send_command", "input_boolean.turn_on"]
    push("'input_boolean.ir': st('on')"); tile("Infrared").click(); page.clock.run_for(50); assert calls() == ["input_boolean.turn_off"]
    has(tile("Dead"), "Unavailable"); has(tile("Gone"), "Not found")
    tile("Dead").click(force=True); tile("Gone").click(force=True); assert calls() == []
    tile("Door").click(); has(tile("Door"), "Tap again"); assert calls() == []
    page.clock.run_for(4100); tile("Door").click(); assert calls() == []
    tile("Door").click(); page.clock.run_for(50); assert calls() == ["button.press"]
    push("'input_boolean.ir': st('off')"); page.evaluate("failNext = true"); tile("Infrared").click(); page.clock.run_for(50)
    assert calls() == [] and "didn't respond" in page.locator(".toast").inner_text()
    page.screenshot(path=OUT / "lights-dark.png")

    # Lost connection: controls stop at once, notice after 3 seconds, both clear
    push(connected="false"); tile("Lamp").click(force=True); assert calls() == []
    assert page.locator(".notice").is_hidden(); page.clock.run_for(3100); assert page.locator(".notice").is_visible()
    page.screenshot(path=OUT / "lost.png")
    push(); assert page.locator(".notice").is_hidden()

    # Idle return, restarted by a touch
    page.clock.run_for(200_000); tile("Lamp").click(); page.clock.run_for(200_000); assert page.locator("h1").inner_text() == "Lights"
    page.clock.run_for(101_000); assert page.locator("h1").inner_text() == "Home"

    # Options, leaving full screen, coming back
    def hold():
        theme.hover(); page.mouse.down(); page.clock.run_for(800); page.mouse.up()
    hold(); assert page.locator(".sheet").is_visible() and theme.inner_text() == "Auto"
    page.screenshot(path=OUT / "options.png")
    page.get_by_text("Vibration: On").click(); assert page.get_by_text("Vibration: Off").is_visible()
    page.get_by_text("Show Home Assistant menu").click()
    screens = lambda: page.locator("tablet-dashboard-screen").count()
    assert screens() == 0
    page.get_by_text("Open full screen").click(); assert screens() == 1
    hold(); page.get_by_text("Show Home Assistant menu").click(); page.clock.run_for(301_000); assert screens() == 1

    # Editing the dashboard, and leaving it, take the screen away
    page.evaluate("card.preview = true"); assert screens() == 0
    page.evaluate("card.preview = false"); assert screens() == 1
    page.evaluate("card.remove()"); assert screens() == 0
    page.evaluate("ha.append(card)"); assert screens() == 1

    # Other screen shapes fill the screen
    for w, hgt in [(1472, 920), (1472, 860), (1178, 736), (1600, 800)]:
        page.set_viewport_size({"width": w, "height": hgt})
        for _ in range(50):  # the resize event arrives a moment later
            box = page.locator(".stage").bounding_box()
            if abs(box["width"] - w) < 1 and abs(box["height"] - hgt) < 1: break
        else: raise AssertionError((w, hgt, box))

    # Mistakes in the settings are explained
    for bad in ["{pages:{attic:{}}}", "{pages:{lights:{tiles:[{name:'x'}]}}}", "{pages:{home:{status:{type:'toString'}}}}", "{pages:{lights:{tiles:[{name:'x',tap:{service:'a.b'}}]}}}"]:
        assert page.evaluate(f"(() => {{ try {{ document.createElement('tablet-dashboard').setConfig({bad}); return '' }} catch (e) {{ return e.message }} }})()"), bad
    assert not errors, errors
    browser.close()
print("All checks passed")
