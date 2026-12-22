# Tablet Dashboard

A full-screen Home Assistant dashboard for a wall tablet, built as one custom card. Work in progress: Home, Calendar, Energy (with energy advice) and Lights are built, the other pages are placeholders.

This repository holds generic code only. Entities, names and actions go in the card's settings in Home Assistant.

## Install
1. Settings > Marketplace > **Add from link**, and paste this repository's address. Needs Home Assistant 2026.11 or later and a connected GitHub account.
2. Download **Tablet Dashboard** and reload the browser.
3. Add a new dashboard with one view of type **Panel (single card)**, then add a **Manual** card with the settings below.

The card covers the Home Assistant menu. To get back to it, hold the Auto/Light/Dark button, then choose **Show Home Assistant menu**. Full screen returns after 5 minutes.

## History
Home Assistant's own history window, by one rule on every page:

- **Tap** a figure or a chart: energy labels on the house, the air con temperature and target, the figures, charts and chart key on Energy, and a person's name on Calendar (with `where`).
- **Hold** anything whose tap already does something else, then let go: lights, front light buttons, rooms, notices, air con buttons, the alarm, and a side button that shows a reading.

The weather on Home opens the Weather page instead. Counts, averages and the pillars switch stand for several devices, so they have no history of their own. Sensors open with their chart and a close button. Other devices open on the history view, where the back arrow leads to Home Assistant's normal controls for that device. It closes with the idle return.

## Settings
```yaml
type: custom:tablet-dashboard
theme: auto          # auto, light or dark. Auto is dark after sunset
idle_minutes: 5      # return to Home after this long without a touch; 0 = never
sun: sun.sun
people: { Alex: "#a9ceff", Sam: "#ffb3e3" }   # names that start a calendar event: "Alex: x", "Alex/Sam - x" (both lose the names) or "Alex x" (kept whole)
people_order: [Sam, Alex]         # optional: the order of the calendar rows; otherwise as listed above
humidity_range: [30, 60]   # humidity outside this shows as Humid or Dry (these are the defaults)
pages:
  home:
    status: { type: clock }         # see "Home" below
  weather:
    status: { type: weather, entity: weather.example_hourly }   # added for you from the Home weather
  calendar:
    status: { type: next_event, entity: calendar.example }
  aircon:
    status: { type: value, entity: sensor.example_temperature, decimals: 1, unit: "°" }
  cameras:
    cameras: [ ... ]                # see "Cameras" below; the side button then shows the latest movement
  energy:
    # Shows the battery level when the power is zero
    status: { type: power, entity: sensor.example_solar_power, battery: sensor.example_battery_level }
  lights:
    status: { type: count_on, entities: [light.example_one, light.example_two] }
    tiles:
      - name: Lamp                  # toggles its entity
        entity: light.example_one
      - name: Infrared light        # runs its own actions, in order
        entity: input_boolean.example
        "on":
          - action: remote.send_command
            target: { entity_id: remote.example }
            data: { device: example, command: "on" }
          - action: input_boolean.turn_on
            target: { entity_id: input_boolean.example }
        "off":
          - action: remote.send_command
            target: { entity_id: remote.example }
            data: { device: example, command: "off" }
          - action: input_boolean.turn_off
            target: { entity_id: input_boolean.example }
      - name: Door
        confirm: true               # asks for a second tap
        tap: { action: button.press, target: { entity_id: button.example } }
  music:
    status: { type: playing, entities: [media_player.example] }
```
Use `tap` for one set of actions, or `on` and `off` together. If a step fails, the later steps don't run.

### Home
Every part is optional. A part without settings says "Not set up".
```yaml
  home:
    weather: weather.example_hourly       # the sky, rain and current temperature
    rain: sensor.example_rain_now         # optional: a rain gauge or rain sensor; rain is then drawn only while it reads any, not from the forecast
    forecast: weather.example             # daily forecast
    hot_day: 35                           # today's and tomorrow's bars turn orange at this high
    humidity: sensor.example_outside_humidity   # optional: outside humidity; else the weather entity's own
    pictures:                             # 1672 x 941 with a see-through sky; or a /local/ address
      day: media-source://media_source/local/house-day.webp
      night: media-source://media_source/local/house-night.webp
      wet: media-source://media_source/local/house-night-wet.webp
    energy: { solar: sensor.a, load: sensor.b, buy: sensor.c, sell: sensor.d, charge: sensor.e, discharge: sensor.f, battery: sensor.g }
    front_lights: { left_up: light.a, left_down: light.b, right_up: light.c, right_down: light.d, strip: light.e, plants: switch.f }
    rooms:                                # also used for the Up and Down averages
      up: [{ name: Bedroom, temperature: sensor.h, humidity: sensor.n, zone: climate.i, damper: cover.j, lights: [light.m], plan: [40, 55, 35, 40] }]
      down: [{ name: Living, temperature: sensor.k, plan: [[8, 8], [37, 8], [37, 63], [1, 63], [1, 29], [8, 29]] }]   # an L-shaped room by its corners
    plans:                                # a floor plan picture behind each floor's rooms
      up: { picture: media-source://media_source/local/plan-up.png, view: [25, 15, 50, 65] }
      down: { picture: media-source://media_source/local/plan-down.png }
    comfort: [20, 24]                     # on target between these (the default); one number means 2 degrees either side
    notices:                              # chips shown while the entity is on
      - { name: Green bin, entity: input_boolean.example, colour: '#7fd28f' }
      - { name: Vacuum today, entity: input_boolean.example_2, icon: robot_vacuum }   # icon: robot_vacuum, bin or any mdi: icon
    where: { Alex: person.alex }          # people and where they are; else Calendar's `where`
    aircon:
      entity: climate.example
      temperature: sensor.example
      smart:                              # an automatic control that can be paused
        enabled: input_boolean.example
        paused_until: input_datetime.example
        pause: { action: script.pause }   # also run before any change made here
        resume: { action: script.resume }
        resume_manual: { action: script.resume_manual }   # optional: hands back dampers and fans set by hand; "Hand back…" shows what Smart AC would do first (reads `plan` and `control`)
    lights: [{ name: Lamp, entity: light.example }]        # tiles, as above; six fit
    music:
      players: [{ name: Living room, entity: media_player.example }]
      start: { name: Mix playlist, player: media_player.example, tap: { action: script.play_mix } }
    calendar: calendar.example
    camera: camera.example
    camera_seconds: 10
    camera_ratio: 1.333                   # optional: the camera's width over height; else taken from its pictures
    camera_card: { type: custom:webrtc-camera, entity: camera.example }   # optional: another card for the live video
    alarm: true                           # optional: show the alarm button under the camera
    door_alert: [binary_sensor.example_visitor, binary_sensor.example_person]   # optional: these fill the screen with the door; false turns it off
    door_alert_seconds: 60
    door_sound: binary_sensor.example_visitor   # optional: the doorbell that turns the sound on; false keeps it silent
    attention:                            # Needs attention, at the top of Home
      warnings: sensor.example_warnings   # a weather warnings sensor (the BOM's)
      leaks: [{ name: Dishwasher, entity: binary_sensor.example_water }]
      batteries: true                     # Battery Notes' low battery sensors, for the owner only (false: leave out)
      offline_hours: 24                   # devices this long unavailable count as offline, for the owner only
      ignore: [sensor.example_price]      # devices to leave out of the offline list
    movement_minutes: 5                   # how long a room's movement dot stays on Inside
```

The front door card plays the `camera`'s live video through Home Assistant's own picture card in live view, laid over a still picture that refreshes every `camera_seconds` until the video is up. To use another card for the video, give its settings as `camera_card` (for example `{ type: custom:webrtc-camera, entity: camera.example }` from the WebRTC Camera integration). Set `camera_live: false` to show only the stills. The picture's box takes the camera's own shape (from its pictures, or `camera_ratio`), so there are no bars above or below the video. The alarm button under the picture shows only with `alarm: true`, and uses the Cameras page's `alarm` (or its side button's alarm entity).

Home's layout: across the top, the time and weather, then **Needs attention**. Down the left, people, the calendar and the front door. Down the right, the house picture, Inside, and the air con and lights cards. There is no garage door button on Home (it is on the Cameras page, and the phone's More page); a `door` setting here is no longer used.

The top left card has the time and date, the weather now (with outside humidity only when it is outside `humidity_range`, as Humid or Dry), and today's and tomorrow's low and high, the high in orange from `hot_day`. Tap the weather for the Weather page.

**The weather on the house picture** follows the weather now: cloud by how much of the sky is covered, rain by how hard it is falling (light drizzle to a downpour, leaning with the wind, with splashes and a wet driveway that stays wet for half an hour), storms with soft lightning, fog, leaves in gusts of 35 km/h or more, a rainbow when a light shower meets a low sun, a hot haze from 35°, and at night stars and the moon in its real phase. It needs no settings of its own:
- Rain comes from `rain`. A gauge in mm is read as the last 5 minutes (as Netatmo gives it), one in mm/h as it is.
- Cloud cover, wind, gusts and wind direction come from the weather station's sources, then the `weather` entity. Fog comes from the condition or a `visibility` under 5 km.
- A `weather` entity whose own state is the whole day's forecast (`condition_source: daily`, as the BOM's) is not used for the sky; this hour's forecast is. Lightning is drawn when that says storms and it is raining, not from detected strikes.
- The words and picture for the weather now (Home, the Weather page and the phone) follow the same readings, so they agree with the house picture.
- With "reduce motion" on, the picture stands still.

**Needs attention** shows, as chips: water `leaks` and current weather `warnings` first, then the notices, then, only for Home Assistant's owner (or the Devices page's `users`), low batteries (the "battery low" sensors that Battery Notes makes) and devices the dashboard uses that have been unavailable for `offline_hours`. The owner's chips carry a small person. Chips that don't fit give way to a "+N more" chip, which opens the whole list; tap a battery or offline chip for its list. With nothing to show, the card says "Nothing needs attention" and keeps its place. While music plays it shares the card: the song, the speaker, Pause and Next, on the right; with nothing else to show, the music has the whole card. A tap on the music anywhere but its buttons opens the Music page. `start` is accepted but not shown.

A tile whose device has been unavailable for `offline_hours` shows only to the owner, as "Offline since" its day; others don't see it.

The house picture shows the sky, the house and the advice. Tap it for Energy. Home's picture has no energy lines, inverter or battery; those are on the Energy page.

When the doorbell rings or a person is seen at the door, the front door picture fills Home for `door_alert_seconds` (60), with a Close button. By default this follows the doorbell (visitor) and person sensors in the Cameras page's `detect` list for Home's `camera`; `door_alert` gives other sensors, or `false` turns it off. It only happens while Home is open. The door's sound is off, and comes on for the same time only when the doorbell is pressed (not for a person); Close ends it.

The calendar card lists events from today and the next 6 days, as many as fit.

**Inside** shows each room's temperature on its floor's plan. A room's `plan` is either a box (left, top, width and height, in % of the `view`) or, for a room that isn't a rectangle, a list of its corners, each `[x, y]` in % of the `view`. `view` is the part of the picture to show (left, top, width and height, in % of the picture; the whole picture if left out). Rooms without a `plan`, or a floor without a picture, show as a plain list. A room's temperature comes from its own `temperature` sensor only: a room without one, or with one reading 0, shows no temperature and no outline. Each room's outline says how it sits against the `comfort` band (20 to 24 degrees unless set): a thin, faint green inside it (on target), then orange above it and blue below it, a little darker and thicker the further out, strongest from 4 degrees out. A room with any of its `lights` on is marked. A room with a motion sensor has a purple dot for `movement_minutes` after it saw movement: its own `motion` sensor (one or a list), else the Cameras page's `motion` room with the same name. `movement: false` turns the dots off. A room with a `humidity` sensor shows Humid or Dry under its temperature when the humidity is outside `humidity_range`. Tap a room for the Air con page, hold it for the temperature history.

**Notices** sit in Needs attention while their entity is on. Tap once and it asks to clear it, tap again to turn the entity off, and Undo turns it back on for 10 seconds. A notice can have an `icon`: `robot_vacuum` or `bin` (drawn by the card), or any Home Assistant icon such as `mdi:robot-vacuum`. **People** have a card of their own under the front door, each with their picture from the person entity and where they are (Home, a zone name, or Out). Tap a person for their details.

The air con card has a power button at the top right for the air con itself, and the whole card has a green outline while the air con runs. Its bottom row is a Smart AC box with its state (In control, Paused until, or Off) and its own Pause or Resume button. The box has a green outline while Smart AC is in control and amber while it is paused. Tap its words for Smart AC thinking.

### Weather
Works with no settings of its own: it uses the Home `weather` (now) and `forecast` (daily), and takes the hourly forecast from whichever of them offers one, and its side button shows the temperature now. Tap the weather on Home to open it. Everything below is optional.
```yaml
  weather:
    place: Example                        # the name above Now; otherwise the weather entity's name
    hourly: weather.example_hourly        # only if the hourly forecast is on another entity; otherwise found by itself
    hot_day: 35                           # temperatures this high are orange (default: Home's)
    rain_today: sensor.example_rain_since_9am
    rain_today_name: Rain since 9 am
    chips:                                # small coloured labels under Now; each hides while unknown
      - { entity: sensor.example_uv_index, kind: uv }            # a number or a word such as "extreme"
      - { entity: sensor.example_fire_danger, kind: fire }       # Moderate, High, Extreme or Catastrophic
      - { entity: sensor.example_warnings, kind: warnings }      # a count of warnings
      - { entity: sensor.example_pollen, name: Pollen }          # kind: text, the name then the state
    radar: camera.example_radar           # any camera or image entity with a picture, or another card:
    # radar: { type: custom:weather-radar-card, zoom_level: 8 }   # that card's own settings; it fills the panel
    radar_minutes: 5                      # how often a radar picture is fetched while it shows
    rain_chance: 30                       # a day this likely to rain (or with 1 mm or more) counts as wet
```
**Now** has the temperature, feels like, wind and its direction, gusts, humidity, rain today (or UV, or dew point), sunrise and sunset. Tap a figure or a chip for its history.

**Hours** charts the next 24 hours: temperature as a line, rain chance as bars. Tap a day below to see that day's hours, as far as the hourly forecast reaches.

**7 days** puts every day's low and high on one scale, with the rain chance and amount under each. The line above the days gives the forecast's own words for the picked day.

**Rain radar** sits beside the days when today has any chance of rain (above 0%, or any rain forecast). Otherwise it folds into a slim Radar button at the side, so the days get the room; tap it to slide the radar out. Tap a radar picture to open it in Home Assistant; a radar card works as it does on any dashboard. After the screen has been idle it goes back to showing or folding by the forecast.

**Weather station** (optional): a Station button on Now opens every weather reading you list, side by side from each source, today's forecast details, and charts of the last 24 hours (temperature, humidity, wind, pressure, rain today and dew point, one coloured line for each source). On the phone it's a card under Now and opens as a page of its own. Tap a reading or a chart for its history.
```yaml
  weather:
    station:
      sources:                            # each a name and any of its sensors, or a weather entity
        - name: Local weather
          note: Netatmo                   # small, under the name
          temperature: sensor.example_temperature
          humidity: sensor.example_humidity
          pressure: sensor.example_pressure
          wind: sensor.example_wind_speed
          rain_today: sensor.example_rain_today
          rain: sensor.example_rain       # also: feels_like, dew_point, gust, wind_direction, uv, cloud
        - { name: Forecast, weather: weather.example }   # reads the weather entity's own figures
      today:                              # all optional
        text: sensor.example_extended_text_0
        high: sensor.example_temp_max_0
        low: sensor.example_temp_min_0
        uv: sensor.example_uv_category_0
        uv_from: sensor.example_uv_start_time_0
        uv_to: sensor.example_uv_end_time_0
        fire: sensor.example_fire_danger_0
        rain_chance: sensor.example_rain_chance_0
        rain_amount: sensor.example_rain_amount_range_0
        warnings: sensor.example_warnings
```

### Calendar
The page works with no extra settings: it uses the calendar from its `status`, the `people` colours and the Home `forecast`. Rows follow the order of `people`.
```yaml
  calendar:
    status: { type: next_event, entity: calendar.example }
    where: { Alex: person.alex }          # optional: Home, Out or the zone under each name
    holidays: { entity: calendar.holidays, region: Example State }   # optional
```
**Timeline** shows the next 36 hours with a column per person, whether each is free, and a line at the time now. Hours from 11 pm to 6 am are squeezed. Free and busy come from timed events only.

Events with no name, and holidays, show as a small chip under the day heading ("1 other"); tap it to list them. **Later** (the next events after this week) is a tab on the right, folded away until tapped. Text on a person's colour turns white when the colour is dark. Tap a day or an event to read it in full. Month shows four weeks from this Monday.

### Air con
Works with no settings of its own: it uses the Home `aircon`, `rooms`, `plans` and `comfort`, and the Home `weather` for the outside temperature. Tap a room on Home, or the side button, to open it. Everything below is optional, and replaces the Home setting of the same name.
```yaml
  aircon:
    status: { type: value, entity: sensor.example_temperature, unit: "°" }
    temperature: sensor.example_house     # the reading beside the target
    outside: sensor.example_outside       # or a weather entity
    timer: timer.example_ac_off           # Turn off: starts this timer; an automation of your own turns the air con off when it finishes
    smart:                                # as Home's, and optionally:
      enabled: input_boolean.example
      paused_until: input_datetime.example
      pause: { action: script.pause }
      resume: { action: script.resume }
      control: sensor.example_control     # damper_holds: [{ zone, until }] shows "Yours until" on a room
      plan: sensor.example_plan           # plan: { mode, setpoint, reason }, energy: { tier, proj_pct, proj_at }
      log: sensor.example_log             # thinking, did, you: lists of { at, text }; with plan, opens Smart AC thinking
    groups:                               # bars that set every room in a group
      - { name: Upstairs, entity: cover.example_upstairs }
      - { name: Garage, entity: cover.example_garage, floor: down }   # floor: only if it can't be told from the group's dampers
```
Rooms take four more settings for this page: `smart_name`, when the automatic control calls the room something else, `smart: false`, for a room it never touches, `tile: wide`, `tile: left` or `tile: right`, for a room tile that takes a whole row or sits in that column, and `fan`, for a ceiling fan:
```yaml
      fan:
        speed: input_number.example_fan_speed     # the fan's speed, 0 to 6
        room: master                              # sent to script.smart_ac_set_fan as its room
        manual: input_boolean.example_fan_manual  # optional: turned on when you set the fan here, so Smart AC leaves it alone
        power: input_boolean.example_fan          # optional: when the fan has its own on/off
        max: 6                                    # optional
        set: { action: script.example_fan }       # optional: your own script instead; it gets the speed as `speed`
```

**Air con** has the target with − and +, the mode and fan buttons, the off timer and the Smart AC box. Any change here pauses Smart AC first, as on Home. The box has a switch that turns Smart AC off or back on altogether (its `enabled` entity) and a ? button for Smart AC thinking, and says what Smart AC would do and why, with Pause or Hand back now.

**Who changed it**: with `smart.log`, the Air con page says who last changed the air con ("Turned off by Sam, 9:41 pm"). Names come from log lines written as `Changed by NAME: AC off (was cool 23°, fan low).` (also `NAME: Office damper 20% (was 60%).`, `Grace ceiling fan speed 4 (was 2).`, `Smart AC paused until 9:00 PM.`), which an automation in Home Assistant writes from the login that made the change. In the list they replace the nameless lines about the same change.

**Turning it off at night**: when the plan sensor has a `night` part, turning the air con off from the dashboard at night asks whether to leave it off until morning (windows open) or only pause for 2 hours, and the Smart AC box offers **Windows are shut** while the automation is holding off because it is cooler outside. The times and the scripts to run come from `plan.night` (`on`, `until`, `outside`, `bedroom`, `windows`, `windows_hold`, `safety_limit`, `off_action`, `pause_action`, `shut_action`); without it nothing changes.

**Smart AC thinking** is a sheet over any page, opened from Why in the Smart AC box, the Smart AC label on Home's air con card or the energy advice sheet. Left: what Smart AC wants now and why (house against target, room vote, energy, outside, holds, practice mode, the energy advice). Right: today's house temperature, battery and air con running, and what it planned, did and saw changed by hand, back to midnight, with All, Plans, Smart and By hand. Earlier entries come from Home Assistant's history of `smart.log`; it needs `smart.plan` or `smart.log` (under the Air con page's `smart` or Home's `aircon.smart`).

**Downstairs** and **Upstairs** each have their own card beside the Air con card, with the floor's plan, its room tiles and its groups. Both plans are the same height. Rooms whose zone is off are dashed on the plan (rooms with no sensor have no outline); tap a room to find its tile. Tiles sit two to a row, left to right as the rooms sit on the plan, unless a room's `tile` says otherwise. A group sits on the floor most of its dampers are on.

**Room tiles**, one per room with a zone or damper, show its temperature (tap for history; blank with no sensor) and a bar for its damper (drag or tap, in 5% steps; sent when you let go). The bar also turns the room on and off: 0% turns its zone off, anything above turns it back on. A room with a `fan` has its fan speed between − and + (Off, then 1 to 6; − at Off and + at the top do nothing, and quick taps send one change); it says "Fan set by you" while the `manual` flag is on. On the tablet's floor plans, on Home and on Air con, a room whose fan is on shows a fan and its speed in its top left corner. Changing a damper never pauses Smart AC; a room it has handed to you says "Yours until".

### Cameras
Every camera plays live at once, each at its own shape and never cropped: the page reads each camera's shape from its picture and lays them out in rows that fill the space. Tap a camera for full screen (‹ and › step through, Close goes back); the other cameras stop while it is open.
```yaml
  cameras:
    cameras:
      - name: Front door                  # used in the movement list and the side button
        entity: camera.example_door
        detect: [binary_sensor.example_door_person, binary_sensor.example_door_motion]
      - name: Driveway
        entity: camera.example_driveway
        floodlight: light.example_driveway_floodlight
        detect:
          - binary_sensor.example_driveway_vehicle
          - { entity: binary_sensor.example_driveway_crossing, name: Line crossed }   # names it yourself
        card: { type: custom:webrtc-camera, entity: camera.example_driveway }       # optional: another card for the video
    door:                                 # optional: a button in the header, any tile; it always takes two taps
      name: Garage door
      confirm: true
      tap: { action: cover.close_cover, target: { entity_id: cover.example } }
    alarm: alarm_control_panel.example    # optional: Home, Away, Night and Disarm in the header
    camera_seconds: 10                    # stills until the live video is up
```
Each camera's video is the WebRTC Camera card when Home Assistant has it, otherwise Home Assistant's own picture card in live view (`player: webrtc` or `player: home-assistant` under cameras picks one), laid over stills. The stills keep refreshing until the video is seen moving, and come back if it stalls; a stalled card is made again after 30 seconds; `live: false` keeps stills only, and `shape` (width / height, such as 1.78) gives its shape until the first picture arrives.

**Floodlight** is a bulb button in the top right of each camera that has one (yellow while on), and a bigger one in full screen. The **latest detection** sits in the top left of each camera, in yellow for its first 5 minutes.

**Movement** is a tab at the side: tap it to slide out today's detections, newest first, from Home Assistant's history of the `detect` sensors. A detection is called Person, Vehicle, Animal, Doorbell, Parcel or Movement from its entity ID or name; when a camera's movement and person sensors fire together, only Person shows. Tap a line to open that camera.

**Alarm**: arming sends `alarm_arm_home`, `_away` or `_night`; Disarm asks for a second tap. If the alarm needs a code, Disarm opens Home Assistant's own window with its keypad. Hold the alarm state for its history.

**Motion** (optional): while the alarm is armed, the floor plans sit beside the cameras (at the top of the page on a phone), with each room that has a motion sensor marked: red, pulsing, while it sees movement, then amber for `recent` minutes after (10 unless set), fading as it gets older, with the time on the room. The line by the title says which rooms have movement now, or the latest movement, or Quiet. A room whose sensors can't be read is dashed. Tap a room for its sensor's history. Disarmed, the plans go and the cameras take the space back; `show: always` keeps them.
```yaml
    motion:
      show: armed                         # or always
      alarm: alarm_control_panel.example  # optional: the alarm to follow; else the page's alarm, else its alarm status line
      recent: 10                          # minutes a room stays amber
      plans:                              # optional: each floor's picture and view; anything left out comes from Home's plans
        down: { view: [9, 11, 80, 73] }
        up: { width: 58 }                 # draw this floor at 58% of the card's width, to match the other floor's scale
      down:
        - { name: Hallway, entity: binary_sensor.example_hallway_motion, plan: [42, 47, 45, 11] }
        - { name: Living, entity: [binary_sensor.example_a, binary_sensor.example_b], plan: [[9, 2], [37, 2], [37, 60], [2, 60], [2, 26], [9, 26]] }
      up:
        - { name: Bedroom, entity: binary_sensor.example_bedroom_motion, plan: [45, 57, 37, 41] }
```
A room's `plan` works as on Home (a box, or a list of corners, in % of the view); `entity` is one sensor or a list (the room counts as moving while any is on).

The side button shows the camera and time of the latest movement today (or Quiet) unless the page has a `status` of its own, such as `{ type: alarm, entity: alarm_control_panel.example }`.

### Energy
Uses the power sensors, pictures and weather from the Home settings. **Play day** replays the day from Home Assistant's 5-minute statistics, so the Home power sensors and battery level need a state class. On the house picture the dots move at a speed set by the power on each line (faster for more kW), the lines meet in the middle of the garage door (solar from above, house to the left, battery to the right through the inverter, grid down and under the driveway to the street), and the battery stands on the ground under the inverter. Its five white sections each stand for 20% and take on a soft wash as it charges (green from 50%, amber from 20%, red below), with the light strip in the same colour. Tap the battery for its history. Under each label on the house picture is today's total so far, small: solar (`solar_today`), house (`today.house`), grid bought and sold (`today.bought`, `today.sold`, in whole kWh as IN and OUT, each shown only when above zero; also in the Grid box on the phone) and battery in and out (`charged_today`, `discharged_today`); they hide while **Play day** runs. Everything below is optional.
```yaml
  energy:
    status: { type: power, entity: sensor.a, battery: sensor.g }
    solar_today: sensor.example_solar_today
    forecast: [sensor.forecast_today, sensor.forecast_tomorrow]   # Solcast, up to 7 days, today first
    arrays: [{ name: East, entity: sensor.example_east, power: sensor.example_mppt1_power }]   # power optional, in W or kW
    battery_kwh: 20                       # needed for the Battery tab and the forecast lines
    reserve_kwh: 2                        # the forecast stops discharging here
    standby_kw: 0.1                       # what the inverter itself uses
    charged_today: sensor.example_in
    discharged_today: sensor.example_out
    today:                                # optional: more of today's totals, shown small under the house picture's labels
      house: sensor.example_house_today
      bought: sensor.example_grid_import_today
      sold: sensor.example_grid_export_today
    margin: sensor.example_margin         # used only without the advice sensor's margin_kwh
    health: sensor.example_health
    prices: { now: sensor.general_price, forecast: sensor.general_forecast, feed_in: sensor.feed_in_forecast, retailer: Example, buy: 45, sell: 1 }   # Amber sensors; rates in cents
```
The tabs:
- **Solar**: power now beside today's total, today's total as a bar inside the day's forecast with a mark where the forecast says it should be by now, and how far ahead or behind that is. The next six days are a bar chart, tomorrow's bar widest and each later day narrower, coloured green over 40 kWh, yellow 20 to 40 and orange under 20, with dashed lines at 20 and 40. **Arrays** opens each array's power now and a chart of today; an array with a `power` sensor, or a reading in W, shows kW; otherwise its own reading. Arrays without recorded statistics are drawn from their state history.
- **Battery**: the margin above the reserve (the advice sensor's `margin_kwh` when there is one, else `margin`) beside the charge now. The chart shows the actual level solid and the forecast dotted (the advice sensor's `forecast` series when it has one, else the card's own), up to the advice's `takeover_at` or 8 am, with lines at 20, 40, 60 and 80%, the reserve shaded and the margin as a band above it. **Past 24 h** shows the whole last day.
- **Use**: house power now and today's use, today as a smooth half-hourly curve with the last 7 days' average dashed and yesterday faint behind it, and each of the last six days. (`devices` is no longer shown.)
- **Prices** (a button beside the tabs): buy and feed-in prices (`per_kwh`) for the next 24 hours with the solar forecast behind them, and the retailer's flat rates.

Dotted lines are a forecast. When the advice sensor has a `forecast` series, the battery, and the house and solar figures it gives, come from it, so the chart, **Play day** and the Battery tab agree. Otherwise solar is from the `detailedForecast` attribute, house use from the average of the last 7 days at that time, and the battery worked out from both. House use in kWh is added up from the recorded power.

### Energy advice
One sensor in Home Assistant says what to do with energy now; the card only shows it. Set at the top level, beside `pages`, as it shows on both Home (under the date) and Energy (above the tabs, with the reason). Tap it for the detail; hold it for the sensor's history.
```yaml
advice:
  entity: sensor.example_energy_advice
  battery: sensor.example_battery_level   # optional: the Home energy battery
  battery_kwh: 20                         # optional: the Energy battery_kwh; needed for the reserve mark
  states:                                 # label and colour for each state; colour green, neutral, amber, red or any CSS colour
    use_freely: { label: Use freely, colour: green }
    on_track: { label: On track, colour: neutral }
    go_easy: { label: Go easy, colour: amber }
    on_grid: { label: On grid, colour: red }
```
A state not listed shows the sensor's `title` attribute in neutral. The detail uses whichever of these attributes the sensor has, and leaves out the rest: `reason`, `forecast` (a list of `{ at, pct, load, solar, with_ac_pct }`, every half-hour from now; `at` is the end of the half-hour, `load` and `solar` are kW, and only `at` and `pct` are needed), `later` (the same again for the rest of the day after `forecast` ends), `spare_kwh`, `margin_kwh`, `with_ac_margin_kwh`, `lowest_pct`, `with_ac_lowest_pct`, `lowest_at`, `takeover_at`, `full_at`, `grid_kwh`, `with_ac_grid_kwh`, `grid_from`, `buy_price` and `sell_price` (in dollars), `tariff`, `reserve_kwh` and `updated`. Times are ISO dates. Every figure in it opens the advice sensor's history, and the battery bar the battery's.

### Lights
With `front` or `groups`, the Lights page replaces the plain tiles. The house picture and weather come from the Home settings.
```yaml
  lights:
    status: { type: count_on, entities: [light.example_one] }
    front:                                # all optional
      left_up: light.a                    # pillar colours cross: left up with right down
      left_down: light.b
      right_up: light.c
      right_down: light.d
      strip: light.e
      plants: switch.f
    groups:
      - name: Bedroom
        tiles:                            # tiles, as above
          - { name: Ceiling, entity: input_boolean.g, assumed: true }   # can't report back
          - { name: Fan light, entity: input_boolean.h, all_off: false } # left alone by All off
```
All off takes two taps. It turns off the front lights and every room tile that is on, except tiles with `all_off: false` or `confirm`.

### Music
Now playing and Up next on the left; Play on and the library on the right. Music plays on one of two sides at a time: **Music Assistant** speakers (tick any mix) or the **Echos** through Spotify (one Echo, or one group saved in the Alexa app). The side that plays grows and the other fades; picking a speaker on the faded side asks first, then stops the music there and starts it again on the new side.
```yaml
  music:
    status: { type: playing, entities: [media_player.example_soundbar] }
    assistant:
      config_entry: 01ABC...              # Music Assistant's entry ID; found by itself if the tablet's user is an admin
      speakers:
        - { name: Soundbar, note: Living room, entity: media_player.example_soundbar }
        - { name: Kitchen, entity: media_player.example_kitchen }
    echos:
      spotify: media_player.spotify       # Spotify plays on the Echos through Spotify Connect
      all: { name: Everywhere, source: Everywhere }    # optional: a bar across the top
      groups:
        - name: Upstairs
          source: Upstairs                # the name in Spotify's list of devices; defaults to the name
          echos:
            - { name: Bedroom, entity: media_player.example_bedroom_echo }
            - { name: Study, entity: media_player.example_study_echo, source: "Office" }
    pinned: [Morning, Dinner party]       # playlist names, shown as tiles under the search box
```
**Music Assistant:** ticked speakers are joined to the first one, or a Music Assistant group with exactly those speakers plays instead. While playing, ticking or unticking a speaker joins or leaves it mid-song.

**Echos:** every bar and Echo is a button and only one is lit. The page wakes Spotify on that Echo or group (`select_source`), then plays by Spotify's ID. While playing, picking another Echo moves the music with no gap. Spotify can only play on one Echo or a group saved in the Alexa app, so save any other mix as a group there and add it here. Playlists that only exist in Music Assistant can't play on the Echos.

**Library:** your Music Assistant playlists (recently played and all), and search across songs, artists, albums and playlists. Shuffle applies when a playlist starts. A playlist that can't play on the Echos says **Not on Echos** on its cover, and fades while the Echos are picked: it has to be a Spotify playlist in Music Assistant, or have the same name as one of your Spotify playlists.

**Up next:** on Music Assistant, the next song, then the playlist's songs in order; on the Echos, the playlist's songs in order, as Spotify doesn't share its queue. The corner button on Now playing opens full screen.

### Devices
A page for the person who looks after the house: the IT cupboard and how much energy each plug-in appliance uses. It shows only for the people in `users` (by name or user ID), or, without it, only for Home Assistant's owner; It has no side button: hold the Auto/Light/Dark button and choose **Devices** in Options (on the phone too). Everyone else never sees it there.
```yaml
  devices:
    users: [Alex]
    it:                                   # each now, with the last 24 hours on a chart
      - { name: Pi processor, entity: sensor.system_monitor_processor_use, warn: 80 }   # orange from this level
      - { name: Pi temperature, entity: sensor.system_monitor_processor_temperature, warn: 70 }
      - { name: Pi memory, entity: sensor.system_monitor_memory_usage, warn: 85 }
    appliances:                           # a power sensor (W) and an energy meter that counts up (kWh)
      - { name: Desk, power: sensor.example_plug_power, energy: sensor.example_plug_energy }
```
**Appliance energy** lists every appliance with its power now, today's energy as a bar (all on one scale) and the last 7 days as small columns with their total, most used today first. Today's figure comes from Home Assistant's long-term statistics plus the meter's count since the last full hour.

### Phone

On a screen narrower than 700 pixels the card shows the phone layout: one column of short cards that open with a tap, and Home, Air con, Cameras, Energy and More along the bottom. It uses the same settings as the tablet; nothing needs adding. On Energy, lines run from Solar and Battery down to Home and Grid, with dots that move slowly in the direction the power goes. The House tile shows today's use (`energy: today: house`) while the air con is off, and Home's weather card shows Humid or Dry as on the tablet. Home starts with Needs attention (notices, water leaks and weather warnings) whenever it has something to show. Low batteries and devices offline for a day go in a card of their own, Devices to check, at the very bottom of Home, shown only to the owner. Smart AC thinking opens as a page of its own on the phone, and is the last card on Energy; the weather station is the last card on Weather. It opens with Back at the top: what Smart AC wants and why, then today's chart and what happened, in one column. To pick the layout on one device, hold the Auto/Light/Dark button and press **Layout** (Auto, Phone or Tablet).

The chip at the top says **Home** or **Away**. Away means Home Assistant was opened through Nabu Casa, or through any address that isn't on the home network (a `.local` name, a private IP address, or a name with no dot counts as home). When away, Home starts with the alarm (if `cameras: alarm:` is set) and a list of cameras; Music is left off Home and can't be opened; camera pictures refresh every 30 seconds and one camera plays live at a time. In the Home Assistant app, set your home Wi-Fi name and internal URL so it uses the home address when you're home.

```yaml
phone:
  width: 700               # optional: narrower than this shows the phone layout; 0 means never
  home_hosts: [ha.example.com]   # optional: addresses that count as home
  away_hosts: [192.168.1.2]      # optional: addresses that count as away
  away_camera_seconds: 30  # optional
```

## Development
`npm run build` joins `src/` into `dist/tablet-dashboard.js`. `npm test` checks it in Chrome against a pretend Home Assistant (needs Python and Playwright). Change the version in `package.json`, build, and push to main: the release is published automatically.

The Barlow font is included under the SIL Open Font License 1.1 (`assets/Barlow-OFL.txt`).
