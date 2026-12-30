---
sidebar_position: 3
description: Configure MicroProbe in Klipper, test the trigger and calibrate the Z offset
---

# MicroProbe Firmware Configuration

## Configure the Probe

This example follows the [SKR 3 wiring diagram](./microprobe-hardware.md). The control wire connects to SERVOS and the signal wire to Z-STOP. For other boards, change both pins to match your wiring. If you previously used a BLTouch, remove the old `[bltouch]` section first.

| Probe version | Trigger level | `pin` in `[probe]` |
| --- | --- | --- |
| V1 | Active high | `^PC0` |
| V2 | Active low | `^!PC0` |

Add or update the following sections in `printer.cfg`. This example uses V2. Set `x_offset` and `y_offset` to the measured position of the probe relative to the nozzle. Use `z_offset: 0` only for initial calibration. Keep the measured value if the printer is already calibrated.

```klipper_cfg title="printer.cfg"
[output_pin probe_enable]
pin: PE5
value: 0

[gcode_macro Probe_Deploy]
gcode:
    SET_PIN PIN=probe_enable VALUE=1

[gcode_macro Probe_Stow]
gcode:
    SET_PIN PIN=probe_enable VALUE=0

[probe]
pin: ^!PC0
deactivate_on_each_sample: False
x_offset: 0.0
y_offset: 0.0
z_offset: 0.0
speed: 5.0
activate_gcode:
    Probe_Deploy
    G4 P500
deactivate_gcode:
    Probe_Stow
```

## Home the Z Axis with the Probe

With this wiring, the probe uses `PC0`. Replace `endstop_pin` in the existing `[stepper_z]` section and remove or comment out `position_endstop`. Keep the other stepper settings.

```klipper_cfg title="printer.cfg"
[stepper_z]
endstop_pin: probe:z_virtual_endstop
```

In `[safe_z_home]`, set `home_xy_position` to nozzle coordinates that place the probe over the bed. If you already use `[homing_override]`, make sure that routine positions the probe over the bed. Do not enable `[safe_z_home]` at the same time.

## Checks Before Homing for the First Time

1. Make sure the nozzle and probe are well clear of the bed. Save the configuration and run `RESTART`.
2. Run `PROBE_DEPLOY` and check that the pin extends. Run `QUERY_PROBE`. It should return `open`.
3. Gently push the pin up to trigger the probe. Hold it there and run `QUERY_PROBE` again. It should return `TRIGGERED`.
4. Release the pin, run `PROBE_STOW` and check that the pin retracts.

:::warning

If the probe moves incorrectly or reports the wrong state, check the wiring, probe version and pin inversion. Do not home the printer until all checks pass.

:::

## Calibrate the Z Offset

1. Clean the nozzle and bed and let both cool to room temperature. Run `G28` and watch the Z axis as it homes. Stop the printer immediately if the nozzle keeps moving toward the bed after the probe triggers.
2. Make sure the probe has room to deploy. Move the toolhead near the center of the bed and run `PROBE_CALIBRATE`. After automatic probing, the nozzle should move directly above the point just probed. If it does not, run `ABORT`, check `x_offset` and `y_offset`, then repeat the calibration.
3. Place a sheet of paper between the nozzle and the bed. Run `TESTZ Z=-0.1` to lower the nozzle or `TESTZ Z=0.1` to raise it. Use smaller steps as the nozzle approaches the paper until you feel slight resistance when sliding the paper.
4. Run `ACCEPT`, then `SAVE_CONFIG`. Recalibrate after replacing the nozzle or moving the probe mount.

If `TESTZ` reports `Move out of range` while lowering the nozzle, Klipper ends the calibration automatically. Check `position_min` in `[stepper_z]`. Initial calibration may require a small amount of travel below Z zero. Adjust the lower limit only if the machine can safely travel that far. Restart, home the printer and repeat the calibration.
