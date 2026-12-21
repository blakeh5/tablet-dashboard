"""Checks today's grid totals in the phone's Grid box and under the tablet's Grid label."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).parent.parent
OUT = ROOT / "test/out"
OUT.mkdir(exist_ok=True)
SETUP = re.search(r'SETUP = """(.*?)"""', (ROOT / "test/run.py").read_text(), re.S).group(1)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for name, size in [("phone", {"width": 390, "height": 844}), ("tablet", {"width": 1280, "height": 800})]:
        page = browser.new_page(viewport=size)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.clock.install(time="2026-03-10T13:00:00")
        page.route("http://ha.test/**", lambda r: r.abort())
        page.set_content('<body style="margin:0"><div id="ha" style="transform:translateZ(0);height:100vh">HA</div>')
        page.add_script_tag(path=str(ROOT / "dist/tablet-dashboard.js"))
        page.evaluate(SETUP)
        page.evaluate("""() => { config.pages.energy.today = { bought: 'sensor.bought', sold: 'sensor.sold' };
          states['sensor.bought'] = st('0'); states['sensor.sold'] = st('0'); card.setConfig(config); push(); }""")
        page.clock.run_for(200); page.wait_for_timeout(200)
        page.locator("nav button", has_text="Energy").click(); page.clock.run_for(200)
        box = page.locator(".ph-tile", has_text="Grid") if name == "phone" else page.locator("section.energy .energy-label", has_text="Grid")
        for bought, sold, want in [("0", "0", ""), ("0.3", "0.0", ""), ("12.2", "0", "IN 12kWh"), ("0", "3.6", "OUT 4kWh"),
                                   ("12.2", "3.6", "IN 12kWh · OUT 4kWh"), ("unavailable", "3.6", "OUT 4kWh")]:
            page.evaluate(f"push({{'sensor.bought': st('{bought}'), 'sensor.sold': st('{sold}')}})"); page.clock.run_for(100)
            found = re.findall(r"(?:IN|OUT) \d+kWh(?: · OUT \d+kWh)?", box.inner_text())
            assert "".join(found) == want, (name, bought, sold, box.inner_text())
        if name == "phone":
            for buy, sell, want in [("0", "0", ""), ("1.2", "0", "Buying from the grid"), ("0", "3.2", "Selling to the grid")]:
                page.evaluate(f"push({{'sensor.buy': st('{buy}', {{unit_of_measurement: 'kW'}}), 'sensor.sell': st('{sell}', {{unit_of_measurement: 'kW'}}), 'sensor.bought': st('0'), 'sensor.sold': st('0')}})"); page.clock.run_for(100)
                lines = [t for t in box.inner_text().split("\n") if t.strip()]
                assert lines[2:] == ([want] if want else []), lines
        page.evaluate("push({'sensor.bought': st('16.5'), 'sensor.sold': st('4')})"); page.clock.run_for(100); page.wait_for_timeout(100)
        page.screenshot(path=str(OUT / f"grid-today-{name}.png"))
        assert not errors, errors
        page.close()
    browser.close()
print("grid today: fine")
