# Tablet Dashboard

A full-screen Home Assistant dashboard for a wall tablet, built as one custom card. Work in progress: 0.1.0 has the side buttons, light/dark/auto and settings. The pages are placeholders.

This repository holds generic code only. Entities, names and actions go in the card's settings in Home Assistant.

## Install
1. Settings > Marketplace > **Add from link**, and paste this repository's address. Needs Home Assistant 2026.11 or later and a connected GitHub account.
2. Download **Tablet Dashboard** and reload the browser.
3. Add a new dashboard with one view of type **Panel (single card)**, then add a **Manual** card with the settings below.

The card covers the Home Assistant menu. To get back to it, hold the Auto/Light/Dark button, then choose **Show Home Assistant menu**. Full screen returns after 5 minutes.

## Settings
```yaml
type: custom:tablet-dashboard
theme: auto          # auto, light or dark. Auto is dark after sunset
idle_minutes: 5      # return to Home after this long without a touch; 0 = never
sun: sun.sun
pages:
  home:
    status: { type: clock }
  calendar:
    status: { type: next_event, entity: calendar.example }
  aircon:
    status: { type: value, entity: sensor.example_temperature, decimals: 1, unit: "°" }
  cameras:
    status: { type: alarm, entity: alarm_control_panel.example }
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

## Development
`npm run build` joins `src/` into `dist/tablet-dashboard.js`. `npm test` checks it in Chrome against a pretend Home Assistant (needs Python and Playwright). Change the version in `package.json`, build, and push to main: the release is published automatically.

The Barlow font is included under the SIL Open Font License 1.1 (`assets/Barlow-OFL.txt`).
