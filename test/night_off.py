"""Checks the question after turning the air con off at night, and the Windows are shut button."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).parent.parent
OUT = ROOT / "test/out"
OUT.mkdir(exist_ok=True)
SETUP = re.search(r'SETUP = """(.*?)"""', (ROOT / "test/run.py").read_text(), re.S).group(1)
DOT = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9"><rect width="16" height="9" fill="#789"/></svg>'

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for size in [(1280, 800), (400, 860)]:
        page = browser.new_page(viewport={"width": size[0], "height": size[1]})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.clock.install(time="2026-03-10T22:30:00")
        page.route("http://ha.test/**", lambda r: r.fulfill(body=DOT, content_type="image/svg+xml"))
        page.set_content('<body style="margin:0"><div id="ha" style="transform:translateZ(0);height:300px">HA</div>')
        page.add_script_tag(path=str(ROOT / "dist/tablet-dashboard.js"))
        page.evaluate(SETUP)
        page.evaluate("""() => { window.plan = (night, more = {}) => st('cool', { plan: { mode: 'off', season: 'cool', reason: 'cooler outside, so the windows are probably open', ...more,
            night: { on: true, until: '6:00 AM', windows: 'Not said', outside: 19, bedroom: 24.7, safety_limit: 26, off_action: 'script.all_night', pause_action: 'script.two', shut_action: 'script.shut', ...night } } });
          states['sensor.plan'] = plan({}); states['climate.ac'] = st('cool', { temperature: 22, min_temp: 16, max_temp: 32, hvac_modes: ['off', 'cool'], fan_modes: ['low'], fan_mode: 'low' });
          config.pages.home.aircon.smart.plan = 'sensor.plan'; card.setConfig(config); push(); }""")
        settle = lambda ms=100: (page.clock.run_for(ms), page.wait_for_timeout(60), page.clock.run_for(20))
        settle(500)
        page.locator("nav button", has_text="Air con").first.click(); settle()
        off = page.locator('[data-mode="off"]'); sheet = page.locator(".night-sheet")
        called = lambda: page.evaluate("calls.map((c) => c.slice(0, 2).join('.'))")
        off.click(); settle(); assert sheet.is_visible()
        text = sheet.inner_text(); assert "Air con off until 6:00 am" in text and "Outside 19°, warmest bedroom 25°" in text and "26° or more" in text, text
        page.screenshot(path=str(OUT / f"night-{size[0]}.png"))
        sheet.locator("button", has_text="Off until").click(); settle(); assert called()[-1] == "script.all_night" and not sheet.is_visible(), called()
        off.click(); settle(); sheet.locator("button", has_text="Pause for 2 hours").click(); settle(); assert called()[-1] == "script.two"
        # Not in the day, not without the night part, and not with Smart AC off
        for patch in ["'sensor.plan': plan({ on: false })", "'sensor.plan': st('cool', { plan: { mode: 'cool' } })", "'sensor.plan': plan({}), 'input_boolean.smart': st('off')"]:
            page.evaluate(f"push({{{patch}}})"); off.click(); settle(); assert not sheet.is_visible(), patch
        # Holding off for the windows
        page.evaluate("push({'input_boolean.smart': st('on'), 'sensor.plan': plan({ windows_hold: true }), 'climate.ac': st('off', states['climate.ac'].attributes)})"); settle()
        shut = page.locator("button", has_text="Windows are shut"); assert shut.is_visible()
        page.screenshot(path=str(OUT / f"night-hold-{size[0]}.png"))
        shut.click(); settle(); assert called()[-1] == "script.shut"
        page.evaluate("push({'input_datetime.until': st('x', { timestamp: Date.now() / 1000 + 7 * 3600 }), 'sensor.plan': plan({ windows: 'Open' })})"); settle()
        box = page.locator(".air-smart").inner_text(); assert "Off until" in box and "Windows open. Only a bedroom at 26°" in box and not shut.is_visible(), box
        if size[0] > 700:
            page.evaluate("push({'climate.ac': st('cool', states['climate.ac'].attributes), 'sensor.plan': plan({})})"); page.locator("nav button", has_text="Home").click(); settle()
            page.locator(".ac-power").click(); settle(); assert sheet.is_visible(), "Home's power button asks too"
        assert not errors, errors
        page.close()
    browser.close()
print("night off: fine")
