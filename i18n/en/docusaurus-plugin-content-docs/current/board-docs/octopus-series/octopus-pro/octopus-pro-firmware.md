---
sidebar_position: 3
description: Octopus Pro Firmware
---

# Octopus Pro Firmware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::danger[Check the PCB revision first]

V1.0 / V1.0.1 and V1.1 use different heater pins. Mixing configurations can turn a heater on unexpectedly. Check the PCB revision first, then select the firmware by the MCU marking.

:::

## Klipper

### Flash Klipper {/* #flashing-klipper-firmware */}

<Tabs groupId="octopus-pro-board" queryString="board">
    <TabItem value="v1-0" label="V1.0 / V1.0.1" default>

        - [STM32F446 / STM32F429](../octopus-firmware-f446.md): Use the factory 32 KiB offset. Select 12 MHz for F446 or 8 MHz for F429.
        - [STM32H723](../octopus-firmware-h723.md): Use the factory 128 KiB offset and 25 MHz crystal. Disconnect heaters before entering DFU to prevent continuous heating.

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        [STM32H723](../octopus-firmware-h723.md): Use the factory 128 KiB offset and 25 MHz crystal.

    </TabItem>
</Tabs>

### Klipper configuration reference {/* #klipper-configuration-file-reference */}

In `[mcu]`, set either `serial` or `canbus_uuid` for your connection. Configure `[printer]` for your machine.

Use these pin assignments as examples. Merge only the sections you need without duplicating existing sections. Check travel limits, motor direction and current, sensor types, PID settings and temperature limits against your printer.

If your Z motors use separate drivers on MOTOR2 and MOTOR3 and share one endstop, uncomment the `[stepper_z1]` section and enable the TMC sections for your drivers. If both motors share one driver, leave all `stepper_z1` sections commented out.

The example uses two identical motors with `run_current` set to `0.650` (0.650 A RMS) for each driver. Adjust these values based on the rated current of each motor and the limits of its driver. Before homing for the first time, check that both sides move in the same direction.

The `[extruder1]` through `[extruder3]` sections list pin assignments only. For each additional extruder, specify the motor settings, nozzle and filament diameters, sensor type, temperature control settings and temperature limits for your hardware.

#### Basic configuration

<Tabs groupId="octopus-pro-board" queryString="board">
    <TabItem value="v1-0" label="V1.0 / V1.0.1" default>

        ```klipper_cfg title="printer.cfg"
        ; Driver0
        [stepper_x]
        step_pin: PF13
        dir_pin: PF12
        enable_pin: !PF14
        microsteps: 16
        rotation_distance: 40
        endstop_pin: PG6
        position_endstop: 0
        position_max: 200
        homing_speed: 50

        ; Driver1
        [stepper_y]
        step_pin: PG0
        dir_pin: PG1
        enable_pin: !PF15
        microsteps: 16
        rotation_distance: 40
        endstop_pin: PG9
        position_endstop: 0
        position_max: 200
        homing_speed: 50

        ; Driver2
        [stepper_z]
        step_pin: PF11
        dir_pin: PG3
        enable_pin: !PG5
        microsteps: 16
        rotation_distance: 8
        endstop_pin: PG10
        position_endstop: 0.5
        position_max: 200

        ; Driver3 (optional second Z motor, shared Z endstop)
        ; Other uses include a dual carriage, a second extruder motor or an MMU.
        ;[stepper_z1]
        ;step_pin: PG4
        ;dir_pin: PC1
        ;enable_pin: !PA0
        ;microsteps: 16
        ;rotation_distance: 8

        ; Driver4
        [extruder]
        step_pin: PF9
        dir_pin: PF10
        enable_pin: !PG2
        microsteps: 16
        rotation_distance: 33.500
        nozzle_diameter: 0.400
        filament_diameter: 1.750
        heater_pin: PA2 # HE0
        sensor_pin:  PF4 # T0
        sensor_type: EPCOS 100K B57560G104F
        control: pid
        pid_Kp: 22.2
        pid_Ki: 1.08
        pid_Kd: 114
        min_temp: 0
        max_temp: 250

        ; Driver5
        ;[extruder1]
        ;step_pin: PC13
        ;dir_pin: PF0
        ;enable_pin: !PF1
        ;heater_pin: PA3 # HE1
        ;sensor_pin: PF5 # T1

        ; Driver6
        ;[extruder2]
        ;step_pin: PE2
        ;dir_pin: PE3
        ;enable_pin: !PD4
        ;heater_pin: PB10 # HE2
        ;sensor_pin: PF6 # T2

        ; Driver7
        ;[extruder3]
        ;step_pin: PE6
        ;dir_pin: PA14
        ;enable_pin: !PE0
        ;heater_pin: PB11 # HE3
        ;sensor_pin: PF7 # T3

        ;[neopixel my_neopixel]
        ;pin: PB0
        ```

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        ```klipper_cfg title="printer.cfg"
        ; Driver0
        [stepper_x]
        step_pin: PF13
        dir_pin: PF12
        enable_pin: !PF14
        microsteps: 16
        rotation_distance: 40
        endstop_pin: PG6
        position_endstop: 0
        position_max: 200
        homing_speed: 50

        ; Driver1
        [stepper_y]
        step_pin: PG0
        dir_pin: PG1
        enable_pin: !PF15
        microsteps: 16
        rotation_distance: 40
        endstop_pin: PG9
        position_endstop: 0
        position_max: 200
        homing_speed: 50

        ; Driver2
        [stepper_z]
        step_pin: PF11
        dir_pin: PG3
        enable_pin: !PG5
        microsteps: 16
        rotation_distance: 8
        endstop_pin: PG10
        position_endstop: 0.5
        position_max: 200

        ; Driver3 (optional second Z motor, shared Z endstop)
        ; Other uses include a dual carriage, a second extruder motor or an MMU.
        ;[stepper_z1]
        ;step_pin: PG4
        ;dir_pin: PC1
        ;enable_pin: !PA2
        ;microsteps: 16
        ;rotation_distance: 8

        ; Driver4
        [extruder]
        step_pin: PF9
        dir_pin: PF10
        enable_pin: !PG2
        microsteps: 16
        rotation_distance: 33.500
        nozzle_diameter: 0.400
        filament_diameter: 1.750
        heater_pin: PA0 # HE0
        sensor_pin:  PF4 # T0
        sensor_type: EPCOS 100K B57560G104F
        control: pid
        pid_Kp: 22.2
        pid_Ki: 1.08
        pid_Kd: 114
        min_temp: 0
        max_temp: 250

        ; Driver5
        ;[extruder1]
        ;step_pin: PC13
        ;dir_pin: PF0
        ;enable_pin: !PF1
        ;heater_pin: PA3 # HE1
        ;sensor_pin: PF5 # T1

        ; Driver6
        ;[extruder2]
        ;step_pin: PE2
        ;dir_pin: PE3
        ;enable_pin: !PD4
        ;heater_pin: PB0 # HE2
        ;sensor_pin: PF6 # T2

        ; Driver7
        ;[extruder3]
        ;step_pin: PE6
        ;dir_pin: PA14
        ;enable_pin: !PE0
        ;heater_pin: PB11 # HE3
        ;sensor_pin: PF7 # T3

        ;[neopixel my_neopixel]
        ;pin: PB10
        ```

    </TabItem>
</Tabs>

#### MAX31865

To use the onboard MAX31865, power off the printer, set the switches according to the [switch table](./octopus-pro-hardware.md#max-31865) and connect the probe. In `[extruder]`, replace `sensor_type` and `sensor_pin` with the settings below. Remove `pullup_resistor` if present. Keep the `heater_pin` for your board revision.

This example uses a two-wire PT100.

```klipper_cfg title="printer.cfg"
sensor_type: MAX31865
sensor_pin: PF8
spi_bus: spi1
rtd_nominal_r: 100
rtd_reference_r: 430
rtd_num_of_wires: 2
```

- For a PT1000, set `rtd_nominal_r` to `1000` and `rtd_reference_r` to `4300`.
- For a four-wire PT100 or PT1000, set `rtd_num_of_wires` to `4`.

#### Filament sensors {/* #consumables-sensors */}

```klipper_cfg title="printer.cfg"
[filament_switch_sensor material_0]
switch_pin: PG12

[filament_switch_sensor material_1]
switch_pin: PG13

[filament_switch_sensor material_2]
switch_pin: PG14

[filament_switch_sensor material_3]
switch_pin: PG15
```

#### Heated bed

```klipper_cfg title="printer.cfg"
[heater_bed]
heater_pin: PA1
sensor_pin: PF3 # TB
sensor_type: ATC Semitec 104GT-2
control: watermark
min_temp: 0
max_temp: 130
```

#### Fans {/* #fan */}

```klipper_cfg title="printer.cfg"
[fan]
pin: PA8

;[heater_fan fan1]
;pin: PE5

;[heater_fan fan2]
;pin: PD12

;[heater_fan fan3]
;pin: PD13

;[heater_fan fan4]
;pin: PD14

;[controller_fan fan5]
;pin: PD15
```

#### Stepper drivers {/* #drive-configuration */}

```klipper_cfg title="printer.cfg"
;[tmc2209 stepper_x]
;uart_pin: PC4
;#diag_pin: PG6
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 stepper_y]
;uart_pin: PD11
;#diag_pin: PG9
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 stepper_z]
;uart_pin: PC6
;#diag_pin: PG10
;run_current: 0.650
;stealthchop_threshold: 999999

;[tmc2209 stepper_z1]
;uart_pin: PC7
;#diag_pin: PG11
;run_current: 0.650
;stealthchop_threshold: 999999

;[tmc2209 extruder]
;uart_pin: PF2
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 extruder1]
;uart_pin: PE4
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 extruder2]
;uart_pin: PE1
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 extruder3]
;uart_pin: PD3
;run_current: 0.800
;stealthchop_threshold: 999999

;#######################################
; TMC2130 configuration
;#######################################

;[tmc2130 stepper_x]
;cs_pin: PC4
;spi_bus: spi1
;#diag1_pin: PG6
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 stepper_y]
;cs_pin: PD11
;spi_bus: spi1
;#diag1_pin: PG9
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 stepper_z]
;cs_pin: PC6
;spi_bus: spi1
;#diag1_pin: PG10
;run_current: 0.650
;stealthchop_threshold: 999999

;[tmc2130 stepper_z1]
;cs_pin: PC7
;spi_bus: spi1
;#diag1_pin: PG11
;run_current: 0.650
;stealthchop_threshold: 999999

;[tmc2130 extruder]
;cs_pin: PF2
;spi_bus: spi1
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 extruder1]
;cs_pin: PE4
;spi_bus: spi1
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 extruder2]
;cs_pin: PE1
;spi_bus: spi1
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 extruder3]
;cs_pin: PD3
;spi_bus: spi1
;run_current: 0.800
;stealthchop_threshold: 999999
```


### First power-up checks

1. Check the temperature sensor types and heater pins. Leave the heaters disconnected and verify that the nozzle and bed readings are near room temperature.
2. Run `QUERY_ENDSTOPS` and trigger each switch to check its state. Test X with `STEPPER_BUZZ STEPPER=stepper_x`, then test the other motors individually. Verify directions and endstops before homing.
3. Power off before reconnecting the heaters. Test the nozzle and bed separately. Only the selected heater should warm up. Cut power immediately if heating starts without a command.
