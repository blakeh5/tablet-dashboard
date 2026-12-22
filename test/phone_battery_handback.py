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

    def battery(charge, discharge):
        kw = "{unit_of_measurement: 'kW'}"
        page.evaluate(f"push({{'sensor.in': st('{charge}', {kw}), 'sensor.out': st('{discharge}', {kw})}})")
        page.clock.run_for(100)
        rate = page.locator(".ph-rate")
        return page.locator(".ph-energy .ph-meter").get_attribute("data-flow"), rate.inner_text() if rate.is_visible() else None

    assert page.locator(".ph-batt").is_visible()
    assert battery("2.14", "0") == ("in", "Charging 2.1 kW")
    page.screenshot(path=str(OUT / "phone-battery-charging.png"))
    assert battery("0", "1.52") == ("out", "Discharging 1.5 kW")
    assert battery("0", "0.02") == ("", "Idle")
    assert battery("unavailable", "unavailable") == ("", None)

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
