"""Checks that the Air con page and Smart AC thinking say who changed the air con, once for each change."""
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
        page.clock.install(time="2026-03-10T21:46:00")
        page.route("http://ha.test/**", lambda r: r.fulfill(body=DOT, content_type="image/svg+xml"))
        page.set_content('<body style="margin:0"><div id="ha" style="transform:translateZ(0);height:300px">HA</div>')
        page.add_script_tag(path=str(ROOT / "dist/tablet-dashboard.js"))
        page.evaluate(SETUP)
        page.evaluate("""() => { const e = (t, text) => ({ at: `2026-03-10T${t}`, text });
          window.did = [e('21:41:31', 'Turned the AC off.'), e('21:40:08', 'Turned the AC on: cool 23.0°, fan low.')];
          window.you = [e('21:41:23', 'Changed by Sam: AC off (was cool 23.0°, fan low).'), e('21:41:23', "Paused until 11:41 PM. You're in control until then."),
            e('21:00:02', 'Office damper set to 20% by hand. Smart AC leaves that damper alone until 11:00 PM; everything else carries on.'), e('21:00:01', 'Changed by the tablet: Office damper 20% (was 60%).'),
            e('21:00:05', 'Living damper set to 40% by hand. Smart AC leaves that damper alone until 11:00 PM; everything else carries on.')];
          states['sensor.log'] = st('x', { did, you, thinking: [] });
          states['sensor.plan'] = st('cool', { plan: { mode: 'cool', setpoint: 23, force: true, reason: 'bedroom above overnight limit' } });
          states['input_datetime.until'] = st('x', { timestamp: Date.now() / 1000 + 7200 });
          Object.assign(config.pages.home.aircon.smart, { log: 'sensor.log', plan: 'sensor.plan' }); card.setConfig(config); push(); }""")
        settle = lambda ms=100: (page.clock.run_for(ms), page.wait_for_timeout(60), page.clock.run_for(20))
        settle(500)
        page.locator("nav button", has_text="Air con").first.click(); settle()
        by = page.locator(".air-by")
        assert by.inner_text() == "Turned off by Sam, 9:41 pm", by.inner_text()
        assert "Even while paused" in page.locator(".air-smart").inner_text()
        page.screenshot(path=str(OUT / f"who-{size[0]}.png"))
        page.evaluate("push({'sensor.log': st('y', { you, thinking: [], did: [{ at: '2026-03-10T21:45:08', text: 'Turned the AC on: cool 23.0°, fan low.' }, ...did] })})"); settle()
        assert by.inner_text() == "Turned on by Smart AC, 9:45 pm", by.inner_text()
        page.locator(".air-why").click(); settle(1500)
        text = page.locator(".think-sheet").first.inner_text()
        assert "Sam" in text and "AC off (was cool" in text and "Turned the AC off" not in text, text
        assert "Tablet" in text and "Office damper 20%" in text and "Office damper set to" not in text and "Living damper set to" in text, text
        assert "still runs the AC now" in text and "Paused until 11:41 pm" in text, text
        page.screenshot(path=str(OUT / f"who-list-{size[0]}.png"))
        assert not errors, errors
        page.close()
    browser.close()
print("who changed the air con: fine")
