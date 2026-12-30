---
sidebar_position: 3
description: SKR Pico Firmware
---

# SKR Pico Firmware

## Flash Klipper {/* #flashing-klipper-firmware */}

Follow the [RP2040 firmware guide](../skr-firmware-rp2040.md) to build and copy `klipper.uf2`.

## Klipper configuration reference {/* #klipper-configuration-file-reference */}

Use these pin assignments as examples. Merge only the sections you need without duplicating existing sections. Check travel limits, motor direction and current, sensor types, PID settings and temperature limits against your printer.

- This example uses USB and mechanical endstops. Run `ls -1 /dev/serial/by-id/*` on the Klipper host. Set `serial` in `[mcu]` to the full path for your board. For UART, keep only the actual host UART path and disable the login console on that port.
- For sensorless homing, set the jumpers as shown on the hardware page and remove `hold_current` from the TMC2209 section for that axis. Replace the mechanical endstop pin with the corresponding `virtual_endstop`, enable `homing_retract_dist: 0` and the matching `diag_pin`, then tune `driver_SGTHRS`.
- The `[bltouch]` example only specifies pins. If you use a BLTouch, set `z_offset`. Keep the existing value if the probe is already calibrated. To home Z with the probe, replace `^gpio25` with `probe:z_virtual_endstop`, remove `position_endstop` and configure a safe homing position. Before the first homing move, use `QUERY_PROBE` to check the probe state before and after triggering it. For a BLTouch, run `BLTOUCH_DEBUG COMMAND=pin_down` followed by `BLTOUCH_DEBUG COMMAND=touch_mode` before testing. Run `BLTOUCH_DEBUG COMMAND=pin_up` after the test. On a new installation, verify that homing works correctly before running `PROBE_CALIBRATE` to calibrate the offset.
- Both filament sensors use `GPIO16`. Enable only one at a time. The example uses a runout switch by default. To use a smart filament sensor, comment out the entire `[filament_switch_sensor runout_sensor]` section and uncomment the entire `[filament_motion_sensor smart_sensor]` section.

```klipper_cfg title="printer.cfg"
[stepper_x]
step_pin: gpio11
dir_pin: !gpio10
enable_pin: !gpio12
microsteps: 16
rotation_distance: 40
endstop_pin: ^gpio4
; endstop_pin: tmc2209_stepper_x:virtual_endstop
; homing_retract_dist: 0
position_endstop: 0
position_max: 235
homing_speed: 50

[tmc2209 stepper_x]
uart_pin: gpio9
tx_pin: gpio8
uart_address: 0
run_current: 0.8
hold_current: 0.6
stealthchop_threshold: 999999
; diag_pin: ^gpio4
; driver_SGTHRS: 100

[stepper_y]
step_pin: gpio6
dir_pin: !gpio5
enable_pin: !gpio7
microsteps: 16
rotation_distance: 40
endstop_pin: ^gpio3
; endstop_pin: tmc2209_stepper_y:virtual_endstop
; homing_retract_dist: 0
position_endstop: 0
position_max: 235
homing_speed: 50

[tmc2209 stepper_y]
uart_pin: gpio9
tx_pin: gpio8
uart_address: 2
run_current: 0.8
hold_current: 0.6
stealthchop_threshold: 999999
; diag_pin: ^gpio3
; driver_SGTHRS: 100

[stepper_z]
step_pin: gpio19
dir_pin: gpio28
enable_pin: !gpio2
microsteps: 16
rotation_distance: 8
endstop_pin: ^gpio25
position_endstop: 0
; endstop_pin: probe:z_virtual_endstop
; position_min: -2.0
position_max: 250
homing_speed: 12

[tmc2209 stepper_z]
uart_pin: gpio9
tx_pin: gpio8
uart_address: 1
run_current: 0.580
hold_current: 0.500
stealthchop_threshold: 999999

[extruder]
step_pin: gpio14
dir_pin: !gpio13
enable_pin: !gpio15
microsteps: 16
rotation_distance: 33.500
nozzle_diameter: 0.4
filament_diameter: 1.75
heater_pin: gpio23
sensor_type: EPCOS 100K B57560G104F
sensor_pin: gpio27
control: pid
pid_Kp: 22.2
pid_Ki: 1.08
pid_Kd: 114
min_temp: 0
max_temp: 250

[tmc2209 extruder]
uart_pin: gpio9
tx_pin: gpio8
uart_address: 3
run_current: 0.650
hold_current: 0.500
stealthchop_threshold: 999999

[filament_switch_sensor runout_sensor]
switch_pin: ^gpio16
pause_on_runout: True

; [filament_motion_sensor smart_sensor]
; switch_pin: ^gpio16
; extruder: extruder
; detection_length: 2.5

[heater_bed]
heater_pin: gpio21
sensor_type: EPCOS 100K B57560G104F
sensor_pin: gpio26
control: pid
pid_Kp: 54.027
pid_Ki: 0.770
pid_Kd: 948.182
min_temp: 0
max_temp: 130

[fan]
pin: gpio17

[heater_fan hotend_fan]
pin: gpio18
heater: extruder
heater_temp: 50.0

[heater_fan controller_fan]
pin: gpio20
heater: heater_bed
heater_temp: 45.0

[mcu]
serial: /dev/serial/by-id/usb-Klipper_rp2040_E66094A027854422-if00
; serial: /dev/ttyAMA0
restart_method: command

[printer]
kinematics: cartesian
max_velocity: 500
max_accel: 3000
max_z_velocity: 25
max_z_accel: 30

;[bltouch]
;sensor_pin: gpio22
;control_pin: gpio29

[neopixel board_rgb]
pin: gpio24
chain_count: 1
color_order: GRB
initial_RED: 0.3
initial_GREEN: 0.3
initial_BLUE: 0.3
```

## First power-up checks

1. Check the temperature sensor types and heater pins. Leave the heaters disconnected and verify that the nozzle and bed readings are near room temperature.
2. Run `QUERY_ENDSTOPS` and trigger each switch to check its state. Test X with `STEPPER_BUZZ STEPPER=stepper_x`, then test the other motors individually. Verify directions and endstops before homing.
3. Power off before reconnecting the heaters. Test the nozzle and bed separately. Only the selected heater should warm up. Cut power immediately if heating starts without a command.
