---
sidebar_position: 3
description: Set up the Nebula extruder, lighting, filament sensor and load and unload macros in Klipper
---

# Nebula Firmware Configuration

## Nebula Klipper Configuration

### Extruder

Update the existing `[extruder]` section in `printer.cfg`. Keep your pin and temperature settings. This example specifies the reduction separately. Since $51.75 / 11.25 = 4.6$, using `4.6` for `rotation_distance` with `gear_ratio` would apply the reduction twice.

```klipper_cfg title="printer.cfg"
[extruder]
rotation_distance: 51.75
gear_ratio: 11.25:1
max_extrude_only_distance: 200.0
```

The `max_extrude_only_distance` limit must allow the single 120 mm move in the unload macro below. Calibrate extrusion before enabling automatic loading and unloading.

## Calibrate Extrusion

1. Save the configuration and run `RESTART`. Load filament, heat the nozzle to the normal printing temperature for the material and check that it flows freely.
2. Mark the filament about 70 mm from the extruder inlet. Measure and record the exact distance from the mark to the inlet.
3. With the printer idle, run these commands to extrude 50 mm slowly.

    ```gcode
    SAVE_GCODE_STATE NAME=extruder_test
    M221 S100
    M83
    G1 E50 F60
    M400
    RESTORE_GCODE_STATE NAME=extruder_test
    ```

4. Measure the distance again. Subtract the remaining distance from the initial distance to find the actual feed length. If the filament slips or the nozzle clogs, fix the problem and repeat the test.
5. Multiply the old `rotation_distance` by the actual feed length in mm and divide by 50. Leave `gear_ratio` unchanged, save, run `RESTART` and repeat the test.

[Klipper extruder calibration](https://www.klipper3d.org/Rotation_Distance.html#calibrating-rotation_distance-on-extruders)

## Lighting and Filament Control

Disconnect power and follow the [wiring diagram](./nebula-hardware.md). The pins below come from the [BIGTREETECH Nebula example](https://github.com/bigtreetech/Nebula/blob/master/Firmware/Klipper/nebula.cfg). Replace `EBBCan` and the pin numbers to match your wiring. For the primary MCU, remove `EBBCan:` but keep the `^` and `!` prefixes.

| Signal | Example pin | Function |
| --- | --- | --- |
| RGB | `EBBCan:PD3` | LED data input |
| GB | `^!EBBCan:PB4` | Low when the button is pressed |
| FS | `^EBBCan:PB3` | Low with filament, high without filament |

If an EBB36 V1.2 or EBB42 V1.2 uses `i2c3_PB3_PB4` for an Eddy Coil, `PB3` and `PB4` are unavailable for FS and GB. Power off, connect the two signal wires to other available input pins, and update `pin` in both `[gcode_button]` sections below.

### NeoPixel Lighting

Add the following section to `printer.cfg` and run `RESTART`. Both LEDs should light up white.

```klipper_cfg title="printer.cfg"
[neopixel nebula_neopixel]
pin: EBBCan:PD3
chain_count: 2
color_order: GRB
initial_RED: 1.0
initial_GREEN: 1.0
initial_BLUE: 1.0
```

### Automatic Loading and One-Touch Unloading

:::info[Version Requirement]

The following configuration requires Klipper v0.13.0 or later. If you use an earlier version, update Klipper before proceeding.

:::

This example is for a single extruder printing through `[virtual_sdcard]`. It checks the print state through `print_stats`. Configure `[pause_resume]` first. Save the following as `nebula.cfg` and add `[include nebula.cfg]` to `printer.cfg`. Keep only one `[respond]` section.

:::warning

The example checks nozzle temperature before automatic moves. Loading or unloading can also trigger during a pause. Park the toolhead clear of the print and leave room for purging. Adjust distances and speeds to suit your filament path.

:::

```klipper_cfg title="nebula.cfg"
[gcode_macro _NEBULA_VARIABLE]

variable_unload_purge_distance: 35   # (mm) purge a distance before unload to clean filament
variable_unload_purge_speed:    300  # (mm/min) purge speed
variable_unload_distance:       120  # (mm) unload distance
variable_unload_speed:          3000 # (mm/min) unload speed

variable_load_distance:         40   # (mm) load distance
variable_load_speed:            1500 # (mm/min) load speed
variable_load_purge_distance:   70   # (mm) purge a distance after load
variable_load_purge_speed:      300  # (mm/min) purge speed
gcode:

[respond]
default_type: echo

[gcode_macro NEBULA_UNLOAD_FILAMENT]
gcode:
  {% set nebula = printer['gcode_macro _NEBULA_VARIABLE'] %}
  {% set unload_purge_distance = nebula.unload_purge_distance %}
  {% set unload_purge_speed = nebula.unload_purge_speed %}
  {% set unload_distance = nebula.unload_distance %}
  {% set unload_speed = nebula.unload_speed %}

  SAVE_GCODE_STATE NAME=tmp_unload_state
  M83
  M118 Nebula unload purging
  G1 E{unload_purge_distance} F{unload_purge_speed}
  M400
  M118 Nebula unloading
  G1 E-{unload_distance} F{unload_speed}
  M400
  RESTORE_GCODE_STATE NAME=tmp_unload_state

[gcode_macro NEBULA_LOAD_FILAMENT]
gcode:
  {% set nebula = printer['gcode_macro _NEBULA_VARIABLE'] %}
  {% set load_purge_distance = nebula.load_purge_distance %}
  {% set load_purge_speed = nebula.load_purge_speed %}
  {% set load_distance = nebula.load_distance %}
  {% set load_speed = nebula.load_speed %}

  SAVE_GCODE_STATE NAME=tmp_unload_state
  M83
  M118 Nebula loading
  G1 E{load_distance} F{load_speed}
  M400
  M118 Nebula load purging
  G1 E{load_purge_distance} F{load_purge_speed}
  M400
  RESTORE_GCODE_STATE NAME=tmp_unload_state

[gcode_button nebula_unload_button]
pin: ^!EBBCan:PB4
debounce_delay: 0.02
press_gcode:
release_gcode:
  {% if printer.print_stats.state != "printing" and printer.extruder.can_extrude %}
    {% set fs = printer['gcode_button filament_sensor'] %}
    {% if fs.state == "RELEASED" %}
      NEBULA_UNLOAD_FILAMENT
    {% endif %}
  {% endif %}

[gcode_button filament_sensor]
pin: ^EBBCan:PB3
debounce_delay: 0.5
press_gcode:
  {% if printer.print_stats.state == "printing" %}
    PAUSE # [pause_resume] is required in printer.cfg
  {% endif %}
release_gcode:
  {% if printer.print_stats.state != "printing" and printer.extruder.can_extrude %}
    NEBULA_LOAD_FILAMENT
  {% endif %}
```

### Test the Sensor and Button

1. Save and run `RESTART`. With a cold nozzle, run `QUERY_BUTTON BUTTON=filament_sensor`. Expect `PRESSED` with no filament and `RELEASED` with filament inserted.
2. Hold down the top button and run `QUERY_BUTTON BUTTON=nebula_unload_button`. Expect `PRESSED`. If the readings differ, check the wiring and pin inversion.
3. With the printer idle, heat the nozzle to printing temperature. Inserting filament should trigger loading. With filament present, press and release the button to unload. During printing, runout triggers `PAUSE`.
