---
sidebar_position: 2
description: EBB36 CAN pinout and wiring
---

# EBB36 CAN Hardware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning[Disconnect power before wiring]

Turn off the printer and disconnect VIN and USB before connecting motors, heaters or jumpers. Check polarity against the pinout. USB power is for the MCU only and cannot power the heater or motor.

:::

## Dimensions

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_Diagram.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_Diagram.png').default} width="60%"/>

    </TabItem>
</Tabs>

## Pinout {/* #pinout */}

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_Pin.png').default} width="76%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_Pin.png').default} width="76%"/>

    </TabItem>
</Tabs>

| Revision | CAN RX / TX | Heater | TH0 |
| --- | --- | --- | --- |
| V1.0 | PB8 / PB9 | PB1 | PA0 |
| V1.1 | PB0 / PB1 | PA2 | PA3 |
| V1.2 | PB0 / PB1 | PB13 | PA3 |

## Hardware configuration

### USB power

Fit `VUSB` only when using USB alone to power the MCU. Unplug USB and remove the jumper before restoring VIN.

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_USB_Power.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_USB_Power.png').default} width="60%"/>

    </TabItem>
</Tabs>

:::danger[EBB36 / EBB42 V1.1]

On V1.1, entering DFU drives the heater output `PA2` high. Switch off the printer, disconnect VIN from the toolboard and make sure the heater cannot receive power. Power only the MCU over USB. Exit DFU and verify the board configuration before reconnecting the wiring with power off.

:::

### CAN

Fit the `120R` jumper only when the toolboard is at an end of the CAN bus. See [CAN wiring and termination](../ebb-can.mdx#wiring).

## Hardware installation

Connect the extruder motor to the motor output and the heater cartridge to the heater output. The fan supply comes from VIN. Match the fan voltage rating to the input voltage.

### TH0

- 100K NTC: Leave the `2.2K` jumper open for a $4.7\,\mathrm{k\Omega}$ pull-up. Match `sensor_type` to the thermistor and set `pullup_resistor` to `4700`.
- PT1000: On boards with a pull-up selector, fit the jumper and set `sensor_type: PT1000` and `pullup_resistor: 2200`. For the MAX31865 input, use the table below.

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_PT100.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_PT100.png').default} width="60%"/>

    </TabItem>
</Tabs>

### MAX31865

For boards fitted with a MAX31865, connect the probe to the dedicated input. With power off, set the numbered switches using the `ON` marking on the switch.

| Probe | 1 | 2 | 3 | 4 | `rtd_nominal_r` | `rtd_reference_r` | `rtd_num_of_wires` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PT100 (2-wire) | ON | ON | ON | OFF | 100 | 430 | 2 |
| PT1000 (2-wire) | ON | ON | OFF | ON | 1000 | 4300 | 2 |
| PT100 (4-wire) | OFF | OFF | ON | OFF | 100 | 430 | 4 |
| PT1000 (4-wire) | OFF | OFF | OFF | ON | 1000 | 4300 | 4 |

The diagrams show two-wire and four-wire connections, respectively.

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_TwoW.png').default} width="45%"/>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_FourW.png').default} width="45%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_TwoW.png').default} width="45%"/>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_FourW.png').default} width="45%"/>

    </TabItem>
</Tabs>

### BLTouch

Match the signal, power and ground pins. Calibrate probe offsets for the installation.

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_BLTouch.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_BLTouch.png').default} width="60%"/>

    </TabItem>
</Tabs>

### Filament sensor

The diagrams show a single runout switch wired to `PB6` on V1.0 or `PB3` on V1.1 / V1.2. For the dual-signal setup in the official example on V1.1 / V1.2, wire the runout switch to `PB4` and the motion sensor to `PB3`. Match `switch_pin` to the wiring and use a separate signal pin for each sensor.

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_Broke.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_Broke.png').default} width="60%"/>

    </TabItem>
</Tabs>

### NeoPixel

Match `5V`, data and `GND`. Connect the data wire to the input end of the strip.

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/G0B1/EBB_G0B1_RGB.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/072/EBB_072_RGB.png').default} width="60%"/>

    </TabItem>
</Tabs>
