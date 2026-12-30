---
sidebar_position: 3
description: Octopus Max EZ Firmware
---

# Octopus Max EZ Firmware

## Klipper

### Flash Klipper {/* #flashing-the-klipper-firmware */}

Follow the [STM32H723 firmware guide](../octopus-firmware-h723.md). Use the factory 128 KiB bootloader offset and 25 MHz crystal.

### Klipper configuration reference {/* #klipper-configuration-file-reference */}

For USB serial, remove the `canbus_uuid` line, uncomment `serial` and enter the actual path. For CAN, replace the sample UUID with the mainboard UUID.

Use these pin assignments as examples. Merge only the sections you need without duplicating existing sections. Check travel limits, motor direction and current, sensor types, PID settings and temperature limits against your printer.

For a PT1000, set the jumper as shown on the hardware page, then set `sensor_type: PT1000` and `pullup_resistor: 2200` for that channel.

The `[bltouch]` and `[probe]` examples only specify pins. Choose the section for your probe and set `z_offset`. Keep the existing value if the probe is already calibrated. If you use the probe to home Z, set `endstop_pin` to `probe:z_virtual_endstop` and remove `position_endstop` in `[stepper_z]`. Make sure the probe is over the bed when homing Z. Before the first homing move, use `QUERY_PROBE` to check the probe state before and after triggering it. For a BLTouch, run `BLTOUCH_DEBUG COMMAND=pin_down` followed by `BLTOUCH_DEBUG COMMAND=touch_mode` before testing. Run `BLTOUCH_DEBUG COMMAND=pin_up` after the test. On a new installation, verify that homing works correctly before running `PROBE_CALIBRATE` to calibrate the offset.

If the two Z motors use separate drivers on MOTOR3 and MOTOR4 and share one endstop, uncomment the `[stepper_z1]` section and enable the TMC section for your driver. Before homing for the first time, check that both sides move in the same direction. Leave the `stepper_z1` sections commented out if both motors use the two connectors on MOTOR3 or if MOTOR4 serves another purpose.

The dual Z example uses two identical motors with `run_current` set to `0.650` (0.650 A RMS) for each driver. Adjust these values based on the rated current of each motor and the limits of its driver.

```klipper_cfg title="printer.cfg"
[mcu]
canbus_uuid: 11aa22bb33cc
; serial: /dev/serial/by-id/usb-Klipper_Klipper_firmware_12345-if00

[printer]
kinematics: cartesian
max_velocity: 300
max_accel: 3000
max_z_velocity: 5
max_z_accel: 100

; Motor-1
[stepper_x]
step_pin: PC13
dir_pin: PC14
enable_pin: !PE6
microsteps: 16
rotation_distance: 40
endstop_pin: PF0
position_endstop: 0
position_max: 200
homing_speed: 50

; Motor-2
[stepper_y]
step_pin: PE4
dir_pin: PE5
enable_pin: !PE3
microsteps: 16
rotation_distance: 40
endstop_pin: PF2
position_endstop: 0
position_max: 200
homing_speed: 50

; Motor-3
[stepper_z]
step_pin: PE1
dir_pin: PE0
enable_pin: !PE2
microsteps: 16
rotation_distance: 8
endstop_pin: PF4
position_endstop: 0.5
position_max: 200

; Motor-4 (optional second Z motor, shared Z endstop)
; Other uses include a dual carriage, a second extruder motor or an MMU.
; [stepper_z1]
; step_pin: PB8
; dir_pin: PB9
; enable_pin: !PB7
; microsteps: 16
; rotation_distance: 8

; Motor-5
[extruder]
step_pin: PB5
dir_pin: PB4
enable_pin: !PB6
microsteps: 16
rotation_distance: 33.500
nozzle_diameter: 0.400
filament_diameter: 1.750
heater_pin: PF6 # HE0
sensor_pin:  PB0 # T0
sensor_type: EPCOS 100K B57560G104F
control: pid
pid_Kp: 22.2
pid_Ki: 1.08
pid_Kd: 114
min_temp: 0
max_temp: 250

; [filament_switch_sensor material_0]
; switch_pin: PF1

; Motor-6
; [extruder1]
; step_pin: PG15
; dir_pin: PB3
; enable_pin: !PD5
; heater_pin: PA0 # HE1
; sensor_pin: PC5 # T1

; [filament_switch_sensor material_1]
; switch_pin: PC15

; Motor-7
; [extruder2]
; step_pin: PD3
; dir_pin: PD2
; enable_pin: !PD4
; heater_pin: PF9 # HE2
; sensor_pin: PC4 # T2

; Motor-8
; [extruder3]
; step_pin: PA10
; dir_pin: PA9
; enable_pin: !PA15
; heater_pin: PF7 # HE3
; sensor_pin: PA7 # T3

; Motor-9
; [extruder4]
; step_pin: PA8
; dir_pin: PC7
; enable_pin: !PC9

; Motor-10
; [extruder5]
; step_pin: PG6
; dir_pin: PC6
; enable_pin: !PC8

[heater_bed]
heater_pin: PF5
sensor_pin: PB1 # TB
sensor_type: ATC Semitec 104GT-2
control: watermark
min_temp: 0
max_temp: 130

[fan]
pin: PA6

; [heater_fan fan1]
; pin: PA5

; [heater_fan fan2]
; pin: PA4

; [heater_fan fan3]
; pin: PA3

; [heater_fan fan4]
; pin: PA1
; tachometer_pin: PC3

; [heater_fan fan5]
; pin: PF8
; tachometer_pin: PC1

; [heater_fan fan6]
; pin: PA2
; tachometer_pin: PC2

;#######################################
; TMC2209 configuration
;#######################################

; [tmc2209 stepper_x]
; uart_pin: PG14
; diag_pin: PF0
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 stepper_y]
; uart_pin: PG13
; diag_pin: PF2
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 stepper_z]
; uart_pin: PG12
; diag_pin: PF4
; run_current: 0.650
; stealthchop_threshold: 999999

; [tmc2209 stepper_z1]
; uart_pin: PG11
; # diag_pin: PF3
; run_current: 0.650
; stealthchop_threshold: 999999

; [tmc2209 extruder]
; uart_pin: PG10
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder1]
; uart_pin: PG9
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder2]
; uart_pin: PD7
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder3]
; uart_pin: PD6
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder4]
; uart_pin: PG8
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder5]
; uart_pin: PG7
; run_current: 0.800
; stealthchop_threshold: 999999

;#######################################
; TMC2130 configuration
;#######################################

; [tmc2130 stepper_x]
; cs_pin: PG14
; spi_bus: spi4
; diag1_pin: PF0
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 stepper_y]
; cs_pin: PG13
; spi_bus: spi4
; diag1_pin: PF2
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 stepper_z]
; cs_pin: PG12
; spi_bus: spi4
; diag1_pin: PF4
; run_current: 0.650
; stealthchop_threshold: 999999

; [tmc2130 stepper_z1]
; cs_pin: PG11
; spi_bus: spi4
; # diag1_pin: PF3
; run_current: 0.650
; stealthchop_threshold: 999999

; [tmc2130 extruder]
; cs_pin: PG10
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 extruder1]
; cs_pin: PG9
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 extruder2]
; cs_pin: PD7
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 extruder3]
; cs_pin: PD6
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 extruder4]
; cs_pin: PG8
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

;[tmc2130 extruder5]
;cs_pin: PG7
;spi_bus: spi4
;run_current: 0.800
;stealthchop_threshold: 999999

[board_pins]
aliases:
    ; FPC header, Aliases EXP1 & EXP2 for mini12864
    EXP1_1=PG2, EXP1_2=PD15,
    EXP1_3=PD14, EXP1_4=PD13,
    EXP1_5=PD12, EXP1_6=PD11,
    EXP1_7=PD10, EXP1_8=PE15,
    EXP1_9=<GND>, EXP1_10=<5V>,

    ; EXP2 header
    EXP2_1=PE13, EXP2_2=PE12,
    EXP2_3=PG5, EXP2_4=PE11,
    EXP2_5=PG4, EXP2_6=PE14,
    EXP2_7=PG3, EXP2_8=<RST>,
    EXP2_9=<GND>, EXP2_10=<NC>

; See the sample-lcd.cfg file for definitions of common LCD displays.

; [bltouch]
; sensor_pin: ^PB15
; control_pin: PB14

; Proximity switch
; [probe]
; pin: PF11

; [output_pin ps_on_pin]
; pin: PF13

; [output_pin pf12_pin]
; pin: PF12

; [neopixel my_neopixel_1]
; pin: PE10

; [neopixel my_neopixel_2]
; pin: PE9

; [hall_filament_width_sensor]
; adc1: PC0
; adc2: PF10

; [adxl345]
; cs_pin: PF14
; spi_bus: spi4
```

### First power-up checks

1. Check the temperature sensor types and heater pins. Leave the heaters disconnected and verify that the nozzle and bed readings are near room temperature.
2. Run `QUERY_ENDSTOPS` and trigger each switch to check its state. Test X with `STEPPER_BUZZ STEPPER=stepper_x`, then test the other motors individually. Verify directions and endstops before homing.
3. Power off before reconnecting the heaters. Test the nozzle and bed separately. Only the selected heater should warm up. Cut power immediately if heating starts without a command.

## Marlin

### Configuring Marlin

1. Download [Marlin](https://github.com/MarlinFirmware/Marlin) and open its root directory in VS Code with PlatformIO.
2. Find the Octopus Max EZ V1.0 identifier in `Marlin/src/core/boards.h` and set `MOTHERBOARD` in `Configuration.h`. For example, Marlin 2.1.x uses `BOARD_BTT_OCTOPUS_MAX_EZ_V1_0`.
3. Match driver types, endstops and thermistors to your wiring. For BLTouch, enable `BLTOUCH` and set the probe offsets. For sensorless homing, check the DIAG jumpers, then enable `SENSORLESS_HOMING` in `Configuration_adv.h` and tune sensitivity.
4. In Auto Build Marlin, select the environment matching the STM32H723ZE and bootloader, then build. With the factory bootloader, copy `firmware.bin` to the root of a FAT32 microSD card. Insert it with the power off, power on, wait for the update, then power off before removing the card.

### Optional Marlin features

Enable only the features you have wired. These pin assignments apply to Octopus Max EZ V1.0.

| Feature | Port and configuration |
| --- | --- |
| Hotend temperature | TH0 uses `PB0`. Match `TEMP_SENSOR_0` to both the sensor and the pull-up resistor. |
| Relay V1.2 | PS-ON uses `PF13`. Enable `PSU_CONTROL` and set `PSU_ACTIVE_STATE` to `HIGH`. |
| Power loss recovery | PWRDET uses `PF12`. Enable `POWER_LOSS_RECOVERY` and set `POWER_LOSS_STATE` for the detection module. |
| NeoPixel | Enable `NEOPIXEL_LED` and set `NEOPIXEL_TYPE` and `NEOPIXEL_PIXELS` for the strip. The two signals are `PE10` and `PE9`. |
| Runout detection | M5-DET and M6-DET use `PF1` and `PC15` respectively. Enable `FILAMENT_RUNOUT_SENSOR` and match `FIL_RUNOUT_STATE` to the sensor output. |
| SFS V1.0 | Enable `FILAMENT_MOTION_SENSOR`. Start with 7 mm for `FILAMENT_RUNOUT_DISTANCE_MM` and tune as needed. |
| ESP3D | For the onboard Wi-Fi expansion port, assign serial port 7 and match the module baud rate. |
