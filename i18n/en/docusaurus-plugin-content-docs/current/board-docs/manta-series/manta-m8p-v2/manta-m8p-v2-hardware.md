---
sidebar_position: 2
description: Manta M8P V2 Hardware Configuration
---

# Manta M8P V2 Hardware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning

Disconnect power and USB before wiring the board, inserting or removing drivers, or changing jumpers.

:::

## Hardware Dimensions

<ResourceCard
    title="Manta M8P V2.0 3D model"
    fileType="STEP"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V2.0/3D/BIGTREETECH%20MANTA%20M8P%20V2.0.zip"
    fileName="BIGTREETECH MANTA M8P V2.0.zip"
/>

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p-v2-dimensions.png').default} width="100%"/>

## Pinout

<ResourceCard
    title="Manta M8P V2.0 schematic"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V2.0/Hardware/BIGTREETECH%20MANTA%20M8P%20V2.0-SCH.pdf"
    fileName="BIGTREETECH MANTA M8P V2.0-SCH.pdf"
/>

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p-v2-pinout.png').default} width="100%"/>

## Stepper Motor Drivers

### Motor Driver Configuration (SPI / UART)

<Tabs groupId="m8p-v2-stepper-driver">
    <TabItem value="tmc-uart" label="UART Mode" default>
        <ImageView
            src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_tmc_uart.png').default}
            alt="" width="100%"
        />
    </TabItem>
    <TabItem value="tmc-spi" label="SPI Mode">
        <ImageView
            src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_tmc_spi.png').default}
            alt="" width="100%"
        />
    </TabItem>
    <TabItem value="step-dir" label="STEP/DIR Mode">
        Set the microstep jumpers for the desired resolution. Use `MS1` through `MS3` for the A4988 and `MS0` through `MS2` for the DRV8825. For either driver, use a jumper to short `RST` and `SLP`.

        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_step-dir.png').default} width="100%"/>
    </TabItem>
</Tabs>

### Driver Voltage Selection

:::warning

For a separate 48 V supply, verify the driver rating, set the jumpers as shown and connect the supply to the dedicated motor power input. Never connect 48 V to the board or bed power input.

:::

<Tabs groupId="m8p-v2-driver-power">
    <TabItem value="m8p-power-24" label="Using a 24 V Power Supply" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/M8P_driver_24.png').default} width="100%"/>
    </TabItem>
    <TabItem value="m8p-power-48" label="Using a 48 V Power Supply">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/M8P_driver_48.png').default} width="100%"/>
    </TabItem>
</Tabs>

### TMC Sensorless Homing

Fit the DIAG jumper for each axis that uses sensorless homing. Remove it for any axis that uses a mechanical endstop.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_tmc_sensorless.png').default} width="100%"/>

## Compute Module

### Compute Module Installation

Disconnect power before installing or removing the compute module. Keep the area around it well ventilated. For sustained heavy workloads, consider adding a heatsink or fan.

<Tabs groupId="m8p-v2-cm">
    <TabItem value="m8p-cm-rpi" label="Using Raspberry Pi CM4/CM5" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/M8P-v2_cm_rpi.png').default} width="100%"/>
    </TabItem>
    <TabItem value="m8p-cm-cb" label="Using CB1/CB2">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/M8P-v2_cm_cb.png').default} width="100%"/>
    </TabItem>
</Tabs>

### SD Card Slots

The M8P V2.0 motherboard has two microSD card slots with different purposes. The product photo below shows the back of the V2.0 and marks the SOC-Card and MCU-Card locations. Do not mix up the system card and the MCU firmware card.

<ImageView
    src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/manta-m8p-v2-sd-cards.webp').default}
    width="100%"
/>

| Slot | Purpose |
| --- | --- |
| SOC-Card | Stores the system image for compute modules that use a microSD card. It is not used to update the motherboard MCU firmware. |
| MCU-Card | Updates the motherboard MCU firmware. It is not the compute module's system card slot. |

:::warning[MCU-Card Requirements]

Updating firmware through the MCU-Card requires the factory-installed bootloader to remain on the motherboard. If the bootloader is erased or overwritten, this slot cannot perform firmware updates. First restore the factory bootloader for this board model and hardware revision by another flashing method.

:::

### USB Power

After powering on the M8P motherboard, the LED in the lower-left corner lights up to indicate normal power. VUSB, located in the middle of the board, is the power selection header. Short it with a jumper cap only when powering the motherboard via USB or supplying power to external devices via USB.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_usb.png').default} width="50%"/>

### DSI / CSI Connections

On the CM4, the DSI and CSI ports on the board correspond to DSI1 and CSI1, respectively. After connecting the cables, follow [CM4 peripheral setup](../manta-core-image-rpi.md#cm4-peripheral-setup) to configure the drivers. The CB1 does not support these ports.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_dsi.png').default} width="100%"/>

## Fans

### Fan Voltage Selection

Set the jumpers to match the fans' rated voltages.

:::warning

`FAN6` and the proximity switch share the same supply voltage. Before changing the voltage for `FAN6`, check that both the fan and the proximity switch support the selected voltage.

:::

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_cnc.png').default} width="100%"/>

### PWM Fan Wiring (4-Pin)

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_4pin_fan.png').default} width="60%"/>

## Sensors

### Temperature Sensor Setup ($100\,\mathrm{k}\Omega$ NTC or PT1000)

For a $100\,\mathrm{k}\Omega$ NTC thermistor on TH0–TH3, remove the corresponding PT jumper. The pull-up is $4.7\,\mathrm{k}\Omega$ (0.1%). Use `pullup_resistor: 4700` in Klipper.

:::info

For a PT1000, fit the corresponding PT jumper to select a $2.2\,\mathrm{k}\Omega$ pull-up. Set `sensor_type: PT1000` and `pullup_resistor: 2200` in the corresponding Klipper section.

This connection is less accurate than a MAX31865 module.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_100k.png').default} width="20%"/>

:::

### BLTouch

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_bltouch.png').default} width="100%"/>

### Proximity Switch Wiring

The `FAN6` voltage jumper also sets the supply voltage for the proximity switch. Before connecting the switch, check that it supports the selected voltage.

<Tabs groupId="m8p-v2-proximity">
    <TabItem value="m8p-v2-proximity-npn" label="NPN Proximity Switch" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_proximity1.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m8p-v2-proximity-pnp" label="PNP Proximity Switch">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_proximity.png').default} width="80%"/>
    </TabItem>
</Tabs>

### I2C Wiring (Temperature and Humidity Sensor)

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_i2c.png').default} width="80%"/>

## Other Hardware

### MINI12864 V2.0 Wiring

With power disconnected, use an FPC cable to connect the `EXP` connector on the board to the `Display` connector on the screen. Leave `EXP1` and `EXP2` disconnected. Align the `5V` and `SD-MISO` pins at both ends as shown, then lock the cable in place.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/manta-m8p-v2-mini12864.webp').default} width="100%"/>

### NeoPixel

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_rgb.png').default} width="80%"/>

### Servo Wiring

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p_v2_0_servo.png').default} width="80%"/>

### Relay V1.2 Module

With power disconnected, connect the Relay V1.2 control cable to the board as shown.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/manta-m8p-v2-relay.webp').default} width="80%"/>
