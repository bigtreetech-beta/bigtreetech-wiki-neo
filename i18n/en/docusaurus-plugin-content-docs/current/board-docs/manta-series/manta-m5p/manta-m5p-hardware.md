---
sidebar_position: 2
description: Manta M5P Hardware
---

# Manta M5P Hardware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning

Disconnect power and USB before wiring the board, inserting or removing drivers, or changing jumpers.

:::

## Hardware Dimensions

<ResourceCard
    title="Manta M5P 3D model"
    fileType="STEP"
    fileUrl="https://github.com/bigtreetech/Manta-M5P/blob/master/3D/BIGTREETECH%20MANTA%20M5P-step.rar"
    fileName="BIGTREETECH MANTA M5P-step.rar"
/>

<Tabs groupId="m5p-dim">
    <TabItem value="m5p-dim-1" label="Front Dimensions" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_Dimension1.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m5p-dim-2" label="Back Dimensions">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_Dimension2.png').default} width="80%"/>
    </TabItem>
</Tabs>

## Pinout

<ResourceCard
    title="Manta M5P V1.0 schematic"
    fileUrl="https://github.com/bigtreetech/Manta-M5P/blob/master/Hardware/BIGTREETECH%20MANTA%20M5P%20V1.0-SCH.pdf"
    fileName="BIGTREETECH MANTA M5P V1.0-SCH.pdf"
/>

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-pinout.png').default} width="100%"/>

## Stepper Motor Driver

### Drive Modes

<Tabs groupId="m5p-stepper-driver">
    <TabItem value="tmc-uart" label="UART Mode" default>
        <ImageView
            src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-driver-uart.png').default}
            alt="" width="80%"
        />
    </TabItem>
    <TabItem value="tmc-spi" label="SPI Mode">
        <ImageView
            src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-driver-spi.png').default}
            alt="" width="80%"
        />
    </TabItem>
    <TabItem value="step-dir" label="STEP/DIR Mode">
        Set the microstep jumpers for the desired resolution. Use `MS1` through `MS3` for the A4988 and `MS0` through `MS2` for the DRV8825. For either driver, use a jumper to short `RST` and `SLP`.
        <ImageView
            src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-driver-step.png').default}
            alt="" width="80%"
        />
    </TabItem>
</Tabs>

### TMC Sensorless Homing

Fit the DIAG jumper for each axis that uses sensorless homing. Remove it for any axis that uses a mechanical endstop.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-sensorless.png').default} width="80%"/>

### Selecting the Drive Voltage

:::warning

Before using a separate 48 V supply, verify that the drivers support 48 V and set the jumpers as shown. Connect the 48 V supply only to the dedicated motor power input. Never connect it to the main power input or the heated bed output.

:::

<Tabs groupId="m5p-driver-power">
    <TabItem value="m5p-power-24" label="Use 24 V PSU" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-driver-24.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m5p-power-48" label="Use 48 V PSU">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-driver-48.png').default} width="80%"/>
    </TabItem>
</Tabs>

## Core Board

### Core Board Install

Disconnect power before installing or removing the compute module. Keep the area around it well ventilated. For sustained heavy workloads, consider adding a heatsink or fan.

<Tabs groupId="m5p-cm">
    <TabItem value="m5p-cm-rpi" label="Use RPI CM4/CM5" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/m5p_cm_rpi.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m5p-cm-cb" label="Use CB1/CB2">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/m5p_cm_cb.png').default} width="80%"/>
    </TabItem>
</Tabs>

### SD Card Slots

The M5P motherboard has two SD card slots with different purposes: SOC-Card is on the front, and MCU-Card is on the back. The straight-on product photos below show the slot locations on the front and back of the M5P V1.0.

<ImageView
    src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-soc-card.webp').default}
    width="100%"
/>

<ImageView
    src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-mcu-card.webp').default}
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

The red D22 LED to the left of the MCU lights up when the board has power. Fit the VUSB jumper only when using USB power.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_USB_PS.png').default} width="45%"/>

### GPIO (40 Pin)

The diagram below shows the Raspberry Pi CM4 pinout. For a CB1, use the [CB1 40-pin GPIO table](../../iot-series/iot-cb1/iot-cb1-hardware.md#40-pin-gpio).

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-cm4-gpio.webp').default} width="100%"/>

### DSI / CSI Connect

On the CM4, the DSI and CSI ports on the board correspond to DSI1 and CSI1, respectively. After connecting the cables, follow [CM4 peripheral setup](../manta-core-image-rpi.md#cm4-peripheral-setup) to configure the drivers. The CB1 does not support these ports.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_DSI.png').default} width="100%"/>

## Fans

### Fan Voltage Selection

Configure the Output Voltage Using Jumper Caps

:::warning

Before selecting a voltage, please confirm the fan's operating voltage.

:::

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-fan-voltage.png').default} width="40%"/>

## Sensors

### BLTouch

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_BLTouch_Wiring.png').default} width="80%"/>

### Temperature Sensor Setup ($100\,\mathrm{k}\Omega$ NTC or PT1000)

For a $100\,\mathrm{k}\Omega$ NTC thermistor on TH0–TH1, remove the corresponding PT jumper. The pull-up is $4.7\,\mathrm{k}\Omega$ (0.1%). Use `pullup_resistor: 4700` in Klipper.

:::info[Use PT1000]

For a PT1000, fit the corresponding PT jumper to select a $2.2\,\mathrm{k}\Omega$ pull-up. Set `sensor_type: PT1000` and `pullup_resistor: 2200` in the corresponding Klipper section.

This connection is less accurate than a MAX31865 module.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_100K.png').default} width="20%"/>

:::

### Filament sensor

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_Filament.png').default} width="80%"/>

### Proximity Switch Wiring

Fit the `Pull UP` jumper for the PNP proximity switch shown below.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_Proximity-PNP.png').default} width="80%"/>

:::info[NPN Proximity Switch]

NPN proximity switches do not require a `Pull-Up` jumper cap.

:::

## Other Hardware

### NeoPixel

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_RGB_Wiring.png').default} width="80%"/>

### LCD Wiring (EXP1 / EXP2)

Connect EXP1 and EXP2 on the display to the matching headers on the board.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/manta-m5p-lcd.webp').default} width="80%"/>
