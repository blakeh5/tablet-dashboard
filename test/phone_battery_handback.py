"""Checks the phone's battery row on Home, and that Air con on the phone offers Hand back."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).parent.parent
OUT = ROOT / "test/out"
OUT.mkdir(exist_ok=True)
SETUP = re.search(r'SETUP = """(.*?)"""', (ROOT / "test/run.py").read_text(), re.S).group(1)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    page = browser.new_page(viewport={"width": 390, "height": 844})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.clock.install(time="2026-03-10T13:00:00")
    page.route("http://ha.test/**", lambda r: r.abort())
    page.set_content('<body style="margin:0"><div id="ha" style="transform:translateZ(0);height:100vh">HA</div>')
    page.add_script_tag(path=str(ROOT / "dist/tablet-dashboard.js"))
    page.evaluate(SETUP)
    page.evaluate("""() => {
      config.pages.home.aircon.smart.control = 'sensor.control';
      config.pages.home.aircon.smart.resume_manual = { action: 'script.hand_back' };
      states['sensor.control'] = st('in_control', { damper_holds: [{ zone: 'Lounge', until: '3:00 PM' }] });
      card.setConfig(config); push(); }""")
    page.clock.run_for(200); page.wait_for_timeout(200)

    # (buy, sell, charge, discharge) -> (label, figure, colour), and which way the bar shines.
    def flows(buy, sell, charge, discharge):
        kw = "{unit_of_measurement: 'kW'}"
        page.evaluate(f"push({{'sensor.buy': st('{buy}', {kw}), 'sensor.sell': st('{sell}', {kw}), 'sensor.in': st('{charge}', {kw}), 'sensor.out': st('{discharge}', {kw})}})")
        page.clock.run_for(100)
        fig = page.locator(".ph-energy .ph-fig").nth(2)
        return (fig.locator("b").inner_text(), fig.locator("strong").inner_text(), fig.locator("strong").get_attribute("data-tone") or "",
                page.locator(".ph-energy .ph-meter").get_attribute("data-flow") or "")

    assert page.locator(".ph-batt").is_visible()
    assert flows("0", "3.2", "2.14", "0") == ("Battery", "+2.1 kW", "charge", "in")
    page.screenshot(path=str(OUT / "phone-battery-charging.png"))
    assert flows("0", "0", "0", "1.52") == ("Battery", "\u22121.5 kW", "draw", "out")
    assert flows("0", "0.8", "0", "1.5") == ("Battery", "\u22121.5 kW", "draw", "out")
    assert flows("0", "3.2", "0", "0.02") == ("Grid", "+3.2 kW", "", "")
    assert flows("2.4", "0", "0", "1") == ("Grid", "\u22122.4 kW", "draw", "out")
    assert flows("2.4", "0", "1", "0") == ("Grid", "\u22122.4 kW", "draw", "in")
    assert flows("0", "0", "0", "0") == ("Battery", "0 kW", "", "")
    assert flows("unavailable", "unavailable", "unavailable", "unavailable") == ("Grid", "\u2013", "", "")
    assert page.locator(".ph-rate").count() == 0

    page.locator("nav button", has_text="Air con").click(); page.clock.run_for(200)
    button = page.locator(".air-smart-holds button", has_text="Hand back")
    assert button.is_visible()
    button.click(); page.clock.run_for(100)
    sheet = page.locator(".hb-sheet")
    assert sheet.is_visible() and "Lounge damper" in sheet.inner_text()
    page.screenshot(path=str(OUT / "phone-handback.png"))
    page.evaluate("calls = []")
    sheet.locator(".hb-part-head button").click(); page.clock.run_for(200)
    assert page.evaluate("calls.map((c) => c[0] + '.' + c[1])") == ["script.hand_back"]
    assert not sheet.is_visible()
    assert not errors, errors
    browser.close()
print("phone battery and hand back: fine")
