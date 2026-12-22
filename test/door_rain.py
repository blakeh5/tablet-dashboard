"""Checks the door's sound (only after the doorbell) and the rain on the house picture (only from the rain sensor)."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).parent.parent
SETUP = re.search(r'SETUP = """(.*?)"""', (ROOT / "test/run.py").read_text(), re.S).group(1)
DOT = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9"><rect width="16" height="9" fill="#789"/></svg>'

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--autoplay-policy=no-user-gesture-required"])
    page = browser.new_page(viewport={"width": 1280, "height": 800})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.clock.install(time="2026-03-10T13:00:00")
    page.route("http://ha.test/**", lambda r: r.fulfill(body=DOT, content_type="image/svg+xml"))
    page.set_content('<body style="margin:0"><div id="ha" style="transform:translateZ(0);height:300px">HA</div>')
    page.add_script_tag(path=str(ROOT / "dist/tablet-dashboard.js"))
    page.evaluate("""() => { window.loadCardHelpers = async () => ({ createCardElement: (c) => {
      const el = document.createElement('div'); el.attachShadow({ mode: 'open' });
      const v = document.createElement('video'); v.muted = !!c.muted; v.play = async () => {}; window.video = v; el.shadowRoot.append(v); return el; } }); }""")
    page.evaluate(SETUP)
    page.evaluate("""() => { const home = config.pages.home;
      home.rain = 'sensor.gauge'; home.camera_card = { type: 'custom:webrtc-camera', entity: 'camera.a' };
      config.pages.cameras.cameras[0].detect = ['binary_sensor.door_person', 'binary_sensor.door_visitor'];
      states['weather.now'] = st('lightning-rainy', { temperature: 30 }); states['sensor.gauge'] = st('0.0');
      states['sensor.old'] = { ...st('1'), last_changed: '2026-03-01T00:00:00Z' }; // Home Assistant started long ago
      card.setConfig(config); push(); }""")

    def settle(ms=100): page.clock.run_for(ms); page.wait_for_timeout(60); page.clock.run_for(20)
    def push(js): page.evaluate(f"push({{{js}}})"); settle()
    settle(500); settle()
    silent = lambda: page.evaluate("video.muted")
    big = lambda: page.locator(".card.door").get_attribute("data-big") == "true"
    now = "last_changed: new Date().toISOString()"

    assert silent()
    push(f"'binary_sensor.door_person': {{...st('on'), {now}}}"); assert big() and silent(), "a person must not turn the sound on"
    settle(61_000); push("'binary_sensor.door_person': st('off')"); assert not big()
    push(f"'binary_sensor.door_visitor': {{...st('on'), {now}}}"); assert big() and not silent(), "the doorbell turns it on"
    push("'binary_sensor.door_visitor': st('off')"); settle(30_000); assert not silent()
    settle(31_000); assert silent(), "off again after a minute"
    push(f"'binary_sensor.door_visitor': {{...st('on'), {now}}}"); assert not silent()
    page.locator(".door-close").click(); settle(1000); assert silent() and not big(), "Close ends it"
    push("'binary_sensor.door_visitor': st('off')"); push(f"'binary_sensor.door_visitor': {{...st('on'), {now}}}"); assert not silent()
    page.evaluate("window.old = video"); page.locator("nav button", has_text="Lights").click(); settle(); assert page.evaluate("old.muted"), "leaving Home ends it"

    rain = lambda: float(page.locator(".sky-front").first.get_attribute("data-rain")) > 0
    page.locator("nav button", has_text="Home").click(); settle()
    for weather, gauge, want in [("lightning-rainy", "0.0", False), ("lightning-rainy", "0.4", True), ("sunny", "0.2", True), ("sunny", "0", False), ("rainy", "unavailable", False), ("pouring", "on", True), ("rainy", "off", False)]:
        push(f"'weather.now': st('{weather}', {{temperature: 30}}), 'sensor.gauge': st('{gauge}')")
        assert rain() == want, (weather, gauge, rain())
    page.evaluate("delete config.pages.home.rain; card.setConfig(config); push()"); settle(200)
    push("'weather.now': st('rainy', {temperature: 30})"); assert rain(), "without a rain sensor the weather decides, as before"
    # The calendar's rows follow people_order, with anyone left out last
    page.evaluate("config.people_order = ['Sam', 'Alex']; card.setConfig(config); push()"); page.locator("nav button", has_text="Calendar").click(); settle()
    text = page.locator("main > section").first.inner_text(); assert text.index("\nSam\n") < text.index("\nAlex\n") < text.index("\nJo\n"), text
    assert not errors, errors
    browser.close()
print("door and rain: fine")
