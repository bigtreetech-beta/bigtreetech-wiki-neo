---
sidebar_position: 3
description: Manta M8P V1 firmware configuration
---

# Manta M8P V1 Firmware Configuration

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## Preparation

1. Install the compute module and follow the imaging instructions for your model. See [Raspberry Pi CM4 / CM5 imaging](../manta-core-image-rpi.md) or [CB1 imaging and network setup](../../iot-series/iot-cb1/iot-cb1-firmware.md).
2. Install Klipper on the host, then follow the [Manta M8P V1 flashing guide](../manta-m8p-firmware-g0b1.md) to build and flash the MCU firmware.

## Configure the mainboard connection

### USB

Run this command on the host. Set `serial:` in the `[mcu]` section of `printer.cfg` to the full device path for the mainboard.

```bash
ls /dev/serial/by-id/*
```

If the board is missing, check that the MCU has started and the firmware was built for USB communication.

### USB to CAN bridge (V1.1 only)

In bridge mode the board does not appear in `/dev/serial/by-id/`. Connect at least one other working CAN node and fit a 120 ohm termination resistor at each end of the bus.

Follow the [Klipper CAN guide](https://www.klipper3d.org/CANBUS.html) to configure `can0` on the host. Check that it is up, then query uninitialized nodes on first connection.

```bash
ip link show can0
~/klippy-env/bin/python ~/klipper/scripts/canbus_query.py can0
```

The query lists only uninitialized nodes. If it returns multiple UUIDs, check each device against your records, including any known toolboard UUIDs. Do not identify the mainboard by its position in the list.

Remove `serial:` from `[mcu]` and set `canbus_uuid:` to the verified mainboard UUID.

## Klipper configuration examples

Back up `printer.cfg`. Check pin assignments against your board revision and wiring. Adjust the MCU connection, axis travel and temperature sensor types in the example. Save and run `RESTART`. Before testing heating or motion, check that Klipper is ready and that the nozzle and bed temperatures are close to room temperature.

If your Z motors use separate drivers on MOTOR3 and MOTOR4 and share one endstop, uncomment the `[stepper_z1]` section and enable the TMC sections for your drivers. If both motors share one driver, leave all `stepper_z1` sections commented out.

The example uses two identical motors with `run_current` set to `0.650` (0.650 A RMS) for each driver. Adjust these values based on the rated current of each motor and the limits of its driver. Before homing for the first time, check that both sides move in the same direction.

The `[extruder1]` through `[extruder3]` sections list pin assignments only. For each additional extruder, specify the motor settings, nozzle and filament diameters, sensor type, temperature control settings and temperature limits for your hardware.

The `[bltouch]` and `[probe]` examples only specify pins. Choose the section for your probe and set `z_offset`. Keep the existing value if the probe is already calibrated. If you use the probe to home Z, set `endstop_pin` to `probe:z_virtual_endstop` and remove `position_endstop` in `[stepper_z]`. Make sure the probe is over the bed when homing Z. Before the first homing move, use `QUERY_PROBE` to check the probe state before and after triggering it. For a BLTouch, run `BLTOUCH_DEBUG COMMAND=pin_down` followed by `BLTOUCH_DEBUG COMMAND=touch_mode` before testing. Run `BLTOUCH_DEBUG COMMAND=pin_up` after the test. On a new installation, verify that homing works correctly before running `PROBE_CALIBRATE` to calibrate the offset.

<Tabs groupId="m8p-v1-board" queryString="board">
    <TabItem value="v1-1" label="Manta M8P V1.1" default>

        <ResourceCard
            title="Manta M8P V1.1 official configuration example"
            fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/Firmware/Klipper/generic-bigtreetech-manta-m8p-V1_1.cfg"
            fileName="generic-bigtreetech-manta-m8p-V1_1.cfg"
        />

        On V1.1, `FAN4` is a two-pin connector. When enabling `[heater_fan fan4]` in the downloaded file, use `pin: PE4` and leave `tachometer_pin: PC13` commented out.

        <details>
            <summary>View the full printer.cfg example</summary>

        ```klipper_cfg title="printer.cfg"
        ; This file contains common pin mappings for the BIGTREETECH Manta M8P V1.1
        ; To use this config, the firmware should be compiled for the
        ; STM32G0B1 with a "8KiB bootloader" and USB communication.

        ; See docs/Config_Reference.md for a description of parameters.

        ; Motor1
        [stepper_x]
        step_pin: PE2
        dir_pin: PB4
        enable_pin: !PC11
        microsteps: 16
        rotation_distance: 40
        endstop_pin: ^PF3
        position_endstop: 0
        position_max: 235
        homing_speed: 50

        ; Motor2
        [stepper_y]
        step_pin: PF12
        dir_pin: PF11
        enable_pin: !PB3
        microsteps: 16
        rotation_distance: 40
        endstop_pin: ^PF4
        position_endstop: 0
        position_max: 235
        homing_speed: 50

        ; Motor3
        [stepper_z]
        step_pin: PD7
        dir_pin: !PD6
        enable_pin: !PF10
        microsteps: 16
        rotation_distance: 8
        endstop_pin: ^PF5
        position_endstop: 0
        position_max: 270
        position_min: -5.0
        homing_speed: 8
        second_homing_speed: 3
        homing_retract_dist: 3

        ; Motor4 (optional second Z motor, shared Z endstop)
        ; Other uses include a dual carriage, a second extruder motor or an MMU.
        ;[stepper_z1]
        ;step_pin: PD3
        ;dir_pin: PD2
        ;enable_pin: !PD5
        ;microsteps: 16
        ;rotation_distance: 8

        ; Motor5
        [extruder]
        step_pin: PC9
        dir_pin: PC8
        enable_pin: !PD1
        microsteps: 16
        rotation_distance: 33.500
        nozzle_diameter: 0.4
        filament_diameter: 1.75
        heater_pin: PE3 # HE0
        sensor_pin: PA1 # T0
        sensor_type: Generic 3950
        control: pid
        pid_Kp: 22.2
        pid_Ki: 1.08
        pid_Kd: 114
        min_temp: 0
        max_temp: 250

        ; End-Stop 5
        ;[filament_switch_sensor material_0]
        ;switch_pin: PC1

        ; Motor6
        ;[extruder1]
        ;step_pin: PA10
        ;dir_pin: PA14
        ;enable_pin: !PA15
        ;heater_pin: PB5 # HE1
        ;sensor_pin: PA2 # T1

        ; End-Stop 6
        ;[filament_switch_sensor material_1]
        ;switch_pin: PC2

        ; Motor7
        ;[extruder2]
        ;step_pin: PD11
        ;dir_pin: PD9
        ;enable_pin: !PD15
        ;heater_pin: PB6 # HE2
        ;sensor_pin: PA3 # T2

        ; Motor8
        ;[extruder3]
        ;step_pin: PD8
        ;dir_pin: PC6
        ;enable_pin: !PC7
        ;heater_pin: PE1 # HE3
        ;sensor_pin: PA4 # T3

        [heater_bed]
        heater_pin: PB7
        sensor_pin: PA0 # TB
        sensor_type: ATC Semitec 104GT-2
        control: watermark
        min_temp: 0
        max_temp: 130

        ; Fan0
        [fan]
        pin: PE6

        ; Fan1
        ;[heater_fan fan1]
        ;pin: PE0

        ; Fan2
        ;[heater_fan fan2]
        ;pin: PC12

        ; Fan3
        ;[heater_fan fan3]
        ;pin: PE5

        ; Fan4
        ;[heater_fan fan4]
        ;pin: PE4

        ; Fan5
        ;[heater_fan fan5]
        ;pin: PB8
        ;tachometer_pin: PC14

        ; Fan6
        ;[heater_fan fan6]
        ;pin: PB9
        ;tachometer_pin: PC15

        [mcu]
        serial: /dev/serial/by-id/usb-Klipper_Klipper_firmware_12345-if00

        [printer]
        kinematics: cartesian
        max_velocity: 300
        max_accel: 3000
        max_z_velocity: 5
        max_z_accel: 100

        ;#######################################
        ; TMC2209 configuration
        ;#######################################

        ; Motor1
        ;[tmc2209 stepper_x]
        ;uart_pin: PC10
        ;#diag_pin: PF3
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor2
        ;[tmc2209 stepper_y]
        ;uart_pin: PF13
        ;#diag_pin: PF4
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor3
        ;[tmc2209 stepper_z]
        ;uart_pin: PF9
        ;#diag_pin: PF5
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor4
        ;[tmc2209 stepper_z1]
        ;uart_pin: PD4
        ;#diag_pin: PC0
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor5
        ;[tmc2209 extruder]
        ;uart_pin: PD0
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor6
        ;[tmc2209 extruder1]
        ;uart_pin: PF8
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor7
        ;[tmc2209 extruder2]
        ;uart_pin: PD14
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor8
        ;[tmc2209 extruder3]
        ;uart_pin: PD10
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ;#######################################
        ; TMC2130 configuration
        ;#######################################

        ; Motor1
        ;[tmc2130 stepper_x]
        ;cs_pin: PC10
        ;spi_bus: spi1
        ;#diag1_pin: PF3
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor2
        ;[tmc2130 stepper_y]
        ;cs_pin: PF13
        ;spi_bus: spi1
        ;#diag1_pin: PF4
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor3
        ;[tmc2130 stepper_z]
        ;cs_pin: PF9
        ;spi_bus: spi1
        ;#diag1_pin: PF5
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor4
        ;[tmc2130 stepper_z1]
        ;cs_pin: PD4
        ;spi_bus: spi1
        ;#diag1_pin: PC0
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor5
        ;[tmc2130 extruder]
        ;cs_pin: PD0
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor6
        ;[tmc2130 extruder1]
        ;cs_pin: PF8
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor7
        ;[tmc2130 extruder2]
        ;cs_pin: PD14
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor8
        ;[tmc2130 extruder3]
        ;cs_pin: PD10
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        [board_pins]
        aliases:
            ; EXP1 header
            EXP1_1=PE9, EXP1_2=PE10,
            EXP1_3=PE11, EXP1_4=PE12,
            EXP1_5=PE13, EXP1_6=PE14,    # Slot in the socket on this side
            EXP1_7=PE15, EXP1_8=PB10,
            EXP1_9=<GND>, EXP1_10=<5V>,

            ; EXP2 header
            EXP2_1=PB14, EXP2_2=PB13,
            EXP2_3=PF7, EXP2_4=PB12,
            EXP2_5=PE7, EXP2_6=PB11,      # Slot in the socket on this side
            EXP2_7=PE8, EXP2_8=<RST>,
            EXP2_9=<GND>, EXP2_10=<NC>

        ; See the sample-lcd.cfg file for definitions of common LCD displays.

        ;[bltouch]
        ;sensor_pin: PB2
        ;control_pin: PB1

        ; Proximity switch
        ;[probe]
        ;pin: PF6

        ;[output_pin ps_on_pin]
        ;pin: PC3

        ;[neopixel my_neopixel_1]
        ;pin: PA9

        ;[neopixel my_neopixel_2]
        ;pin: PB15

        ; [hall_filament_width_sensor]
        ; adc1: PC5
        ; adc2: PB0
        ```

        </details>
    </TabItem>
    <TabItem value="v1-0" label="Manta M8P V1.0">

        <ResourceCard
            title="Manta M8P V1.0 official configuration example"
            fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/Firmware/Klipper/generic-bigtreetech-manta-m8p-V1_0.cfg"
            fileName="generic-bigtreetech-manta-m8p-V1_0.cfg"
        />

        <details>
            <summary>View the full printer.cfg example</summary>

        ```klipper_cfg title="printer.cfg"
        ; This file contains common pin mappings for the BIGTREETECH Manta M8P
        ; To use this config, the firmware should be compiled for the
        ; STM32G0B1 with a "8KiB bootloader" and USB communication.

        ; See docs/Config_Reference.md for a description of parameters.

        ; Motor1
        [stepper_x]
        step_pin: PE2
        dir_pin: PB4
        enable_pin: !PC11
        microsteps: 16
        rotation_distance: 40
        endstop_pin: ^PF3
        position_endstop: 0
        position_max: 235
        homing_speed: 50

        ; Motor2
        [stepper_y]
        step_pin: PF12
        dir_pin: PF11
        enable_pin: !PB3
        microsteps: 16
        rotation_distance: 40
        endstop_pin: ^PF4
        position_endstop: 0
        position_max: 235
        homing_speed: 50

        ; Motor3
        [stepper_z]
        step_pin: PD7
        dir_pin: !PD6
        enable_pin: !PF10
        microsteps: 16
        rotation_distance: 8
        endstop_pin: ^PF5
        position_endstop: 0
        position_max: 270
        position_min: -5.0
        homing_speed: 8
        second_homing_speed: 3
        homing_retract_dist: 3

        ; Motor4 (optional second Z motor, shared Z endstop)
        ; Other uses include a dual carriage, a second extruder motor or an MMU.
        ;[stepper_z1]
        ;step_pin: PD3
        ;dir_pin: PD2
        ;enable_pin: !PD5
        ;microsteps: 16
        ;rotation_distance: 8

        ; Motor5
        [extruder]
        step_pin: PC9
        dir_pin: PC8
        enable_pin: !PD1
        microsteps: 16
        rotation_distance: 33.500
        nozzle_diameter: 0.4
        filament_diameter: 1.75
        heater_pin: PE3 # HE0
        sensor_pin: PA1 # T0
        sensor_type: Generic 3950
        control: pid
        pid_Kp: 22.2
        pid_Ki: 1.08
        pid_Kd: 114
        min_temp: 0
        max_temp: 250

        ;[filament_switch_sensor material_0]
        ;switch_pin: PC1

        ; Motor6
        ;[extruder1]
        ;step_pin: PA10
        ;dir_pin: PD15
        ;enable_pin: !PA15
        ;heater_pin: PB5 # HE1
        ;sensor_pin: PA2 # T1

        ;[filament_switch_sensor material_1]
        ;switch_pin: PC2

        ; Motor7
        ;[extruder2]
        ;step_pin: PD12
        ;dir_pin: PD11
        ;enable_pin: !PD14
        ;heater_pin: PB6 # HE2
        ;sensor_pin: PA3 # T2

        ; Motor8
        ;[extruder3]
        ;step_pin: PD10
        ;dir_pin: PD8
        ;enable_pin: !PD9
        ;heater_pin: PE1 # HE3
        ;sensor_pin: PA4 # T3

        [heater_bed]
        heater_pin: PB7
        sensor_pin: PA0 # TB
        sensor_type: ATC Semitec 104GT-2
        control: watermark
        min_temp: 0
        max_temp: 130

        ; Fan0
        [fan]
        pin: PE6

        ; Fan1
        ;[heater_fan fan1]
        ;pin: PE0

        ; Fan2
        ;[heater_fan fan2]
        ;pin: PC12

        ; Fan3
        ;[heater_fan fan3]
        ;pin: PE5

        ; Fan4
        ;[heater_fan fan4]
        ;pin: PE4
        ;tachometer_pin: PC13

        ; Fan5
        ;[heater_fan fan5]
        ;pin: PB8
        ;tachometer_pin: PC14

        ; Fan6
        ;[heater_fan fan6]
        ;pin: PB9
        ;tachometer_pin: PC15

        [mcu]
        serial: /dev/serial/by-id/usb-Klipper_Klipper_firmware_12345-if00

        [printer]
        kinematics: cartesian
        max_velocity: 300
        max_accel: 3000
        max_z_velocity: 5
        max_z_accel: 100

        ;#######################################
        ; TMC2209 configuration
        ;#######################################

        ; Motor1
        ;[tmc2209 stepper_x]
        ;uart_pin: PC10
        ;#diag_pin: PF3
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor2
        ;[tmc2209 stepper_y]
        ;uart_pin: PF13
        ;#diag_pin: PF4
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor3
        ;[tmc2209 stepper_z]
        ;uart_pin: PF9
        ;#diag_pin: PF5
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor4
        ;[tmc2209 stepper_z1]
        ;uart_pin: PD4
        ;#diag_pin: PC0
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor5
        ;[tmc2209 extruder]
        ;uart_pin: PD0
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor6
        ;[tmc2209 extruder1]
        ;uart_pin: PF8
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor7
        ;[tmc2209 extruder2]
        ;uart_pin: PD13
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor8
        ;[tmc2209 extruder3]
        ;uart_pin: PC7
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ;#######################################
        ; TMC2130 configuration
        ;#######################################

        ; Motor1
        ;[tmc2130 stepper_x]
        ;cs_pin: PC10
        ;spi_bus: spi1
        ;#diag1_pin: PF3
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor2
        ;[tmc2130 stepper_y]
        ;cs_pin: PF13
        ;spi_bus: spi1
        ;#diag1_pin: PF4
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor3
        ;[tmc2130 stepper_z]
        ;cs_pin: PF9
        ;spi_bus: spi1
        ;#diag1_pin: PF5
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor4
        ;[tmc2130 stepper_z1]
        ;cs_pin: PD4
        ;spi_bus: spi1
        ;#diag1_pin: PC0
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor5
        ;[tmc2130 extruder]
        ;cs_pin: PD0
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor6
        ;[tmc2130 extruder1]
        ;cs_pin: PF8
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor7
        ;[tmc2130 extruder2]
        ;cs_pin: PD13
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor8
        ;[tmc2130 extruder3]
        ;cs_pin: PC7
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        [board_pins]
        aliases:
            ; EXP1 header
            EXP1_1=PE9, EXP1_2=PE10,
            EXP1_3=PE11, EXP1_4=PE12,
            EXP1_5=PE13, EXP1_6=PE14,    # Slot in the socket on this side
            EXP1_7=PE15, EXP1_8=PB10,
            EXP1_9=<GND>, EXP1_10=<5V>,

            ; EXP2 header
            EXP2_1=PB14, EXP2_2=PB13,
            EXP2_3=PF7, EXP2_4=PB12,
            EXP2_5=PE7, EXP2_6=PB11,      # Slot in the socket on this side
            EXP2_7=PE8, EXP2_8=<RST>,
            EXP2_9=<GND>, EXP2_10=<NC>

        ; See the sample-lcd.cfg file for definitions of common LCD displays.

        ;[bltouch]
        ;sensor_pin: PB2
        ;control_pin: PB1

        ; Proximity switch
        ;[probe]
        ;pin: PF6

        ;[output_pin ps_on_pin]
        ;pin: PC3

        ;[neopixel my_neopixel_1]
        ;pin: PC6

        ;[neopixel my_neopixel_2]
        ;pin: PA9

        ; [hall_filament_width_sensor]
        ; adc1: PC5
        ; adc2: PB0
        ```

        </details>
    </TabItem>
</Tabs>

### ADXL345

The example uses `PC4` for chip select on V1.1. On V1.0, change `cs_pin` to `PB15`.

```klipper_cfg title="printer.cfg"
[adxl345]
cs_pin: PC4
spi_bus: spi1
```

### Checks before the first homing move

1. For mechanical endstops, run `QUERY_ENDSTOPS`. Press and release each switch in turn, repeating the query while the switch is pressed and again after releasing it. Only the corresponding endstop should change from `open` to `TRIGGERED` and back. For axes that use sensorless homing, configure the virtual endstop and tune the sensitivity separately.
2. Leave room for each axis to move in both directions. Run `STEPPER_BUZZ STEPPER=stepper_x`. Check that the motor turns in the expected direction first and then returns. On a CoreXY printer, testing one XY motor at a time moves the toolhead diagonally. Repeat for the other motion motors using their respective names. Home the printer only after verifying the endstops and motor directions.
