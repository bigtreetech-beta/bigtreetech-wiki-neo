---
sidebar_position: 3
description: Klipper pin assignments and startup checks for EBB36 CAN
---

# EBB36 CAN Firmware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## Flash Klipper firmware

:::danger[EBB36 / EBB42 V1.1]

On V1.1, entering DFU drives the heater output `PA2` high. Switch off the printer, disconnect VIN from the toolboard and make sure the heater cannot receive power. Power only the MCU over USB. Exit DFU and verify the board configuration before reconnecting the wiring with power off.

:::

| Revision | Build and flash instructions | CAN RX / TX | Heater pin |
| --- | --- | --- | --- |
| V1.0 | [STM32F072](../ebb-firmware-f072.md) | PB8 / PB9 | PB1 |
| V1.1 | [STM32G0B1](../ebb-firmware-g0b1.md) | PB0 / PB1 | PA2 |
| V1.2 | [STM32G0B1](../ebb-firmware-g0b1.md) | PB0 / PB1 | PB13 |

## Connect the toolboard

Configure `[mcu EBBCan]` in `printer.cfg`. Choose either CAN or USB and replace the example UUID or serial path with the actual value.

- CAN: Follow [CAN setup](../ebb-can.mdx) to configure `can0` and find the toolboard UUID.
- USB: Run `ls /dev/serial/by-id/` and replace the `canbus_uuid:` line below with `serial: /dev/serial/by-id/...`.

```klipper_cfg
[mcu EBBCan]
canbus_uuid: 11aa22bb33cc
```

## Klipper configuration reference

The examples below show pin assignments. Merge settings into existing sections without duplicating section names. Keep your printer's extruder gearing, nozzle diameter, temperature control and temperature limits. Set `run_current` for your motor and verify its direction.

The thermistor example is for an EPCOS 100K B57560G104F only. For another sensor, follow the hardware page and the instructions below before starting Klipper.

<Tabs groupId="ebb-36-gen1-pins" queryString="revision">
    <TabItem value="v1-2" label="V1.2" default>

        ```klipper_cfg
        [adxl345]
        cs_pin: EBBCan:PB12
        spi_bus: spi2_PB2_PB11_PB10
        axes_map: x,y,z

        [extruder]
        step_pin: EBBCan:PD0
        dir_pin: !EBBCan:PD1
        enable_pin: !EBBCan:PD2
        heater_pin: EBBCan:PB13
        sensor_type: EPCOS 100K B57560G104F
        sensor_pin: EBBCan:PA3

        [fan]
        pin: EBBCan:PA0

        [heater_fan hotend_fan]
        pin: EBBCan:PA1
        heater: extruder
        heater_temp: 50.0

        [tmc2209 extruder]
        uart_pin: EBBCan:PA15
        run_current: 0.650
        ```

        <ResourceCard
            title="EBB36 CAN V1.2 Klipper configuration example"
            fileUrl="https://github.com/bigtreetech/EBB/blob/master/EBB%20CAN%20V1.1%20and%20V1.2%20%28STM32G0B1%29/sample-bigtreetech-ebb-canbus-v1.2.cfg"
            fileName="sample-bigtreetech-ebb-canbus-v1.2.cfg"
        />

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        ```klipper_cfg
        [adxl345]
        cs_pin: EBBCan:PB12
        spi_bus: spi2_PB2_PB11_PB10
        axes_map: x,y,z

        [extruder]
        step_pin: EBBCan:PD0
        dir_pin: !EBBCan:PD1
        enable_pin: !EBBCan:PD2
        heater_pin: EBBCan:PA2
        sensor_type: EPCOS 100K B57560G104F
        sensor_pin: EBBCan:PA3

        [fan]
        pin: EBBCan:PA0

        [heater_fan hotend_fan]
        pin: EBBCan:PA1
        heater: extruder
        heater_temp: 50.0

        [tmc2209 extruder]
        uart_pin: EBBCan:PA15
        run_current: 0.650
        ```

        <ResourceCard
            title="EBB36 CAN V1.1 Klipper configuration example"
            fileUrl="https://github.com/bigtreetech/EBB/blob/master/EBB%20CAN%20V1.1%20and%20V1.2%20%28STM32G0B1%29/sample-bigtreetech-ebb-canbus-v1.1.cfg"
            fileName="sample-bigtreetech-ebb-canbus-v1.1.cfg"
        />

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        ```klipper_cfg
        [adxl345]
        cs_pin: EBBCan:PB12
        spi_bus: spi2
        axes_map: x,y,z

        [extruder]
        step_pin: EBBCan:PA9
        dir_pin: !EBBCan:PA8
        enable_pin: !EBBCan:PA10
        heater_pin: EBBCan:PB1
        sensor_type: EPCOS 100K B57560G104F
        sensor_pin: EBBCan:PA0

        [fan]
        pin: EBBCan:PA1

        [heater_fan hotend_fan]
        pin: EBBCan:PA2
        heater: extruder
        heater_temp: 50.0

        [tmc2209 extruder]
        uart_pin: EBBCan:PA13
        run_current: 0.650
        ```

        <ResourceCard
            title="EBB36 CAN V1.0 Klipper configuration example"
            fileUrl="https://github.com/bigtreetech/EBB/blob/master/EBB%20CAN%20V1.0%20%28STM32F072%29/sample-bigtreetech-ebb-canbus-v1.0.cfg"
            fileName="sample-bigtreetech-ebb-canbus-v1.0.cfg"
        />

    </TabItem>
</Tabs>

### Temperature sensor

For TH0, set `pullup_resistor` for the actual jumper position. For example, with a PT1000 and a $2.2\,\mathrm{k\Omega}$ pull-up, keep the TH0 pin for the board revision and set these options in `[extruder]`.

```klipper_cfg
sensor_type: PT1000
pullup_resistor: 2200
```

For MAX31865, remove the TH0 `sensor_type`, `sensor_pin` and `pullup_resistor` settings. Use the following parameters in `[extruder]` for a two-wire PT100. For other probes, change all three `rtd_` settings according to the [switch table](./ebb-36-hardware.md#max31865).

<Tabs groupId="ebb-36-gen1-pins" queryString="revision">
    <TabItem value="v1-2" label="V1.2" default>

        ```klipper_cfg
        sensor_type: MAX31865
        sensor_pin: EBBCan:PA4
        spi_bus: spi1
        rtd_nominal_r: 100
        rtd_reference_r: 430
        rtd_num_of_wires: 2
        ```

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        ```klipper_cfg
        sensor_type: MAX31865
        sensor_pin: EBBCan:PA4
        spi_bus: spi1
        rtd_nominal_r: 100
        rtd_reference_r: 430
        rtd_num_of_wires: 2
        ```

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        ```klipper_cfg
        sensor_type: MAX31865
        sensor_pin: EBBCan:PA15
        spi_bus: spi1a
        rtd_nominal_r: 100
        rtd_reference_r: 430
        rtd_num_of_wires: 2
        ```

    </TabItem>
</Tabs>

### Optional peripherals

Enable only installed peripherals. For BLTouch, set `sensor_pin` and `control_pin` in `[bltouch]`. Set and calibrate `z_offset` for the installation. Verify probe triggering before use.

Set `switch_pin` to match the filament sensor wiring. The table follows the official sample configuration. If you wired a single runout switch to `PB3` as shown in the V1.1 / V1.2 hardware diagram, use `switch_pin: EBBCan:PB3` and disable any motion sensor configuration using that pin.

| Function | V1.0 | V1.1 / V1.2 |
| --- | --- | --- |
| BLTouch `sensor_pin` | `^EBBCan:PA5` | `^EBBCan:PB8` |
| BLTouch `control_pin` | `EBBCan:PA4` | `EBBCan:PB9` |
| NeoPixel | `EBBCan:PA3` | `EBBCan:PD3` |
| Filament switch | `EBBCan:PB6` | `EBBCan:PB4` |
| Filament motion sensor | `^EBBCan:PB7` | `^EBBCan:PB3` |

To measure resonance, set `accel_chip: adxl345` and a safe `probe_points` location within the build area in `[resonance_tester]`. If other accelerometers are installed, give them distinct names and select the sensor to use.

## First power-up checks

1. Save the configuration and run `FIRMWARE_RESTART`. Check that the board connects and the temperature is stable near room temperature. Do not heat if the reading is abnormal.
2. Check the fans and sensors individually. Run `ACCELEROMETER_QUERY` to check the ADXL345 and adjust `axes_map` for the mounting orientation.
3. Verify the heater pin and thermal limits, then supervise the first heat-up. Cut power immediately if the hotend heats without a command.
