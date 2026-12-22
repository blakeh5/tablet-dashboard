"""Checks the weather drawn on the house picture (rain by strength, daily forecasts, storms, fog, wind) and that the
weather station's rows line up."""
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
        page.clock.install(time="2026-03-10T13:00:00")
        page.route("http://ha.test/**", lambda r: r.fulfill(body=DOT, content_type="image/svg+xml"))
        page.set_content('<body style="margin:0"><div id="ha" style="transform:translateZ(0);height:300px">HA</div>')
        page.add_script_tag(path=str(ROOT / "dist/tablet-dashboard.js"))
        page.evaluate(SETUP)
        page.evaluate("""() => { config.pages.home.rain = 'sensor.gauge'; states['sensor.gauge'] = st('0', { unit_of_measurement: 'mm' });
          Object.assign(states, { 'sensor.a': st('21.9', { unit_of_measurement: '°C' }), 'sensor.dir': st('SSW'), 'sensor.gust': st('20', { unit_of_measurement: 'km/h' }),
            'weather.other': st('rainy', { temperature: 19.9, cloud_coverage: 87, wind_speed: 30, wind_bearing: 240, pressure: 1006.1, uv_index: 0 }) });
          config.pages.weather = { station: { sources: [{ name: 'Local weather', note: 'Gauge', temperature: 'sensor.a', rain: 'sensor.gauge' },
            { name: 'Airport', temperature: 'sensor.a', feels_like: 'sensor.a', wind_direction: 'sensor.dir', gust: 'sensor.gust' }, { name: 'Forecast', weather: 'weather.other' }] } };
          card.setConfig(config); push(); }""")
        settle = lambda ms=100: (page.clock.run_for(ms), page.wait_for_timeout(50), page.clock.run_for(20))
        settle(500); settle()

        if size[0] > 700:
            front = page.locator(".scene.compact .sky-front")
            def weather(state, gauge="0", attrs="", unit="mm", more=""):
                page.evaluate(f"push({{'weather.now': st('{state}', {{ temperature: 20, {attrs} }}), 'sensor.gauge': st('{gauge}', {{ unit_of_measurement: '{unit}' }}), {more}}})"); settle()
                return float(front.get_attribute("data-rain")), front.get_attribute("data-sky")
            light, moderate, heavy = (weather("rainy", g)[0] for g in ["0.1", "0.5", "2"])
            assert 0 < light < 0.3 < moderate < 0.6 < heavy <= 1, (light, moderate, heavy)
            assert weather("rainy", "1.2", unit="mm/h")[0] == light, "a rate and a 5-minute reading agree"
            # Only this hour's weather draws a storm, not a whole-day forecast
            assert weather("lightning-rainy", "0.1")[1] == "storm"
            assert weather("lightning-rainy", "0")[1] == ""
            assert weather("lightning-rainy", "0.1", "condition_source: 'daily'") == (light, "")
            assert weather("fog")[1] == "fog" and weather("sunny", attrs="visibility: 0.4")[1] == "fog" and weather("sunny", attrs="visibility: 12")[1] == ""
            assert weather("sunny", more="'sensor.gust': st('50')")[1] == "wind"
            page.evaluate("push({'sensor.gust': st('20')})")
            for name in ["Lights", "Energy", "Home"]:
                page.locator("nav button", has_text=name).click(); settle(3000)
            # The words beside the temperature agree with the picture
            words = page.locator(".top-weather .wx-now")
            daily = "condition_source: 'daily'"
            page.evaluate("push({'weather.other': st('cloudy', { cloud_coverage: 87 })})")
            for state, gauge, attrs, want in [("lightning-rainy", "0.1", daily, "rain"), ("lightning-rainy", "0", daily, "cloudy"), ("lightning-rainy", "2", daily, "heavy rain"),
                                              ("lightning-rainy", "0.1", "", "storms"), ("sunny", "0", "cloud_coverage: 5", "sunny"), ("fog", "0", "", "fog")]:
                weather(state, gauge, attrs); assert words.inner_text().strip().endswith(want) and (want != "rain" or "heavy" not in words.inner_text()), (state, gauge, want, words.inner_text())
            # This hour's forecast beats the whole-day one. The BOM gives local times with no time zone.
            page.evaluate("""() => { const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(card), 'hass').set;
              Object.defineProperty(card, 'hass', { configurable: true, set(v) { const old = v.callService; v.callService = (...a) => (a[2]?.type === 'hourly'
                ? Promise.resolve({ response: { 'weather.now': { forecast: [['12:30', 'rainy'], ['13:00', 'lightning-rainy'], ['15:00', 'sunny']].map(([t, condition]) => ({ datetime: `2026-03-10T${t}:00`, condition })) } } }) : old(...a)); set.call(card, v); } }); push(); }""")
            page.clock.fast_forward(31 * 60000); page.evaluate("push()"); settle()
            assert weather("rainy", "0.1", daily)[1] == "storm" and "storms" in words.inner_text(), words.inner_text()
            page.evaluate("push({'weather.now': st('rainy', { temperature: 20 }), 'weather.other': st('rainy', { temperature: 19.9, cloud_coverage: 87, wind_speed: 30, wind_bearing: 240, pressure: 1006.1, uv_index: 0 })})")
        # Every row of the station's table has one top edge and one height, so its line is straight
        page.evaluate("card.app ? card.app.openStation() : null")
        if not page.locator(".stn-table").is_visible():
            if size[0] > 700: page.locator("nav button", has_text="Weather").click(); settle(); page.get_by_role("button", name=re.compile("Station")).first.click()
            else:
                page.locator("nav button", has_text="More").click(); settle(); page.locator("button", has_text="Weather").first.click(); settle(); page.locator("button", has_text="Weather station").first.click()
        settle()
        rows = page.locator(".stn-table").evaluate("""(t) => { const c = [...t.children].slice(4).map((e) => { const r = e.getBoundingClientRect(); return [r.top, r.bottom, getComputedStyle(e).borderTopWidth, getComputedStyle(e).borderBottomWidth, getComputedStyle(e).borderTopColor]; });
          return Array.from({ length: c.length / 4 }, (_, i) => c.slice(i * 4, i * 4 + 4).map(String)); }""")
        assert len(rows) > 5 and all(len(set(row)) == 1 for row in rows), rows
        page.screenshot(path=str(OUT / f"station-{size[0]}.png"))
        assert not errors, errors
        page.close()
    browser.close()
print("weather scenes and station: fine")
