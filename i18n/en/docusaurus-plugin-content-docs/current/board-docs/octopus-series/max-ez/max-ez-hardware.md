---
sidebar_position: 2
description: Octopus Max EZ Hardware
---

# Octopus Max EZ Hardware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning[Disconnect power before wiring]

Disconnect all power sources and USB before changing motors, drivers or jumpers. Check polarity and port voltages before powering on.

:::

## Dimensions

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/max-ez-size-v1.png').default} width="80%"/>

## Pinout

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/max-ez-pinout-v1.png').default} width="100%"/>

## Hardware configuration {/* #hardware-features-and-specifications */}

### USB power {/* #powered-via-usb-port */}

The red D32 LED to the left of the MCU lights up when power is present. Fit the `VUSB` jumper for USB-only power.

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware1.png').default} width="70%"/>

### EZ drive mode configuration

Set the driver communication mode in firmware. No mode jumper is needed.

### TMC driver DIAG pin (sensorless homing)

Fit the DIAG jumper for each axis using sensorless homing. Remove it when using a mechanical endstop.

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware2.png').default} width="70%"/>

### Motor power {/* #driver-power-supply */}

Set each jumper for the voltage rating of the installed driver. Use the high-voltage input only with compatible drivers.

<Tabs groupId="max-ez-power">
    <TabItem value="vbb" label="VBB" default>

        Uses the main power input, up to 24 V.

        <ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/max-ez-driver-vbb.png').default} width="65%"/>

    </TabItem>
    <TabItem value="high-voltage" label="Motor Power">

        Uses the motor power input, up to 56 V.

        <ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/max-ez-driver-hv.png').default} width="65%"/>

    </TabItem>
</Tabs>

### Fan voltage {/* #fan-voltage-selection */}

Select 5 V, 12 V or 24 V to match the fan rating. `MFAN` and `FAN6` share `VFAN6`, so use fans with the same voltage rating.

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware5.png').default} width="70%"/>

### Thermistor jumpers {/* #100k-ntc-or-pt1000-jumper-configuration */}

- 100K NTC: Leave the corresponding jumper open. TH0 through TH3 use a $4.7\,\mathrm{k\Omega}$ (0.1%) pull-up by default.
- PT1000: Fit the corresponding jumper to add a $4.12\,\mathrm{k\Omega}$ (0.1%) resistor in parallel. The effective pull-up is about $2.2\,\mathrm{k\Omega}$. This method is less accurate than a MAX31865.

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware6.png').default} width="70%"/>

### BLTouch {/* #bltouch-wiring */}

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware7.png').default} width="70%"/>

### Automatic power-off (Relay V1.2) {/* #automatic-power-off-module-v12-wiring */}

Disconnect mains power before wiring.

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware8.png').default} width="70%"/>

### MINI12864 / TFT {/* #mini12864--tft-screen */}

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware9.png').default} width="70%"/>

### NeoPixel

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware10.png').default} width="70%"/>

### Filament sensor {/* #filament-sensors */}

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware11.png').default} width="70%"/>

### Proximity switch

Set the jumper for the sensor output type. The diagrams show a 24 V supply.

<Tabs groupId="maxez-pro-switch">
    <TabItem value="npn" label="NPN" default>

        Normally open NPN example. Leave the jumper open.

        <ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware12.png').default} width="70%"/>

    </TabItem>
    <TabItem value="pnp" label="PNP">

        Normally closed PNP example. Fit the jumper.

        <ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware13.png').default} width="70%"/>

    </TabItem>
</Tabs>

### Four-wire PWM fans and liquid cooling {/* #4-pin-pwm-fan-or-water-cooling */}

The example uses a 12 V supply.

<ImageView src={require('@site/docs/board-docs/octopus-series/max-ez/img/Octopus_MAX_EZ_Hardware14.png').default} width="70%"/>
