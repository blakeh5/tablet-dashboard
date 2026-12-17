"""Checks the built card in Chrome against a pretend Home Assistant. Screenshots go to test/out.
Set PICTURES to a folder holding day.webp, night.webp and night-wet.webp to see them in the screenshots."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).parent.parent
OUT = ROOT / "test/out"
OUT.mkdir(exist_ok=True)

SETUP = """() => {
  window.calls = []; window.buzz = 0; window.failNext = false;
  window.opened = []; document.addEventListener('hass-more-info', (e) => opened.push([e.detail.entityId, e.detail.view]));
  navigator.vibrate = () => { window.buzz++; return true; };
  const st = (state, attributes = {}) => ({ state, attributes });
  const d = new Date(Date.now() + 2 * 864e5), p = (n) => String(n).padStart(2, '0');
  window.states = {
    'sun.sun': st('above_horizon'), 'calendar.a': st('off', { start_time: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} 15:30:00` }),
    'sensor.t': st('22.84'), 'alarm_control_panel.a': st('disarmed'), 'sensor.pv': st('4210', { unit_of_measurement: 'W' }), 'sensor.soc': st('54.2'),
    'light.a': st('on'), 'light.b': st('off'), 'light.dead': st('unavailable'), 'input_boolean.ir': st('off'), 'media_player.a': st('idle', { volume_level: 0.25 }), 'media_player.b': st('paused', { volume_level: 0.2, media_title: 'Old song' }),
    'weather.now': st('sunny', { temperature: 19.2 }), 'sensor.load': st('0.455', { unit_of_measurement: 'kW' }), 'sensor.buy': st('0', { unit_of_measurement: 'kW' }), 'sensor.sell': st('3.2', { unit_of_measurement: 'kW' }),
    'sensor.in': st('0.6', { unit_of_measurement: 'kW' }), 'sensor.out': st('0', { unit_of_measurement: 'kW' }),
    'climate.ac': st('cool', { temperature: 22, min_temp: 16, max_temp: 32, target_temp_step: 1 }), 'input_boolean.smart': st('on'), 'input_datetime.until': st('x', { timestamp: 1 }),
    'timer.off': st('idle'), 'cover.g': st('open', { current_position: 50, entity_id: ['cover.z1', 'cover.z2'] }), 'climate.z1': st('fan_only'), 'climate.z2': st('off'), 'cover.z1': st('open', { current_position: 60 }), 'cover.z2': st('open', { current_position: 40 }),
    'camera.a': st('idle', { entity_picture: '/api/camera_proxy/camera.a?token=1' }),
    'sensor.advice': st('use_freely', { title: 'Use freely', reason: 'Battery full. 49 kWh spare solar today.', spare_kwh: 49.3, margin_kwh: 13.1, with_ac_margin_kwh: 4.9, lowest_pct: 75, with_ac_lowest_pct: 35,
      lowest_at: new Date(new Date().setHours(32, 0, 0, 0)).toISOString(), takeover_at: new Date(new Date().setHours(32, 0, 0, 0)).toISOString(), full_at: null, grid_kwh: 0, with_ac_grid_kwh: 0, grid_from: null,
      buy_price: 0.45, sell_price: 0.01, tariff: 'flat', reserve_kwh: 2, updated: new Date().toISOString() }),
    'input_boolean.bin': st('on'), 'input_boolean.mow': st('off'),
    'light.p1': st('on', { rgb_color: [255, 0, 0] }), 'light.p2': st('on', { rgb_color: [0, 255, 0] }), 'light.strip': st('on', { rgb_color: [255, 0, 0] }),
  };
  states['media_player.b'].last_changed = new Date().toISOString(); // as after reconnecting
  window.failCalendar = false; window.polls = 0;
  const iso = (days, hour) => { const t = new Date(); t.setDate(t.getDate() + days); t.setHours(hour, 30, 0, 0); return t; };
  const day = (days) => { const t = iso(days, 12); return `${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())}`; };
  const answer = (domain, id) => domain === 'weather' ? { forecast: [0, 1, 2, 3].map((n) => ({ datetime: `${day(n)}T00:00:00`, temperature: n === 2 ? 40 : 24 })) } : { events: [
    { start: iso(9, 12).toISOString(), end: iso(9, 14).toISOString(), summary: 'Alex, Sam: Concert' }, { start: day(0), end: day(1), summary: 'Reminder: bins' },
    { start: iso(1, 12).toISOString(), end: iso(1, 14).toISOString(), summary: 'Alex: Alex dentist 2pm in town' }, { start: iso(2, 15).toISOString(), end: iso(2, 17).toISOString(), summary: 'Sam/Jo: A long event name that needs more than two lines, so that it has to be cut short' },
    { start: day(-1), end: day(0), summary: 'Alex: Finished' }, { start: day(4), end: day(5), summary: 'All: Holiday' }] };
  window.push = (patch = {}, connected = true) => {
    Object.assign(window.states, patch);
    card.hass = { connected, states: { ...window.states }, hassUrl: (u) => new URL(u, 'http://ha.test').href, callWS: async (m) => ({ url: '/media/' + m.media_content_id.split('/').pop() }), callService: async (...a) => { if (a[5]) { window.polls++; if (a[0] === 'calendar' && failCalendar) throw new Error('x'); return { response: { [a[3].entity_id]: answer(a[0]) } }; } if (window.failNext) { window.failNext = false; throw new Error('x'); } calls.push(a); } };
  };
  window.st = st;
  const step = (action) => ({ action });
  window.config = { type: 'custom:tablet-dashboard', idle_minutes: 5, advice: { entity: 'sensor.advice', battery_kwh: 20, states: { use_freely: { label: 'Use freely', colour: 'green' },
    on_track: { label: 'On track', colour: 'neutral' }, go_easy: { label: 'Go easy', colour: 'amber' }, on_grid: { label: 'On grid', colour: 'red' } } }, people: { Alex: '#a9ceff', Sam: '#ffb3e3', Jo: '#a5e6c4' }, pages: {
    home: { status: { type: 'clock' }, weather: 'weather.now', forecast: 'weather.now', calendar: 'calendar.a', camera: 'camera.a', alarm: true,
      pictures: { day: 'media-source://media_source/local/day.webp', night: 'media-source://media_source/local/night.webp', wet: 'media-source://media_source/local/night-wet.webp' },
      energy: { solar: 'sensor.pv', load: 'sensor.load', buy: 'sensor.buy', sell: 'sensor.sell', charge: 'sensor.in', discharge: 'sensor.out', battery: 'sensor.soc' },
      front_lights: { left_up: 'light.p1', left_down: 'light.p2', right_up: 'light.p2', right_down: 'light.p1', strip: 'light.strip', plants: 'light.a' },
      rooms: { up: [{ name: 'Bed 1', temperature: 'sensor.t', zone: 'climate.z1', damper: 'cover.z1' }, { name: 'Bed 2', zone: 'climate.z2', damper: 'cover.z2' }], down: [{ name: 'Lounge', temperature: 'sensor.t', zone: 'climate.z1', damper: 'cover.z1' }] },
      aircon: { entity: 'climate.ac', temperature: 'sensor.t', smart: { enabled: 'input_boolean.smart', paused_until: 'input_datetime.until', pause: step('script.pause'), resume: step('script.resume') } },
      lights: [{ name: 'Lamp one', entity: 'light.a' }, { name: 'Lamp two', entity: 'light.b' }, { name: 'Theatre LED', entity: 'light.dead' }, { name: 'Bar cupboard', entity: 'light.b' }, { name: 'Wine rack', entity: 'light.b' }, { name: 'Plants', entity: 'light.a' }],
      music: { players: [{ name: 'Lounge', entity: 'media_player.a' }, { name: 'Upstairs', entity: 'media_player.b' }], start: { name: 'Mix playlist', player: 'media_player.a', tap: step('script.mix') } },
      notices: [{ name: 'Green bin', entity: 'input_boolean.bin', colour: '#7fd28f' }, { name: 'Mow the lawn', entity: 'input_boolean.mow' }],
      door: { name: 'Garage door', confirm: true, tap: step('cover.example') } }, calendar: { status: { type: 'next_event', entity: 'calendar.a' } },
    aircon: { status: { type: 'value', entity: 'sensor.t', unit: '°' }, timer: 'timer.off', groups: [{ name: 'Upstairs', entity: 'cover.g' }] }, cameras: { status: { type: 'alarm', entity: 'alarm_control_panel.a' }, cameras: [{ name: 'Door', entity: 'camera.a' }], alarm: 'alarm_control_panel.a' },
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
    page.clock.install(time="2026-03-10T13:00:00")
    folder = Path(os.environ.get("PICTURES", ROOT / "none"))
    DOT = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9"><rect width="16" height="9" fill="#789"/></svg>'
    camera_up = [True]
    def picture(route):
        file = folder / route.request.url.split("?")[0].split("/")[-1]
        if "camera_proxy" in route.request.url and not camera_up[0]: return route.abort()
        if file.is_file(): return route.fulfill(path=str(file), content_type="image/webp")
        route.fulfill(body=DOT, content_type="image/svg+xml")
    page.route("http://ha.test/**", picture)
    page.set_content('<body style="margin:0"><div id="ha" style="transform:translateZ(0);height:300px">HA</div>')
    page.add_script_tag(path=str(ROOT / "dist/tablet-dashboard.js"))
    page.evaluate(SETUP)
    page.clock.run_for(100); page.wait_for_timeout(500); page.clock.run_for(100)

    nav = lambda name: page.locator("nav button", has_text=name)
    tile = lambda name: page.locator(".tile", has_text=name)
    theme = page.locator(".theme")
    look = lambda: page.locator(".stage").get_attribute("data-theme")
    title = lambda: page.locator("main > section").get_attribute("aria-label")
    def calls():
        out = page.evaluate("calls.map((c) => c[0] + '.' + c[1])"); page.evaluate("calls = []"); return out
    def has(locator, text): assert text in locator.inner_text(), (text, locator.inner_text())
    def push(js="", connected="true"): page.evaluate(f"push({{{js}}}, {connected})"); page.clock.run_for(50)

    # Side buttons, their status lines and every page
    assert "pm" not in nav("Calendar").inner_text(); has(nav("Air con"), "22.8°"); has(nav("Cameras"), "Disarmed")
    has(nav("Energy"), "4.2 kW"); has(nav("Lights"), "1 on"); has(nav("Music"), "Off"); has(nav("Weather"), "19°")
    page.screenshot(path=OUT / "home-light.png")
    for name in ["Weather", "Calendar", "Air con", "Cameras", "Energy", "Lights", "Music", "Home"]:
        nav(name).click()
        assert page.locator("main > section").get_attribute("aria-label") == name and nav(name).get_attribute("aria-current") == "page"
    assert page.evaluate("buzz") == 8
    for n in page.locator(".nav-status").all():
        assert n.evaluate("e => e.offsetWidth <= 88"), n.inner_text()

    # Home: scene and energy
    home = page.locator(".home"); card = lambda name: home.locator(f'section[aria-label="{name}"]')
    button = lambda name: home.get_by_role("button", name=name, exact=True)
    has(card("House"), "Solar 4.2 kW"); has(card("House"), "House 0.5 kW"); has(card("House"), "Battery 54%"); has(card("House"), "Grid 3.2 kW out")
    has(card("House"), "19° sunny"); has(card("House"), "Today"); has(card("House"), "Tomorrow"); has(card("House"), "24°")
    grid = page.locator(".flow").nth(3); assert grid.evaluate("e => e.style.animationDirection") == "normal"
    push("'sensor.sell': st('0', {unit_of_measurement: 'kW'}), 'sensor.buy': st('900', {unit_of_measurement: 'W'}), 'sensor.in': st('unavailable')")
    has(card("House"), "Grid 0.9 kW in"); assert grid.evaluate("e => e.style.animationDirection") == "reverse"
    assert page.locator(".flow").nth(2).get_attribute("data-on") == "false"
    push("'sensor.in': st('0.6', {unit_of_measurement: 'kW'})")
    # Dot speed follows the power: 0.9 kW on the grid and 0.6 kW on the battery, 28 units apart at 40 units a second per kW
    secs = lambda i: float(page.locator(".flow").nth(i).evaluate("e => e.style.animationDuration")[:-1])
    assert abs(secs(3) - 28 / 36) < 0.01 and abs(secs(2) - 28 / 24) < 0.01, (secs(2), secs(3))
    push("'sensor.buy': st('0.95', {unit_of_measurement: 'kW'})"); assert abs(secs(3) - 28 / 36) < 0.01  # small change: no jolt
    push("'sensor.buy': st('6', {unit_of_measurement: 'kW'})"); assert abs(secs(3) - 28 / 240) < 0.01
    push("'sensor.buy': st('0.9', {unit_of_measurement: 'kW'})")
    # Grid line ends at the street; battery stands on the ground, filled and coloured by its charge
    assert grid.get_attribute("d") == "M1140 620V941"
    # Five white sections, 20% each, washed from the bottom up: 54% fills two and 70% of the third
    tints = lambda: home.locator(".scene-battery rect").evaluate_all("els => els.slice(6, 11).map(e => [+e.getAttribute('height'), e.getAttribute('fill')])")
    hs = [round(t[0], 1) for t in tints()]; assert hs[0] == 19 and hs[1] == 19 and abs(hs[2] - 19 * 0.71) < 0.2 and hs[3] == 0 and hs[4] == 0, hs
    assert tints()[0][1] == "#62d6a5"
    push("'sensor.soc': st('35')"); assert tints()[0][1] == "#ffc65c"
    push("'sensor.soc': st('12')"); assert tints()[0][1] == "#ff7a6b" and tints()[1][0] == 0
    push("'sensor.soc': st('unavailable')"); assert all(t[0] == 0 for t in tints()); has(card("House"), "Battery No reading")
    push("'sensor.soc': st('54.2')")
    # Inside: each room's temperature, outlined by how far it is from its target. No floor plan set, so a plain list
    has(card("Inside"), "Lounge"); has(card("Inside"), "22.8°"); assert home.locator(".plan-box.plain").count() == 2
    assert home.locator(".plan-room").first.get_attribute("data-look") == "comfy"  # 22.8° is inside the 20 to 24 band

    # Home: air con. Pauses the automatic control first, and sends quick taps as one change
    has(card("Air con"), "In control"); has(card("Air con"), "Cool"); assert card("Air con").locator(".ac-smart").get_attribute("data-smart") == "on"
    button("Cooler").click(); button("Cooler").click(); has(card("Air con"), "20°"); assert calls() == []
    page.clock.run_for(1000); assert page.evaluate("calls.at(-1)[2].temperature") == 20; assert calls() == ["script.pause", "climate.set_temperature"]
    page.clock.run_for(8100); has(card("Air con"), "22°")
    button("Turn off AC").click(); page.clock.run_for(50); assert calls() == ["script.pause", "climate.turn_off"]
    push("'climate.ac': st('off', {temperature: 22}), 'input_datetime.until': st('x', {timestamp: Date.now() / 1000 + 3600})")
    has(card("Air con"), "Paused until 2:0"); assert card("Air con").locator(".ac-smart").get_attribute("data-smart") == "paused"; button("Warmer").click(force=True); page.clock.run_for(1000); assert calls() == []
    button("Resume").click(); page.clock.run_for(50); assert calls() == ["script.resume"]
    button("Turn on AC").click(); page.clock.run_for(50); assert calls() == ["script.pause", "climate.turn_on"]
    push("'climate.ac': st('unavailable')"); has(card("Air con"), "Unavailable"); button("Turn off AC").click(force=True); assert calls() == []
    push("'climate.ac': st('cool', {temperature: 22}), 'input_datetime.until': st('x', {timestamp: 1})")

    # Air con page: mode, fan, timer and dampers; dampers never pause Smart AC
    push("'climate.ac': st('cool', {temperature: 22, hvac_modes: ['off', 'cool', 'heat', 'fan_only'], fan_modes: ['low', 'high', 'auto'], fan_mode: 'auto'})")
    nav("Air con").click(); air = page.locator(".page.air"); abtn = lambda name: air.get_by_role("button", name=name, exact=True)
    has(air, "In control"); has(air, "Upstairs"); has(air, "2 rooms")
    abtn("Heat").click(); page.clock.run_for(50); assert calls() == ["script.pause", "climate.set_hvac_mode"]
    abtn("Fan low").click(); page.clock.run_for(50); assert calls() == ["script.pause", "climate.set_fan_mode"]
    abtn("1 hour").click(); page.clock.run_for(50); assert calls() == ["timer.start"]
    air.locator(".air-bar").first.focus(); page.keyboard.press("ArrowLeft"); page.clock.run_for(1000); assert calls() == ["cover.set_cover_position"]
    page.screenshot(path=OUT / "aircon.png"); nav("Home").click(); push("'climate.ac': st('cool', {temperature: 22})")

    # Home: lights and the two-tap door
    button("Lamp two").click(); assert calls() == ["homeassistant.toggle"]; has(card("Lights"), "Unavailable")
    button("Garage door").click(); has(card("Front door"), "Tap again"); assert calls() == []; page.clock.run_for(4100)
    has(card("Front door"), "Disarmed")

    # Home: music. The card is only there while something is playing
    assert card("Music").is_hidden()  # an old paused song doesn't count
    song = "'media_player.b': st('playing', {volume_level: 0.2, media_title: 'A song with a long name that goes on', media_artist: 'A band with a long name too'})"
    push(song); assert card("Music").is_visible()
    has(card("Music"), "Upstairs"); assert button("Louder").count() == 0  # the small card has only Pause and Next
    button("Next").click(); card("Music").get_by_role("button", name="Pause").click(); page.clock.run_for(50); assert calls() == ["media_player.media_next_track", "media_player.media_pause"]
    stopped = "'media_player.b': st('paused', {volume_level: 0.2, media_title: 'A song'})"
    push(stopped); has(card("Music"), "paused")
    button("Play").click(); page.clock.run_for(50); assert calls() == ["media_player.media_play"]
    push(song); card("Music").get_by_role("button", name="Pause").click(); push(stopped); calls()
    page.clock.run_for(50_000); assert card("Music").is_visible()
    page.clock.run_for(11_000); assert card("Music").is_hidden()
    push(song); push("'media_player.b': st('idle')"); assert card("Music").is_visible()  # between songs
    page.clock.run_for(11_000); assert card("Music").is_hidden()
    push(song)

    # History: tap a figure, hold a button. The window is asked for from the card, so Home Assistant hears it
    def opened():
        page.clock.run_for(10); out = page.evaluate("opened"); page.evaluate("opened = []"); return out
    def press(locator, ms=700):
        locator.hover(); page.mouse.down(); page.clock.run_for(ms); assert page.evaluate("opened") == []; page.mouse.up(); return opened()
    past = lambda entity: [[entity, "info" if entity.startswith("sensor.") else "history"]]
    push("'sensor.buy': st('0', {unit_of_measurement: 'kW'}), 'sensor.sell': st('3.2', {unit_of_measurement: 'kW'})")
    opened(); calls()
    label = lambda name: home.locator(".energy-label", has_text=name)
    for name, entity in [("Solar", "sensor.pv"), ("House", "sensor.load"), ("Battery", "sensor.soc"), ("Grid", "sensor.sell")]:
        label(name).click(); assert opened() == past(entity), name
    push("'sensor.sell': st('0', {unit_of_measurement: 'kW'}), 'sensor.buy': st('1', {unit_of_measurement: 'kW'})")
    label("Grid").click(); assert opened() == past("sensor.buy") and title() == "Home"
    home.locator(".weather-block").click(); assert opened() == [] and title() == "Weather"
    weather = page.locator(".weather"); has(weather.locator(".wx-nowtop"), "19°"); assert weather.locator(".wx-col").count() == 4
    weather.locator(".wx-col").nth(2).click(); has(weather.locator(".wx-hours h2"), "by the hour"); assert weather.locator(".wx-col[aria-pressed=true]").count() == 1
    page.screenshot(path=OUT / "weather-light.png"); nav("Home").click()
    button("Temperature history").click(); assert opened() == past("sensor.t")
    button("Air con history").click(); assert opened() == past("climate.ac") and calls() == [] and title() == "Home"
    # A hold opens history and does not switch; a tap switches and opens nothing
    assert press(button("Lamp two")) == past("light.b") and calls() == []
    button("Lamp two").click(); assert calls() == ["homeassistant.toggle"] and opened() == []
    assert press(button("Lamp two"), 200) == past("light.b")[:0] and calls() == ["homeassistant.toggle"]
    assert press(home.locator(".fav", has_text="Theatre LED")) == past("light.dead")
    assert press(button("Turn off AC")) == past("climate.ac") and calls() == []
    assert press(home.locator(".alarm")) == past("alarm_control_panel.a") and title() == "Home"
    assert press(nav("Energy")) == past("sensor.pv") and title() == "Home"
    assert press(nav("Air con")) == past("sensor.t") and title() == "Home"
    nav("Music").hover(); page.mouse.down(); page.clock.run_for(700); page.mouse.up(); assert opened() == [] and title() == "Music"; nav("Home").click()
    # Sliding off is not a hold
    button("Lamp two").hover(); page.mouse.down(); page.mouse.move(5, 5); page.clock.run_for(700); page.mouse.up(); assert opened() == [] and calls() == []
    assert press(home.locator(".plan-room").nth(0)) == past("sensor.t") and title() == "Home"
    push(connected="false"); button("Temperature history").click(); assert opened() == []; push()
    push("'sensor.buy': st('0', {unit_of_measurement: 'kW'}), 'sensor.sell': st('3.2', {unit_of_measurement: 'kW'})"); push(song); calls()

    # Home: calendar
    # Rows that don't fit are left off, never cut in half
    rows = [r.inner_text().replace("\n", " ") for r in page.locator(".event:visible").all()]
    assert len(rows) >= 3 and rows[0] == "Today All day Reminder: bins" and "Dentist 2pm in town" in rows[1], rows
    assert page.locator(".event").count() == 5

    # Home: notices. One tap asks, a second clears, and Undo puts it back
    chip = lambda: home.locator(".notice-chip", has_text="bin")
    assert home.locator(".notice-chip").count() == 1; calls()
    chip().click(); has(chip(), "Clear green bin?"); assert calls() == []
    chip().click(); page.clock.run_for(50); assert calls() == ["homeassistant.turn_off"]; has(chip(), "Undo")
    push("'input_boolean.bin': st('off')"); has(chip(), "Undo"); chip().click(); page.clock.run_for(50); assert calls() == ["homeassistant.turn_on"]
    push("'input_boolean.bin': st('on')"); page.clock.run_for(11_000); has(chip(), "Green bin")
    chip().click(); page.clock.run_for(4100); has(chip(), "Green bin"); assert calls() == []  # the question goes away by itself
    page.evaluate("failCalendar = true"); push("'calendar.a': {...states['calendar.a'], last_updated: 'x'}"); page.clock.run_for(100)
    has(card("Calendar"), "Not updating"); page.evaluate("failCalendar = false"); page.clock.run_for(15100); assert "Not updating" not in card("Calendar").inner_text()

    # Home: camera says when its picture is old
    assert page.locator(".camera-note").is_hidden(); camera_up[0] = False
    for _ in range(8): page.clock.run_for(10_000); page.wait_for_timeout(60)
    page.clock.run_for(60_000); has(card("Front door"), "Picture from"); camera_up[0] = True
    for _ in range(3): page.clock.run_for(10_000); page.wait_for_timeout(60)
    assert page.locator(".camera-note").is_hidden()

    # Home: nothing spills out, and nothing is fetched while another page is open
    over = page.evaluate("[...document.querySelector('tablet-dashboard-screen').shadowRoot.querySelectorAll('.home .card, .home .fav, .home .event, .home .column, .home .who')].filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1).map(e => e.className + ': ' + e.innerText)")
    assert not over, over
    nav("Music").click(); before = page.evaluate("polls"); page.clock.run_for(290_000); nav("Music").click(); assert page.evaluate("polls") == before
    nav("Home").click()

    # Calendar page: a row per person, shared events, no-name events, holidays, month and one day
    page.evaluate("""() => {
      states['person.a'] = st('home'); states['person.s'] = st('Gran House');
      const day = (n) => { const t = new Date(); t.setDate(t.getDate() + n); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
      const at = (n, hour, min = 0) => `${day(n)}T${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}:00`;
      const ev = (start, end, summary, extra = {}) => ({ start, end, summary, ...extra });
      window.cal = [
        ev(at(0, 17, 30), at(0, 19, 30), 'Jo/Sam: Team placements at the studio', { location: 'The studio on Long Road' }), ev(at(0, 19), at(0, 20), 'Alex: Blood donation'),
        ev(at(1, 9), at(1, 10), 'Alex: One'), ev(at(1, 11), at(1, 12), 'Alex: Two'), ev(at(1, 13), at(1, 14), 'Alex: Three with a much longer name than fits'), ev(at(1, 15), at(1, 16), 'Sam: Four'),
        ev(at(2, 15, 30), at(2, 19, 45), 'Alex/Jo: Not next to each other'), ev(day(3), day(4), 'Bins out'), ev(day(4), day(6), 'All: Weekend away'),
        ev(at(5, 12, 30), at(5, 17), 'Jo: Baseball at a ground with a very long name indeed'), ev(at(5, 18), at(5, 19), 'Jo: Dinner'), ev(at(5, 20), at(5, 21), 'Jo: Drinks'), ev(day(9), day(10), 'Sam: Reveal'), ev(at(20, 14), at(20, 16), 'Alex: Far off')];
      window.hols = [ev(day(3), day(4), 'Show Day (regional holiday)', { description: 'Public holiday in Elsewhere' }), ev(day(6), day(7), 'Our Day (regional holiday)', { description: 'Public holiday in Here, Elsewhere' })];
      card.setConfig({ ...config, pages: { ...config.pages, calendar: { status: { type: 'next_event', entity: 'calendar.a' }, where: { Alex: 'person.a', Sam: 'person.s' }, holidays: { entity: 'calendar.h', region: 'Here' } } } });
      push();
      const old = card.hass;
      card.hass = { ...old, callService: async (...a) => a[0] === 'calendar' && a[5] ? (window.asked = a[2], failCalendar ? Promise.reject(new Error('x')) : { response: { [a[3].entity_id]: { events: a[3].entity_id === 'calendar.h' ? hols : cal } } }) : old.callService(...a) };
    }""")
    nav("Calendar").click(); page.clock.run_for(200); page.wait_for_timeout(200)
    cal = page.locator(".cal"); week = page.locator(".cal-week")
    assert page.evaluate("asked.start_date_time").endswith("00:00:00")
    assert cal.locator("h1").inner_text() == "March" and week.locator(".cal-day").count() == 7
    has(week.locator(".cal-day").first, "Today"); has(week.locator(".cal-day").nth(2), "40°")
    lanes = [x.replace("\n", " ") for x in week.locator(".cal-lane").all_inner_texts()]
    assert lanes == ["Alex Home", "Sam Gran House", "Jo"], lanes
    spot = lambda text: week.locator(".cal-block", has_text=text).evaluate_all("els => els.map((e) => [e.style.gridColumnStart, e.style.gridRowStart, e.style.gridRowEnd])")
    assert spot("Team placements") == [["2", "4", "span 2"]], spot("Team placements")
    assert [s_[1] for s_ in spot("Not next")] == ["3", "5"] and spot("Weekend away")[0][2] == "span 3", (spot("Not next"), spot("Weekend away"))
    assert len(spot("Weekend away")) == 4 and not spot("Bins out") and not spot("Show Day") and not spot("Our Day")
    # Events with no name: a chip under the day heading, closed until tapped
    assert week.locator(".cal-other").count() == 2 and week.locator(".cal-pop").count() == 0 and "1 other" in week.locator(".cal-other").first.inner_text()
    week.locator(".cal-other").first.click(); has(week.locator(".cal-pop"), "Bins out"); page.screenshot(path=OUT / "calendar-other.png")
    week.locator(".cal-other").first.click(); assert week.locator(".cal-pop").count() == 0
    has(week.locator(".cal-block.tight").first, "Three"); has(week, "5:30 to 7:30 pm")
    # Later is a tab on the right, folded away until tapped
    body = cal.locator(".cal-body"); assert body.get_attribute("data-open") == "false" and page.locator(".cal-laterbox").is_hidden()
    cal.locator(".cal-fold").click(); page.clock.run_for(500); page.wait_for_timeout(500); assert body.get_attribute("data-open") == "true" and page.locator(".cal-laterbox").bounding_box()["width"] > 250 and page.locator(".cal-laterbox").is_visible()
    has(page.locator(".cal-later"), "Reveal"); page.screenshot(path=OUT / "calendar-later.png")
    assert not page.evaluate(fit_later := "[...document.querySelector('tablet-dashboard-screen').shadowRoot.querySelectorAll('.cal-week, .cal-day, .cal-lane, .cal-block')].filter(e => e.getClientRects().length && (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1)).map(e => e.className + ': ' + e.innerText)"), page.evaluate(fit_later)
    cal.locator(".cal-fold").click(); page.clock.run_for(500); page.wait_for_timeout(500); assert body.get_attribute("data-open") == "false"
    week.locator(".cal-lane", has_text="Alex").click(); assert opened() == past("person.a")
    assert week.locator("button.cal-lane").count() == 2
    fit = "[...document.querySelector('tablet-dashboard-screen').shadowRoot.querySelectorAll('.cal-week, .cal-day, .cal-lane, .cal-block, .cal-cell, .cal-month, .cal-later')].filter(e => e.getClientRects().length && (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1)).map(e => e.className + ': ' + e.innerText)"
    assert not page.evaluate(fit), page.evaluate(fit)
    page.screenshot(path=OUT / "calendar-week.png")
    has(week, "+1 more")
    assert "rgb(255, 179, 227) 0%" in week.locator(".cal-block", has_text="Team placements").locator(".cal-event").evaluate("e => e.style.background")
    week.locator(".cal-block", has_text="Team placements").click(); has(page.locator(".cal-sheet"), "The studio on Long Road"); has(page.locator(".cal-sheet"), "Blood donation")
    page.screenshot(path=OUT / "calendar-day.png"); page.locator(".cal-sheet").get_by_text("Close").click(); assert page.locator(".cal-sheet").is_hidden()
    # Timeline: from an hour ago for 36 hours, clashes side by side, shared events joined
    cal.get_by_text("Timeline", exact=True).click(); page.clock.run_for(100); line = page.locator(".cal-timeline")
    assert line.is_visible() and week.is_hidden()
    heads = [x.replace("\n", " ") for x in line.locator(".tl-head").all_inner_texts()]
    assert "Free until 7 pm" in heads[0] and "Home" in heads[0] and "Free until 5:30 pm" in heads[1] and "Gran House" in heads[1], heads
    block = lambda text: line.locator(".tl-event", has_text=text)
    box = lambda text: block(text).first.evaluate("e => [parseFloat(e.style.left), parseFloat(e.style.width), parseFloat(e.style.top)]")
    assert block("Team placements").count() == 1 and abs(box("Team placements")[1] - 2 * box("Blood")[1]) < 0.1, (box("Team placements"), box("Blood"))
    assert box("Blood")[2] > box("Team placements")[2] and block("Far off").count() == 0 and block("One").count() == 1
    assert "The studio on Long Road" not in block("Team placements").inner_text() or block("Team placements").bounding_box()["height"] > 55
    assert page.locator(".tl-now").count() == 1 and "90deg" in block("Team placements").evaluate("e => e.style.background")
    spill_t = "[...document.querySelector('tablet-dashboard-screen').shadowRoot.querySelectorAll('.cal-timeline, .tl-head, .tl-body')].filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1).map(e => e.className + ': ' + e.innerText)"
    assert not page.evaluate(spill_t), page.evaluate(spill_t)
    page.screenshot(path=OUT / "calendar-timeline.png")
    line.locator(".tl-head", has_text="Sam").click(); assert opened() == past("person.s")
    block("Blood").click(); has(page.locator(".cal-sheet"), "Blood donation"); page.locator(".cal-sheet").get_by_text("Close").click()
    page.evaluate("cal.push({ start: new Date(Date.now() - 6e5).toISOString(), end: new Date(Date.now() + 18e5).toISOString(), summary: 'Alex: On now' }, { start: new Date(Date.now() + 12e5).toISOString(), end: new Date(Date.now() + 54e5).toISOString(), summary: 'Alex: Overlaps' })")
    page.evaluate("card.hass = { ...card.hass, states: { ...card.hass.states, 'calendar.a': { ...card.hass.states['calendar.a'], last_updated: 'z' } } }"); page.clock.run_for(1100)
    has(line.locator(".tl-head").first, "Busy until"); assert box("On now")[1] == box("Overlaps")[1] and box("On now")[0] != box("Overlaps")[0]
    cal.get_by_text("Month", exact=True).click(); assert page.locator(".cal-cell").count() == 28 and week.is_hidden()
    has(page.locator(".cal-cell.today"), "10 Today"); has(page.locator(".cal-month"), "Far off"); has(page.locator(".cal-month"), "1 Apr")
    assert not page.evaluate(fit), page.evaluate(fit)
    page.screenshot(path=OUT / "calendar-month.png")
    page.evaluate("failCalendar = true"); push("'calendar.a': {...states['calendar.a'], last_updated: 'y'}")
    page.locator(".cal-cell.today").click(); page.clock.run_for(301_000)
    assert title() == "Home"; nav("Calendar").click(); assert week.is_visible() and page.locator(".cal-sheet").is_hidden()
    page.evaluate("failCalendar = false; card.setConfig(config); push()"); nav("Home").click()

    # Scene through the day
    for name, clock, weather, rise, sets in [("sunset", "08:50", "sunny", "20:00", "09:00"), ("night", "13:00", "clear-night", "19:30", "09:00"), ("storm-night", "13:00", "lightning-rainy", "19:30", "09:00"), ("rain-day", "03:00", "rainy", "20:00", "09:00"), ("part-cloud", "03:00", "partlycloudy", "20:00", "09:00")]:
        at = lambda t: f"new Date(Date.parse('2026-12-08T{t}:00Z') + (('{t}' <= '{clock}') ? 864e5 : 0)).toISOString()"
        page.clock.set_system_time(f"2026-12-08T{clock}:00Z")
        sun = "below_horizon" if "night" in name else "above_horizon"
        push(f"'sun.sun': st('{sun}', {{next_rising: {at(rise)}, next_setting: {at(sets)}}}), 'weather.now': st('{weather}', {{temperature: 19.2}})")
        page.clock.run_for(100); page.wait_for_timeout(100); page.screenshot(path=OUT / f"home-{name}.png")
        shown = float(page.locator(".house img").nth(2 if "storm" in name else 1).evaluate("e => e.style.opacity"))
        assert (shown == 1) if "night" in name else (shown < 0.5), (name, shown)
    push("'sun.sun': st('above_horizon'), 'weather.now': st('sunny', {temperature: 19.2})")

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
    page.clock.run_for(200_000); tile("Lamp").click(); page.clock.run_for(200_000); assert title() == "Lights"
    page.clock.run_for(101_000); assert title() == "Home"

    # The history window: touches in it keep the page open, and the idle return closes it
    nav("Lights").click()
    page.evaluate("history.pushState({ dialog: 'ha-more-info-dialog' }, ''); window.backs = 0; history.back = () => { window.backs++; }; 0")
    page.clock.run_for(200_000); page.evaluate("document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))")
    page.clock.run_for(200_000); assert title() == "Lights" and page.evaluate("backs") == 0
    page.clock.run_for(101_000); assert title() == "Home" and page.evaluate("backs") == 1
    page.evaluate("history.replaceState(null, '')"); page.clock.run_for(1000); page.mouse.click(5, 5); page.clock.run_for(301_000); assert page.evaluate("backs") == 1

    # Options, leaving full screen, coming back
    def hold():
        theme.hover(); page.mouse.down(); page.clock.run_for(800); page.mouse.up()
    hold(); assert page.get_by_role("dialog", name="Options").is_visible() and theme.inner_text() == "Auto"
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
    nav("Lights").click(); page.evaluate("card.preview = true"); page.evaluate("card.preview = false"); assert title() == "Home"

    # The 0.1.0 settings, with nothing for Home, still work
    page.evaluate("card.setConfig({ pages: { home: { status: { type: 'clock' } } } })"); page.clock.run_for(100); has(page.locator(".home"), "Not set up")
    page.evaluate("card.setConfig(config)"); page.clock.run_for(100)

    # Other screen shapes fill the screen
    for w, hgt in [(1472, 920), (1472, 860), (1178, 736), (1600, 800)]:
        page.set_viewport_size({"width": w, "height": hgt})
        for _ in range(50):  # the resize event arrives a moment later
            box = page.locator(".stage").bounding_box()
            if abs(box["width"] - w) < 1 and abs(box["height"] - hgt) < 1: break
        else: raise AssertionError((w, hgt, box))

    # The Lights page: front of house, rooms and All off
    page.evaluate("""() => {
      const lamp = (state, rgb) => st(state, { rgb_color: rgb, supported_color_modes: ['color_temp', 'hs'] });
      Object.assign(states, { 'light.lu': lamp('on', [31, 220, 116]), 'light.ld': lamp('off'), 'light.ru': lamp('off'), 'light.rd': lamp('on', [31, 220, 116]),
        'light.led': st('unavailable'), 'switch.plants': st('on'), 'light.a': st('on'), 'light.b': st('off'), 'input_boolean.ir': st('on'), 'input_boolean.tog': st('on') });
      const step = (action) => ({ action });
      card.setConfig({ pages: { home: config.pages.home, lights: { status: { type: 'count_on', entities: ['light.lu', 'light.rd', 'light.a', 'light.b'] },
        front: { left_up: 'light.lu', left_down: 'light.ld', right_up: 'light.ru', right_down: 'light.rd', strip: 'light.led', plants: 'switch.plants' },
        groups: [{ name: 'Living', tiles: [{ name: 'Wine rack', entity: 'light.a' }, { name: 'Bar', entity: 'light.b' }] }, { name: 'Stairs', tiles: [{ name: 'Inside', entity: 'light.dead' }] },
          { name: 'Theatre', tiles: [{ name: 'LED', entity: 'light.dead' }] }, { name: 'Office', tiles: [{ name: 'Desk light', entity: 'light.b' }] },
          { name: 'Bed 1', tiles: [{ name: 'Fan light', entity: 'input_boolean.ir', assumed: true }] },
          { name: 'Bed 2', tiles: [{ name: 'Ceiling', entity: 'input_boolean.tog', assumed: true, all_off: false, tap: [step('remote.send_command'), step('input_boolean.toggle')] }, { name: 'LED', entity: 'light.b' }] },
          { name: 'Bed 3', tiles: [{ name: 'Ceiling', entity: 'light.b' }, { name: 'LED', entity: 'light.b' }, { name: 'Fairy lights', entity: 'light.b' }] },
          { name: 'Garage', tiles: [{ name: 'Garage', entity: 'light.dead' }, { name: 'Stacker door', entity: 'light.dead' }] }] } } });
      push();
    }""")
    page.set_viewport_size({"width": 1280, "height": 800})
    nav("Lights").click(); page.clock.run_for(200); page.wait_for_timeout(200); calls()
    full = lambda: page.evaluate("calls.map((c) => ({ a: c[0] + '.' + c[1], d: c[2], t: c[3]?.entity_id }))")
    btn = lambda name: page.locator(".lights").get_by_role("button", name=name, exact=True)
    has(page.locator(".rooms-head"), "3 on"); has(page.locator(".switches"), "2 of 4 on"); has(page.locator(".switches"), "Unavailable")
    has(page.locator(".rooms-list"), "Sent: on")
    btn("Christmas").click(); page.clock.run_for(50)
    assert [(c["t"], c["d"]["rgb_color"]) for c in full()] == [(["light.lu", "light.rd"], [255, 59, 59]), (["light.ld", "light.ru"], [31, 220, 116])], full()
    calls(); btn("Warm").click(); page.clock.run_for(50); assert full()[0]["d"] == {"color_temp_kelvin": 2700} and len(full()[0]["t"]) == 4; calls()
    page.locator(".segments").get_by_text("LED strip").click(); assert btn("Red").get_attribute("aria-disabled") == "true"; btn("Red").click(force=True); assert calls() == []
    btn("Left down").click(); page.clock.run_for(50); assert full() == [{"a": "homeassistant.turn_on", "d": {}, "t": ["light.ld"]}]; calls()
    page.locator(".switches .fav", has_text="LED strip").click(force=True); assert calls() == []
    opened(); assert press(btn("Left down")) == past("light.ld") and calls() == []
    assert press(page.locator(".switches .fav", has_text="Plants")) == past("switch.plants") and calls() == []
    assert press(page.locator(".light-tiles").get_by_role("button", name="Fan light")) == past("input_boolean.ir") and calls() == []
    btn("All off").click(); assert calls() == []; page.clock.run_for(4100); assert btn("All off").is_visible()
    btn("All off").click(); btn("Tap again").click(); page.clock.run_for(100)
    sent = full()
    assert [c["t"] for c in sent] == [["light.lu", "light.rd", "switch.plants"], "light.a", "input_boolean.ir"], sent
    calls(); page.locator(".light-tiles").get_by_role("button", name="Ceiling").first.click(); page.clock.run_for(50); assert calls() == ["remote.send_command", "input_boolean.toggle"]
    has(page.locator(".light-tiles").get_by_role("button", name="Ceiling").first, "Sent: on")
    spill = "[...document.querySelector('tablet-dashboard-screen').shadowRoot.querySelectorAll('.lights .card, .lights .column, .lights .fav, .lights .look')].filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1).map(e => e.className + ': ' + e.innerText)"
    assert not page.evaluate(spill), page.evaluate(spill)
    page.screenshot(path=OUT / "lights-page.png")
    push("'sun.sun': st('below_horizon')"); page.clock.run_for(100); page.wait_for_timeout(100); page.screenshot(path=OUT / "lights-page-night.png")

    # The Energy page: replay, forecast and the four tabs. Figures are from a real summer day
    page.clock.set_system_time("2026-12-08T13:02:00")
    page.evaluate("""() => {
      const S = [0, 0, 0, 0, 0, 0.01, 0.36, 0.79, 3.07, 7.43, 9.29, 10.96, 11.67, 11.11, 11.14, 8.3, 6.25, 3.53, 1.58, 0.4, 0, 0, 0, 0];
      const L = [0.34, 0.3, 0.34, 0.31, 0.32, 0.5, 0.28, 0.41, 0.57, 0.44, 0.72, 0.48, 1.61, 4.1, 2.94, 1.51, 2.39, 2.31, 1.49, 0.51, 0.48, 0.39, 0.34, 0.29];
      const B = [87, 85, 82.5, 80, 78, 75, 73, 74, 78.5, 96.4, 100, 100, 100, 100, 100, 100, 100, 99.9, 97.8, 97.9, 95, 92, 90, 88];
      const by = { 'sensor.pv': S, 'sensor.load': L, 'sensor.soc': B, 'sensor.out': S.map((s, i) => (s < L[i] ? L[i] - s + 0.1 : 0)), 'sensor.in': S.map(() => 0), 'sensor.buy': S.map(() => 0), 'sensor.sell': S.map((s, i) => Math.max(0, s - L[i])), 'sensor.p1': S.map((s) => s * 0.4), 'sensor.east': S.map((s) => s * 9) };
      window.failStats = false; window.asks = [];
      const at = (n, hour = 0, min = 0) => { const t = new Date(); t.setDate(t.getDate() + n); t.setHours(hour, min, 0, 0); return t; };
      const detail = (n) => Array.from({ length: 48 }, (_, i) => ({ period_start: at(n, Math.floor(i / 2), (i % 2) * 30).toISOString(), pv_estimate: S[Math.floor(i / 2)] * 0.8 }));
      const price = (i) => { const t = new Date(Math.floor(Date.now() / 18e5) * 18e5 + i * 18e5); return { start_time: new Date(+t + 1000).toISOString(), end_time: new Date(+t + 18e5).toISOString(), spot_per_kwh: i === 13 ? 10.052 : i > 30 ? -0.08 : 0.12, per_kwh: i === 13 ? 10.5 : i > 30 ? 0.02 : 0.25 }; };
      const feed = (i) => ({ ...price(i), per_kwh: i > 30 ? -0.01 : 0.05 });
      const n = (v, u, extra = {}) => st(String(v), { unit_of_measurement: u, ...extra });
      Object.assign(states, { 'sensor.pv': n(8200, 'W'), 'sensor.load': n(1.6, 'kW'), 'sensor.buy': n(0, 'kW'), 'sensor.sell': n(6.5, 'kW'), 'sensor.in': n(0, 'kW'), 'sensor.out': n(0, 'kW'), 'sensor.soc': n(96.4, '%'),
        'sensor.made': n(55.2, 'kWh'), 'sensor.f1': n(68.3, 'kWh', { detailedForecast: detail(0) }), 'sensor.f2': n(70.1, 'kWh', { detailedForecast: detail(1) }), 'sensor.f3': n(66, 'kWh'), 'sensor.f4': n(31, 'kWh'), 'sensor.f5': n(14.5, 'kWh'), 'sensor.f6': n(67, 'kWh'), 'sensor.f7': n(68, 'kWh'),
        'sensor.east': n(36, '%'), 'sensor.p1': n(3100, 'W'), 'sensor.west': st('unavailable'), 'sensor.cin': n(5.6, 'kWh'), 'sensor.cout': n(3.1, 'kWh'), 'sensor.margin': n(10.2, 'kWh'), 'sensor.health': n(99, '%'),
        'sensor.desk': n(73, 'W'), 'sensor.fridge': n(55, 'W'), 'sensor.vac': n(0, 'W'), 'sensor.wash': st('unavailable'),
        'sensor.spot': n(0.35, '$/kWh', { spot_per_kwh: 0.066 }), 'sensor.ahead': n(0.35, '$/kWh', { forecasts: Array.from({ length: 48 }, (_, i) => price(i)) }), 'sensor.feed': n(0.05, '$/kWh', { forecasts: Array.from({ length: 48 }, (_, i) => feed(i)) }) });
      window.withStats = (hass) => ({ ...hass, callWS: async (m) => {
        if (m.type === 'recorder/statistics_during_period') {
          asks.push([m.period, m.start_time, m.end_time]);
          if (failStats) throw new Error('x');
          const step = m.period === 'hour' ? 36e5 : 3e5;
          return Object.fromEntries(m.statistic_ids.map((id) => { const rows = []; if (!by[id]) return [id, rows]; for (let t = Date.parse(m.start_time); t < Date.parse(m.end_time); t += step) rows.push({ start: t, end: t + step, mean: by[id][new Date(t).getHours()] }); return [id, rows]; }));
        }
        if (m.type === 'history/history_during_period') return { [m.entity_ids[0]]: [{ s: 'sunny', lu: at(-1) / 1000 }, { s: 'rainy', lu: at(0, 3) / 1000 }, { s: 'unavailable', lu: at(0, 4) / 1000 }, { s: 'cloudy', lu: at(0, 9) / 1000 }] };
        return hass.callWS(m);
      } });
      const list = (...names) => names.map(([name, entity]) => ({ name, entity }));
      card.setConfig({ ...config, pages: { home: config.pages.home, energy: { solar_today: 'sensor.made', forecast: [1, 2, 3, 4, 5, 6, 7].map((i) => 'sensor.f' + i), arrays: [{ name: 'East', entity: 'sensor.east', power: 'sensor.p1' }, { name: 'West', entity: 'sensor.west' }],
        battery_kwh: 20, reserve_kwh: 2, charged_today: 'sensor.cin', discharged_today: 'sensor.cout', margin: 'sensor.margin', health: 'sensor.health',
        devices: list(['Desk', 'sensor.desk'], ['Bar fridge', 'sensor.fridge'], ['Vacuum', 'sensor.vac'], ['Washer', 'sensor.wash']), prices: { now: 'sensor.spot', forecast: 'sensor.ahead', feed_in: 'sensor.feed', retailer: 'Example', buy: 45, sell: 1 } } } });
    }""")
    energy_push = lambda js="": (page.evaluate(f"push({{{js}}}); card.hass = withStats(card.hass)"), page.clock.run_for(100))
    energy_push("'sun.sun': st('above_horizon', {next_rising: new Date(2026, 11, 9, 5, 55).toISOString(), next_setting: new Date(2026, 11, 8, 20, 20).toISOString()}), 'weather.now': st('sunny', {temperature: 24})")
    page.evaluate("asks = []"); nav("Energy").click(); page.clock.run_for(300); page.wait_for_timeout(200); page.clock.run_for(300)
    en = page.locator(".energy"); enb = lambda name: en.get_by_role("button", name=name, exact=True); panel = page.locator(".en-panel")
    spill_e = "[...document.querySelector('tablet-dashboard-screen').shadowRoot.querySelectorAll('.energy .card, .energy .column, .en-panel, .en-bar, .en-row')].filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1).map(e => e.className + ': ' + e.innerText)"
    spill_s = "[...document.querySelector('tablet-dashboard-screen').shadowRoot.querySelectorAll('.en-sheet, .en-sheet *')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.className.baseVal ?? e.className)"
    def shot(name):
        assert not page.evaluate(spill_e), (name, page.evaluate(spill_e)); page.screenshot(path=OUT / f"energy-{name}.png")
    assert sorted(a[0] for a in page.evaluate("asks")) == ["5minute", "5minute", "hour"]
    has(page.locator(".en-when"), "Now, 1:02 pm"); has(en, "Solar 8.2 kW"); has(panel, "55.2 kWh"); has(panel, "8.2 kW"); has(panel, "68.3 kWh"); has(panel, "+20.0 kWh"); has(panel, "Tom"); has(panel, "Fri"); has(panel, "East 3.1 kW")
    assert "Prices" not in panel.inner_text() and page.locator(".en-tabs button").count() == 3
    cols = page.locator(".en-fc-col"); assert cols.count() >= 6 and "Tomorrow" in cols.nth(0).get_attribute("aria-label")
    widths = [cols.nth(i).bounding_box()["width"] for i in range(cols.count())]; assert widths[0] > widths[1] > widths[2] > widths[-1], widths
    assert page.locator(".en-fc-bar.band-good").count() >= 3 and page.locator(".en-fc-bar.band-fair").count() == 1 and page.locator(".en-fc-bar.band-low").count() == 1 and page.locator(".en-fc-line").count() == 2
    shot("solar")
    soc = lambda v: page.evaluate(f"states['sensor.soc'] = {{ ...states['sensor.soc'], state: '{v}' }}; card.hass = {{ ...card.hass, states: {{ ...states }} }}")
    for level in ["54.2", "31"]: soc(level); page.screenshot(path=OUT / f"energy-battery-{level}.png")
    soc("96.4")
    opened()
    for name, entity in [("Solar history", "sensor.pv"), ("House history", "sensor.load"), ("Battery history", "sensor.soc")]:
        enb(name).click(); assert opened() == past(entity), name
    en.locator(".energy-label", has_text="Grid").click(); assert opened() == past("sensor.sell")
    enb("Battery level history").click(); assert opened() == past("sensor.soc")
    # Replay: the battery on the picture follows the recorded charge
    top = en.locator(".scene-battery rect").nth(10); assert abs(float(top.get_attribute("height")) - 21 * 0.82) < 0.2  # 96.4%: top section 82% washed
    panel.locator(".en-figure").nth(1).click(); assert opened() == past("sensor.made")
    panel.locator(".en-figure").nth(0).click(); assert opened() == past("sensor.pv")
    panel.locator(".en-progress").click(); assert opened() == past("sensor.f1")
    panel.locator(".en-fc-col").nth(1).click(); assert opened() == past("sensor.f3")
    # Arrays pop-up: power now and today's chart; West has no statistics, so its state history is read
    panel.locator(".en-more").click(); arr = page.locator(".en-sheet"); page.clock.run_for(300); page.wait_for_timeout(100); page.clock.run_for(100)
    has(arr, "East"); has(arr, "3.1 kW"); has(arr, "Unavailable"); has(arr, "No history recorded for West"); assert arr.locator(".adv-chart path[style*='--use']").count() == 1
    page.screenshot(path=OUT / "energy-arrays.png"); assert not page.evaluate(spill_s), page.evaluate(spill_s)
    arr.locator(".en-array", has_text="East").click(); assert opened() == past("sensor.p1")
    arr.get_by_text("Close").click(); assert arr.is_hidden()
    def scrub(hour): page.locator(".scrub").evaluate(f"(e) => {{ e.value = {int(hour * 12)}; e.dispatchEvent(new Event('input')); }}"); page.clock.run_for(50)
    scrub(3.5); has(page.locator(".en-when"), "3:30 am"); has(en, "Solar 0.0 kW"); has(en, "House 0.3 kW"); has(en, "Battery 80%"); assert "forecast" not in page.locator(".en-when").inner_text()
    assert en.locator(".rain").get_attribute("data-on") == "true" and en.locator(".house img").nth(2).evaluate("e => e.style.opacity") == "1"; shot("replay-night")
    scrub(11); has(en, "Grid 10.5 kW out"); assert en.locator(".rain").get_attribute("data-on") == "false"
    scrub(16); has(page.locator(".en-when"), "4:00 pm, forecast"); has(en, "Solar 5."); shot("replay-forecast")
    scrub(23.95); has(page.locator(".en-when"), "11:55 pm, forecast"); level = en.locator(".energy-label", has_text="Battery").inner_text(); assert "80" < level.split()[1].strip("%") < "99", level
    enb("Play day").click(); page.clock.run_for(2000); has(page.locator(".en-when"), "am"); enb("Pause").click(); stopped_at = page.locator(".en-when").inner_text(); page.clock.run_for(1000); assert page.locator(".en-when").inner_text() == stopped_at
    enb("Play day").click(); page.clock.run_for(25_000); has(page.locator(".en-when"), "11:55 pm"); assert enb("Play day").is_visible()
    assert float(top.get_attribute("height")) < 21 * 0.8, top.get_attribute("height")
    enb("Yesterday").click(); has(page.locator(".en-when"), "Yesterday, 1:"); has(en, "House 4.1 kW"); shot("yesterday")
    enb("Now").click(); has(page.locator(".en-when"), "Now,"); has(en, "House 1.6 kW")
    # Ahead of now, the picture follows the advice sensor's forecast: battery, house and grid
    fc = "Array.from({length: 48}, (_, i) => ({at: new Date(Date.now() + (i + 1) * 18e5).toISOString(), pct: 10, load: 3.3, solar: 0}))"
    page.evaluate("window.keptAdvice = states['sensor.advice']")
    energy_push(f"'sensor.advice': st('use_freely', {{forecast: {fc}}})")
    scrub(23); has(page.locator(".en-when"), "forecast"); has(en, "Battery 10%"); has(en, "House 3.3 kW"); has(en, "Grid 3.3 kW in"); shot("follows-advice")
    energy_push("'sensor.advice': st('unavailable')"); scrub(23); assert "House 3.3 kW" not in en.inner_text()
    energy_push("'sensor.advice': keptAdvice"); enb("Now").click()
    enb("Battery").click(); has(panel, "96%"); has(panel, "19.3 kWh stored"); has(panel, "13.1 kWh"); has(panel, "margin above reserve"); has(panel, "Battery to 8 am"); has(panel, "Lowest ahead"); has(panel, "99%")
    assert page.locator(".en-ahead").count() == 1 and page.locator(".en-ahead .en-margin").count() == 1 and page.locator(".en-ahead path[stroke-dasharray='2 5']").count() == 4; shot("battery")
    opened(); panel.locator(".en-open").click(); assert opened() == past("sensor.soc")
    panel.locator(".en-figure").nth(0).click(); assert opened() == past("sensor.advice")
    solid = lambda: page.locator(".en-ahead path[stroke-dasharray='none']").first.get_attribute("d").count("L")
    short = solid(); enb("Past 24 h").click(); assert enb("Past 24 h").get_attribute("aria-pressed") == "true" and solid() > short * 3, (short, solid()); shot("battery-past")
    enb("Use").click(); has(panel, "1.6 kW"); has(panel, "used today"); has(panel, "Each day"); assert "Desk" not in panel.inner_text() and page.locator(".en-days .en-column").count() == 7
    chart = page.locator(".en-use-chart"); assert chart.locator("rect").count() == 0 and chart.locator("path[d*='C']").count() == 4 and chart.locator("path[stroke-dasharray='6 5']").count() == 1
    has(panel, "7-day average"); shot("use")
    panel.locator(".en-figure").nth(0).click(); assert opened() == past("sensor.load")
    today_use = float(panel.locator(".en-figure").nth(1).inner_text().split()[0]); assert abs(today_use - 6.8) < 0.4, today_use
    has(panel.locator(".en-days"), "23")
    enb("Prices").click(); pr = page.locator(".en-sheet"); has(pr, "35c"); has(pr, "5c"); has(pr, "2c, 4:30 am Wed"); has(pr, "Highest buy"); has(pr, "$10.50, 7:30 pm"); has(pr, "Best feed-in"); has(pr, "Example rates: buy 45c, feed-in 1c")
    assert pr.locator(".adv-chart path[style*='--solarfill']").count() == 1
    assert not page.evaluate(spill_s), page.evaluate(spill_s); page.screenshot(path=OUT / "energy-prices.png")
    pr.locator(".adv-open").click(); assert opened() == past("sensor.spot"); pr.get_by_text("Close").click()
    theme.click(); theme.click(); enb("Battery").click(); page.clock.run_for(50); shot("dark"); enb("Solar").click(); page.clock.run_for(50); shot("dark-solar"); enb("Use").click(); page.clock.run_for(50); shot("dark-use"); theme.click()
    page.evaluate("failStats = true"); page.clock.run_for(290_000); page.mouse.click(300, 600); page.clock.run_for(20_000); has(page.locator(".en-note"), "History not updating")
    page.evaluate("failStats = false"); page.clock.run_for(20_000); assert page.locator(".en-note").inner_text() == ""
    # Over midnight, and back to Home when left alone
    enb("Yesterday").click(); page.clock.set_system_time("2026-12-09T00:01:00"); page.clock.run_for(61_000); has(page.locator(".en-when"), "Now, 12:0")
    enb("Play day").click(); enb("Prices").click(); page.clock.run_for(301_000); assert title() == "Home" and page.locator(".en-sheet").is_hidden()
    nav("Energy").click(); page.clock.run_for(100); has(page.locator(".en-when"), "Now,"); has(panel, "today so far")
    # The older settings still work: the replay needs only the Home energy settings
    page.evaluate("card.setConfig(config)"); energy_push(); nav("Energy").click(); page.clock.run_for(200); has(panel, "Not set up"); enb("Use").click(); has(panel, "house now")

    # Energy advice: a line on Energy and Home, and the detail sheet behind it
    eight = "new Date(new Date().setHours(32, 0, 0, 0)).toISOString()"
    push(f"'sensor.advice': st('use_freely', {{...states['sensor.advice'].attributes, lowest_at: {eight}, takeover_at: {eight}, updated: new Date().toISOString()}})")
    adv = page.locator(".adv-card"); has(adv, "Use freely")
    assert page.locator(".adv-chart").count() == 0; has(adv, "49 kWh spare solar today"); assert adv.get_attribute("data-tone") == "good"
    adv.click(); sheet = page.locator(".adv-sheet"); assert sheet.is_visible()
    for text in ["Spare solar today", "49.3 kWh", "Margin above reserve", "13.1 kWh", "With air con as usual", "4.9 kWh", "Now 96%", "Lowest 75%", "With air con 35%", "Reserve 10%", "8:00 am tomorrow", "Buy 45c, feed-in 1c, flat rate", "Worked out at"]:
        has(sheet, text)
    assert sheet.locator(".adv-row", has_text="From the grid").count() == 0 and sheet.locator(".adv-row", has_text="Battery full").count() == 0
    spill_a = "[...document.querySelector('tablet-dashboard-screen').shadowRoot.querySelectorAll('.adv-sheet, .adv-sheet *')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.className)"
    assert not page.evaluate(spill_a), page.evaluate(spill_a); page.screenshot(path=OUT / "advice-sheet.png")
    assert "Air con allowed" not in sheet.inner_text()
    opened(); sheet.locator(".adv-row", has_text="Spare").click(); assert opened() == past("sensor.advice")
    sheet.locator(".adv-battery").click(); assert opened() == past("sensor.soc")
    sheet.get_by_text("Close").click()
    fc = "Array.from({length: 33}, (_, i) => ({at: new Date(Date.now() + i * 18e5).toISOString(), pct: Math.max(6, 96 - i * 3), with_ac_pct: Math.max(0, 96 - i * 4)}))"
    push(f"'sensor.advice': st('use_freely', {{...states['sensor.advice'].attributes, forecast: {fc}}})")
    adv.click(); assert sheet.locator(".adv-chart").count() == 1 and sheet.locator(".adv-chart path[stroke-dasharray]").count() >= 3
    has(sheet, "Battery forecast"); has(sheet, "With air con as usual"); assert sheet.locator(".adv-track").count() == 0
    assert not page.evaluate(spill_a), page.evaluate(spill_a); page.screenshot(path=OUT / "advice-sheet-forecast.png")
    opened(); sheet.locator(".adv-open").click(); assert opened() == past("sensor.soc")
    push("'sensor.advice': st('use_freely', {...states['sensor.advice'].attributes, forecast: [{at: 'x', pct: 5}]})"); assert sheet.locator(".adv-chart").count() == 0 and sheet.locator(".adv-track").count() == 1
    sheet.get_by_text("Close").click(); adv.click()
    push("'sensor.advice': st('go_easy', {...states['sensor.advice'].attributes, title: 'Go easy', reason: 'Battery may reach the reserve at 5:30 am. Hold off on the dryer.', margin_kwh: -0.8, with_ac_margin_kwh: -3.1, lowest_pct: 6, with_ac_lowest_pct: 0, grid_kwh: 0.8, with_ac_grid_kwh: 3.1, grid_from: new Date(new Date().setHours(5, 30, 0, 0)).toISOString(), spare_kwh: 0, full_at: new Date(new Date().setHours(14, 0, 0, 0)).toISOString()})")
    has(sheet, "Go easy"); has(sheet, "Hold off"); has(sheet, "0.8 kWh, 3.1 kWh with air con, from 5:30 am"); has(sheet, "Battery full"); has(sheet, "−0.8 kWh")
    sheet.get_by_text("Close").click(); assert sheet.is_hidden(); theme.click(); adv.click(); page.clock.run_for(50); page.screenshot(path=OUT / "advice-sheet-dark.png")
    page.mouse.click(20, 20); assert sheet.is_hidden(); theme.click(); theme.click(); has(adv, "Go easy"); assert adv.get_attribute("data-tone") == "warn"; page.screenshot(path=OUT / "energy-advice.png")
    nav("Home").click(); pill = page.locator(".adv-pill"); has(pill, "Go easy"); assert pill.get_attribute("data-tone") == "warn" and "Hold off" not in pill.inner_text()
    page.clock.run_for(100); page.wait_for_timeout(100); page.screenshot(path=OUT / "home-advice.png")
    pill.click(); assert sheet.is_visible(); page.clock.run_for(301_000); assert sheet.is_hidden()
    opened(); assert press(pill) == past("sensor.advice") and sheet.is_hidden()
    push("'sensor.advice': st('unavailable')"); has(pill, "Advice unavailable"); assert pill.get_attribute("data-tone") == "plain"
    pill.click(); has(sheet, "Unavailable"); sheet.get_by_text("Close").click()
    push("'sensor.advice': st('on_grid', {title: 'On grid', reason: 'Battery at reserve.'})"); assert pill.get_attribute("data-tone") == "red" or pill.get_attribute("data-tone") == "bad"
    push("'sensor.advice': st('mystery', {title: 'Something new'})"); has(pill, "Something new"); assert pill.get_attribute("data-tone") == "plain"

    # Mistakes in the settings are explained
    for bad in ["{pages:{attic:{}}}", "{pages:{lights:{tiles:[{name:'x'}]}}}", "{pages:{home:{status:{type:'toString'}}}}", "{pages:{lights:{tiles:[{name:'x',tap:{service:'a.b'}}]}}}",
                "{pages:{home:{energy:{solar:'a.b'}}}}", "{pages:{home:{lights:[{name:'x'}]}}}", "{pages:{home:{notices:[{name:'x'}]}}}", "{pages:{home:{rooms:{up:[{name:'x',plan:[1,2]}]}}}}", "{pages:{home:{plans:{up:{view:[1,2,3,4]}}}}}", "{pages:{home:{music:{players:[],start:{name:'x'}}}}}",
                "{pages:{lights:{groups:[{name:'x'}]}}}", "{pages:{calendar:{holidays:{}}}}", "{pages:{energy:{forecast:'a.b'}}}", "{pages:{energy:{arrays:[{name:'x'}]}}}", "{pages:{energy:{prices:{}}}}", "{pages:{lights:{groups:[{name:'x',tiles:[{name:'y'}]}]}}}", "{advice:{}}", "{advice:{entity:'a.b',states:[]}}"]:
        assert page.evaluate(f"(() => {{ try {{ document.createElement('tablet-dashboard').setConfig({bad}); return '' }} catch (e) {{ return e.message }} }})()"), bad
    assert not errors, errors
    browser.close()
print("All checks passed")
