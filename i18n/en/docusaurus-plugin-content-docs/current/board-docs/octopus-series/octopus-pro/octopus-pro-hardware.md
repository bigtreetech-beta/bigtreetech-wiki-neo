---
sidebar_position: 2
description: Octopus Pro Hardware
---

# Octopus Pro Hardware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning[Disconnect power before wiring]

Disconnect all power sources and USB before changing motors, drivers or jumpers. Check polarity and port voltages before powering on.

:::

## Dimensions

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-dimensions.webp').default} width="80%"/>

## Pinout

Select the pinout by PCB revision. V1.0 / V1.0.1 use an RJ11 CAN connector. V1.1 uses a two-pin XH2.54 connector.

<Tabs groupId="octopus-pro-board" queryString="board">
    <TabItem value="v1-0" label="V1.0 / V1.0.1" default>

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-v1-0-pinout.webp').default} width="100%"/>

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-v1-1-pinout.webp').default} width="100%"/>

    </TabItem>
</Tabs>

| Signal | V1.0 / V1.0.1 | V1.1 |
| --- | --- | --- |
| HE0 | PA2 | PA0 |
| HE2 | PB10 | PB0 |
| MOTOR3 EN | PA0 | PA2 |
| RGB | PB0 | PB10 |

## Hardware configuration {/* #hardware-feature-configuration */}

### Power inputs

| Terminal | Supply | Input voltage |
| --- | --- | --- |
| `POWER` | Mainboard | DC 15–24 V |
| `MOTOR_POWER` | Motors | DC 12–56 V |
| `BED_POWER` | Heated bed | DC 12–24 V |

Do not connect 12 V to `POWER`. Use a common ground for multiple supplies. Connect the heated bed to `BED_OUT` and verify polarity against the markings on the underside.

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-power.webp').default} width="80%"/>

### USB power {/* #usb-power-supply */}

Fit the USB power jumper to power the MCU from USB-C alone. With the jumper removed, the board needs main power even for USB communication.

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-usb-power.webp').default} width="80%"/>

### Automatic power-off {/* #automatic-power-off-wiring */}

:::danger[Relay V1.2]

The relay input can remain live after it switches off the board. Disconnect mains power before wiring.

:::

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-relay.webp').default} width="80%"/>

### Power loss detection

Connect the power loss detection signal to `POWER_DET`. Check the supply and ground connections against the diagram.

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-power-loss.webp').default} width="80%"/>

### BLTouch {/* #bl-touch */}

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-bltouch.webp').default} width="80%"/>

### Proximity switch

Connect the sensor to `PROBE` (signal `PC5`). Match the supply voltage to the sensor and set the pull-up jumper for its output type. For an open-collector NPN output that requires a pull-up, use the jumper shown to enable the onboard $12\,\mathrm{k\Omega}$ resistor.

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-probe.webp').default} width="80%"/>

### NeoPixel

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-neopixel.webp').default} width="80%"/>

### Raspberry Pi

Use a USB-C data cable or wire UART2 as shown. For UART, cross TX and RX and connect the grounds.

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-uart.webp').default} width="80%"/>

### Stepper driver modes {/* #motor-driver-configuration */}

<Tabs groupId="octopus-stepper-driver">
    <TabItem value="tmc-uart" label="UART" default>

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-driver-uart.webp').default} width="80%"/>

    </TabItem>
    <TabItem value="tmc-spi" label="SPI">

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-driver-spi.webp').default} width="80%"/>

    </TabItem>
    <TabItem value="step-dir" label="STEP/DIR">

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-driver-step-dir.webp').default} width="80%"/>

        Set the microstep jumpers for the installed driver. For the A4988 or DRV8825, also use a jumper to short `RST` and `SLP`.

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-driver-step-dir-config.webp').default} width="80%"/>

    </TabItem>
</Tabs>

### Motor power {/* #motor-drive-voltage-selection */}

Set each jumper for the voltage rating of the installed driver. Use the high-voltage input only with compatible drivers.

<Tabs groupId="octopus-pro-power">
    <TabItem value="vbb" label="VBB" default>

        Uses `POWER` (DC 15–24 V).

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-driver-vbb.webp').default} width="65%"/>

    </TabItem>
    <TabItem value="high-voltage" label="Motor Power">

        Uses `MOTOR_POWER` (DC 12–56 V).

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-driver-hv.webp').default} width="65%"/>

    </TabItem>
</Tabs>

### Fan and proximity switch voltages {/* #fan-voltage-selection */}

Set the supply voltage separately for the six PWM fans, two always-on fans and proximity switch. Select only one voltage per port.

<Tabs groupId="octopus-fan-v">
    <TabItem value="24v-fan" label="24 V" default>

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-fan-24.webp').default} width="80%"/>

    </TabItem>
    <TabItem value="12v-fan" label="12 V">

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-fan-12.webp').default} width="80%"/>

    </TabItem>
    <TabItem value="5v-fan" label="5 V">

        <ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-fan-5.webp').default} width="80%"/>

    </TabItem>
</Tabs>

### TMC StallGuard {/* #tmc-stallguard-jumpers-configuration */}

For sensorless homing, fit the corresponding DIAG jumper to route the driver signal to the endstop input. Remove it when using a mechanical switch.

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-tmc-diag.webp').default} width="80%"/>

### MAX31865 {/* #max-31865 */}

Set the DIP switches for the sensor type and wire count.

<ImageView src={require('@site/docs/board-docs/octopus-series/octopus-pro/img/octopus-pro-max31865.webp').default} width="55%"/>

| Sensor | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| PT100 (2-wire) | ON | ON | ON | OFF |
| PT1000 (2-wire) | ON | ON | OFF | ON |
| PT100 (4-wire) | OFF | OFF | ON | OFF |
| PT1000 (4-wire) | OFF | OFF | OFF | ON |
