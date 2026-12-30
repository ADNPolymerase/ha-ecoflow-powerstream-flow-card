<p align="center">
  <img src="https://brands.home-assistant.io/ecoflow_cloud/logo.png" alt="EcoFlow" height="80">
</p>

# EcoFlow PowerStream Flow Card

<a href="https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/blob/main/README.fr.md"><img src="https://raw.githubusercontent.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/main/docs/lang-fr.svg" alt="Lire en français" height="60"></a>

[![hacs_badge](https://img.shields.io/badge/HACS-Default-blue.svg)](https://github.com/hacs/default)
[![GitHub Release](https://img.shields.io/github/v/release/ADNPolymerase/ha-ecoflow-powerstream-flow-card?sort=semver)](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/releases)
[![HACS Action](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/actions/workflows/hacs.yml)
[![Tests](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/actions/workflows/test.yml/badge.svg)](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/actions/workflows/test.yml)
[![HA Version](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-blue.svg)](https://www.home-assistant.io)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/blob/main/LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow.svg?logo=buy-me-a-coffee)](https://buymeacoffee.com/adnpolymerase)

<a href="https://buymeacoffee.com/adnpolymerase" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-orange.png" alt="Buy Me A Coffee" height="60"></a>
<a href="https://adnpolymerase.github.io/HA/" target="_blank"><img src="https://raw.githubusercontent.com/ADNPolymerase/HA/main/assets/site-button.svg" alt="Link to my github.io for my other projects" height="60"></a>

Multilingual (6 languages: EN, FR, DE, ES, IT, NL — auto-detected from Home Assistant).

An animated power-flow card for a **PowerStream + EcoFlow battery** chain, drawn the way that
chain is actually wired — not as a house with a meter.

![EcoFlow PowerStream Flow Card](https://raw.githubusercontent.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/main/docs/screenshot.png)

## Why another flow card

Every power-flow card starts from the same picture: `grid ↔ inverter ↔ battery ↔ home`, with a
house-consumption sensor and a bidirectional meter. A plug-in balcony setup has neither. The
PowerStream injects **behind** the meter, so there is nothing to measure, and the battery is
charged **by the inverter's own MPPT**, not by the grid through it.

This card draws the real topology instead:

```
  ☀ Solar ──────→ [PowerStream] ──────→ 🏠 Home (injected)
                        ↕
  ⚡ Grid  ──────→ [ Battery  ] ──────→ 🔌 Outputs
```

Two rows, five flows, and only one of them is bidirectional — the link between the inverter and
the battery. No sensor you do not have is required.

### And with a STREAM

A STREAM is not a PowerStream: inverter **and** battery live in the same box, it recharges from the
wall socket, and a second station can be AC-coupled to it through a microinverter plugged into one
of its own sockets. The same two rows still hold, provided the inverter node carries its own charge:

```
  ☀ Solar ─────→ [STREAM Ultra 64 %] ←───→ 🏠 Home / mains
                           ↑
                    [ PowerStream ]
                           ↑
  ⚡ Grid  ─────→ [  Station 68 %   ] ────→ 🔌 Outputs
```

`inverter_device: stream_ultra` draws the box and shows its charge on it. The link to the house
becomes bidirectional as soon as the output sensor is signed: negative means the mains is feeding
the inverter, and the arrow turns round.

## Features

- **The real chain, not a template**: solar strings → inverter → home on the top row, grid charge →
  battery → the station's own AC/USB/DC outputs on the bottom row.
- **One signed sensor drives the battery link**: negative charges the battery, positive feeds the
  inverter, and the arrow flips direction and colour with it. `battery_invert: true` if your
  integration signs it the other way round.
- **The devices, drawn**: the PowerStream as its aluminium slab with a **status LED that follows
  the manual's colour code**, and the power station with the live state of charge on its own
  display. Original SVG — it follows the theme and scales to any width. `device_style: icon` swaps
  both for plain icons.
- **Direction is never ambiguous**: the flow itself is made of arrowheads travelling along the line,
  each rotated to follow it. A still screenshot — or a browser with `prefers-reduced-motion`, which
  freezes them in place — reads exactly like the animation. `flow_style: dashes` restores the
  classic moving dashes, with a single arrowhead at the receiving end to keep direction readable.
- **Animation carries the magnitude**: dash speed scales with power against `rated_power`, so a
  quick glance tells you 80 W from 700 W. Honours `prefers-reduced-motion`.
- **Household loads**: list your metered plugs in `home_consumers` and they appear as chips off the
  home node, each with its own branch. The branch only animates while the inverter is actually
  injecting — a load running on grid power still shows its watts, on a static connector, because
  claiming the injection feeds it would be a lie.
- **Inverter headroom**: the icon-mode inverter node shows the share of the rated ceiling used, not
  a third copy of the number already on the arrow and the home node.
- **Level and state are separate**: the ring (or the display) is coloured by state of charge —
  red, amber, green — while the node itself follows charging / discharging / idle. A full battery
  sitting idle does not read as "inactive".
- **Inactive branches dim** instead of disappearing, so the layout never jumps.
- **Outputs, summed**: list the station's output sensors and the card adds them up. Beware the
  vendor's own "total out" sensor — on a DELTA Pro it *includes* the discharge to the PowerStream
  and would double-count.
- **Auto-detection**: the editor finds the PowerStream and station sensors by name and offers one
  button to fill everything in.
- Native HA editor (entity pickers) + full YAML control.

Works with any integration that exposes the sensors — written against
[tolwi/hassio-ecoflow-cloud](https://github.com/tolwi/hassio-ecoflow-cloud).

The drawn power station follows the DELTA design language (silver top cap and handle, display,
2×2 socket panel). It stands in for the whole DELTA family rather than matching one model exactly;
use `device_style: icon` if you would rather not have a drawing that is not your unit.

## Installation (HACS)

Available directly in HACS, no custom repository needed.

1. Open **HACS**, search for **EcoFlow PowerStream Flow Card** and install it
2. Hard-refresh your browser (Ctrl+Shift+R / Cmd+Shift+R)

If the search finds nothing, HACS has not refreshed its list yet. Add it as a custom repository: HACS → three dots → **Custom repositories** → add `https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card` with category **Dashboard**.

Manual alternative: copy `ecoflow-powerstream-flow-card.js` from the [latest release](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/releases) to `config/www/`, then add `/local/ecoflow-powerstream-flow-card.js` as a JavaScript-module resource.

## Usage

Add the card from the dashboard UI (search "EcoFlow") — the sensors are auto-detected and the
editor offers to fill in anything missing. Or in YAML:

```yaml
type: custom:ecoflow-powerstream-flow-card
solar_entity: sensor.powerstream_solar_total
solar_1_entity: sensor.powerstream_solar_1_watts
solar_2_entity: sensor.powerstream_solar_2_watts
inverter_entity: sensor.powerstream_inverter_output_watts
battery_power_entity: sensor.powerstream_battery_input_watts
soc_entity: sensor.delta_pro_battery_level
grid_entity: sensor.delta_pro_ac_in_power
smart_plug_entity: sensor.powerstream_smart_plug_loads
output_entities:
  - sensor.delta_pro_ac_out_power
  - sensor.delta_pro_dc_out_power
home_consumers:
  - sensor.workshop_fridge_power
rated_power: 800
```

For a STREAM chain, with the panels on the STREAM and a second station AC-coupled to it:

```yaml
type: custom:ecoflow-powerstream-flow-card
inverter_device: stream_ultra
solar_entity: sensor.stream_ultra_power_pv_sum
inverter_entity: sensor.stream_ultra_power_ac
inverter_soc_entity: sensor.stream_ultra_power_battery_soc
inverter_battery_power_entity: sensor.stream_ultra_power_battery
inverter_energy_entity: sensor.stream_ultra_stored_energy
solar_1_entity: sensor.stream_ultra_power_pv_1
solar_2_entity: sensor.stream_ultra_power_pv_2
solar_3_entity: sensor.stream_ultra_power_pv_3
solar_4_entity: sensor.stream_ultra_power_pv_4
battery_power_entity: sensor.powerstream_battery_input_watts
battery_through_entity: sensor.powerstream_inverter_output_watts
soc_entity: sensor.delta_pro_battery_level
grid_entity: sensor.delta_pro_ac_in_power
rated_power: 800
```


| Option | Default | Description |
|---|---|---|
| `solar_entity` | auto | Total solar power into the inverter's MPPT |
| `solar_1_entity` / `solar_2_entity` | auto | Per-string power, shown under the solar node |
| `solar_3_entity` / `solar_4_entity` | auto | The third and fourth MPPT of a STREAM Ultra. A string that reports nothing is left out instead of printing a dash, so all four can be declared before the panels are wired |
| `inverter_entity` | auto | Inverter output injected into the home |
| `rated_power` | `800` | Inverter ceiling in W — scales the animation and the headroom figure |
| `inverter_device` | `powerstream` | Drawing for the inverter node: `powerstream`, `stream_ultra` or `icon` |
| `inverter_invert` | `false` | Reverse the sign of `inverter_entity` |
| `inverter_soc_entity` | auto | Charge of the battery built into the inverter: a STREAM has one, a PowerStream does not |
| `inverter_battery_power_entity` | auto | **Signed** power of that built-in battery: positive = charging |
| `inverter_battery_invert` | `false` | Reverse that sign convention |
| `inverter_energy_entity` | auto | Energy stored in the built-in battery, appended to the inverter subtitle |
| `house_grid_entity` | — | Whole-house meter, **signed**: positive = imported, negative = exported |
| `house_grid_invert` | `false` | Reverse that sign convention |
| `battery_power_entity` | auto | **Signed** battery power: negative = charging, positive = discharging |
| `battery_invert` | `false` | Reverse that sign convention |
| `battery_through_name` | `PowerStream` | Name of the microinverter the second battery passes through to reach the inverter |
| `battery_through_entity` | auto | Its AC output power. As soon as either key is set, the vertical link is cut in two |
| `soc_entity` | auto | Battery state of charge (%) |
| `grid_entity` | auto | AC charging power drawn from the grid |
| `home_consumers` | — | Metered household loads, as chips off the home node (max 6). Entity ids, or `{entity, name}` |
| `smart_plug_entity` | auto | Smart Plug loads — drives the breathing-green LED state |
| `output_entities` | auto | Output sensors, summed for the outputs node |
| `outputs_entity` | — | A single pre-summed sensor instead of the list above |
| `flow_style` | `arrows` | `arrows` for travelling arrowheads, `dashes` for moving dashes |
| `device_style` | `device` | `device` draws the units, `icon` uses plain icons |
| `animate` | `true` | Animate the flows |
| `show_strings` | `true` | List each string under the solar node |
| `dim_inactive` | `true` | Dim branches carrying no power |
| `clickable` | `true` | Open more-info when a node is tapped |
| `decimals` | `0` | Decimals on watt values |
| `title` | — | Card header |
| `language` | `auto` | `auto`, `en`, `fr`, `de`, `es`, `it`, `nl` |

## Status LED

The drawn PowerStream reproduces the colour code from the
[PowerStream user manual](https://websiteoss.ecoflow.com/cms/upload/2023/6/9/EcoFlow%20PowerStream%20Microinverter%20User%20Manual%20V1.1%20(EN)_1686293304065.pdf),
for the states Home Assistant can actually see:

| LED | Meaning | Derived from |
|---|---|---|
| 🟢 Green, breathing | AC output, power fed to Smart Plug(s) | `inverter_entity` > 0 and `smart_plug_entity` > 0 |
| 🟢 Green, solid | AC output, nothing fed to Smart Plug(s) | `inverter_entity` > 0 |
| 🟣 Purple | PV in and/or the station charging, no AC output | `inverter_entity` = 0, solar in or battery charging |
| ⚪ White, solid | Powered on, no output at all | everything at 0 |
| ⚫ Grey | Sensors unavailable | — |

The manual's three remaining states — **blue blinking** (pairing), **yellow** (warning) and
**red** (error) — are not exposed as sensors by the integration, so the card never shows them
rather than guessing. A card claiming "no error" it cannot verify would be worse than a card that
stays quiet.

## Sign convention

The card needs exactly one signed sensor for the battery link. On
`tolwi/hassio-ecoflow-cloud`, `sensor.powerstream_battery_input_watts` is measured from the
inverter's point of view:

- **negative** — the inverter is charging the battery (down to `-600 W` on a 600 W storage setpoint)
- **positive** — the battery is feeding the inverter (up to `+200 W` on a 200 W supply setpoint)

If your sensor reads the other way, set `battery_invert: true` rather than building a template.

A STREAM adds two more signed sensors, and they do not follow the same convention:

- `inverter_battery_power_entity`: **positive** = the built-in battery is charging, the opposite of
  the PowerStream's DC input. Set `inverter_battery_invert: true` if your model does it the other way.
- `inverter_entity`: **negative** = the mains is feeding the inverter, for instance while it
  recharges its battery from the socket. The arrow turns round and takes the grid colour.

⚠️ On a STREAM read through `tolwi/hassio-ecoflow-cloud`, the sensors do not share one refresh rate:
`power_pv_sum`, `power_battery` and `power_battery_soc` land every 5 seconds, while `power_ac`,
`in_power` and `out_power` only move once a minute. Flows fed from the two families therefore
disagree for up to a minute: that is the source, not the card.

## Licence

MIT. The device drawings are original SVG artwork; EcoFlow, PowerStream and DELTA are trademarks of
EcoFlow, used here only to name the hardware the card supports.
