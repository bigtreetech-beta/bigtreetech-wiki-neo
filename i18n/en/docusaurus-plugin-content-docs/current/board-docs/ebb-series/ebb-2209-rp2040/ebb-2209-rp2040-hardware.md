---
sidebar_position: 2
description: Power, wiring and sensor selection
---

# EBB SB2209 CAN (RP2040) Hardware

:::warning[Disconnect power before wiring]

Turn off the printer and disconnect VIN and USB before connecting motors, heaters or jumpers. Check polarity against the pinout. USB power is for the MCU only and cannot power the heater or motor.

:::

## Pinout {/* #pinout */}

<ImageView src={require('@site/docs/board-docs/ebb-series/ebb-2209-rp2040/img/ebb-2209-rp2040-pinout.png').default} width="90%"/>

## Power and CAN

1. For normal operation connect power to VIN and GND. Fit the `USB_5V` jumper for flashing with USB power alone. Unplug USB and remove the jumper afterwards.
2. Connect CANH and CANL as shown in the pinout. Select RX `gpio4` and TX `gpio5` in the firmware.

Fit the `120R` jumper only when the toolboard is at an end of the CAN bus. See [CAN wiring and termination](../ebb-can.mdx#wiring).

## Motor and hotend

Install the driver heatsink and connect the two motor coil pairs according to the pinout. Connect the heater to `HE0`. Leave enough slack for toolhead travel without straining the connectors.

### TH0

Connect the thermistor to `TH0` and set `sensor_type` in `[extruder]` for the installed sensor. The onboard temperature sensor uses `gpio28`. The hotend uses `gpio27`.

### MAX31865

For boards fitted with a MAX31865, connect the probe to the dedicated input. With power off, set the numbered switches using the `ON` marking on the switch.

| Probe | 1 | 2 | 3 | 4 | `rtd_nominal_r` | `rtd_reference_r` | `rtd_num_of_wires` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PT100 (2-wire) | ON | ON | ON | OFF | 100 | 430 | 2 |
| PT1000 (2-wire) | ON | ON | OFF | ON | 1000 | 4300 | 2 |
| PT100 (4-wire) | OFF | OFF | ON | OFF | 100 | 430 | 4 |
| PT1000 (4-wire) | OFF | OFF | OFF | ON | 1000 | 4300 | 4 |

## Fans and LED strip

Verify alignment before plugging in the EBB SB0000 CAN daughterboard. The blower and axial fan share a voltage selector and must have the same voltage rating. Select 5 V, 12 V or VIN as marked on the board. Set the 4-wire fan voltage separately. Select only one supply per group.

| Connector | Signal pins |
| --- | --- |
| 2-wire fans | `gpio13` / `gpio14` |
| 4-wire fan | PWM `gpio15`, tachometer `gpio12` |
| NeoPixel | `gpio16` |

## Probe and endstop

- Use `gpio21` for the BLTouch sensor, `gpio22` for control and `gpio24` for the X endstop.
- The fan and proximity switch share `gpio6`. Select `IND` for the switch or `FAN` for the fan. Fit `NPN` for an NPN switch and remove it for PNP. Do not enable both functions at once.

See the [StealthBurner assembly guide](https://github.com/bigtreetech/EBB/blob/master/EBB%20SB2209%20CAN%20%28RP2040%29/Build%20Guide/EBB%20SB2209%20CAN%20V1.0%EF%BC%88RP2040%EF%BC%89Build%20Guide_20250508.pdf) for assembly diagrams and cable lengths.
