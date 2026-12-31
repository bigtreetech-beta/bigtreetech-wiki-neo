---
sidebar_position: 2
description: Manta M4P Hardware
---

# Manta M4P Hardware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning

Disconnect power and USB before wiring the board, inserting or removing drivers, or changing jumpers.

:::

## Hardware Dimensions

<ResourceCard
    title="Manta M4P V2.1 3D model"
    fileUrl="https://github.com/bigtreetech/Manta-M4P/blob/master/3D/BIGTREETECH_Manta_M4P_V2.1_220608_3D.step"
    fileName="BIGTREETECH_Manta_M4P_V2.1_220608_3D.step"
/>

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_Size.webp').default} width="100%"/>

## Pinout

<ResourceCard
    title="Manta M4P V2.1 schematic"
    fileUrl="https://github.com/bigtreetech/Manta-M4P/blob/master/Hardware/bigtreetech_manta_m4p_v2.1_220608_SCH.pdf"
    fileName="bigtreetech_manta_m4p_v2.1_220608_SCH.pdf"
/>

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_Pinout.webp').default} width="100%"/>

## Stepper Motor Driver

### Drive Modes

<Tabs groupId="m4p-stepper-driver">
    <TabItem value="tmc-uart" label="UART Mode" default>
        <ImageView
            src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_TMC_UART_Mode.webp').default}
            alt="" width="100%"
        />
    </TabItem>
    <TabItem value="tmc-spi" label="SPI Mode">
        <ImageView
            src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_TMC_SPI_Mode.webp').default}
            alt="" width="100%"
        />
    </TabItem>
    <TabItem value="step-dir" label="STEP/DIR Mode">
        Set the microstep jumpers for the desired resolution. Use `MS1` through `MS3` for the A4988 and `MS0` through `MS2` for the DRV8825. For either driver, use a jumper to short `RST` and `SLP`.
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_Stepper_Driver.webp').default} width="100%"/>
    </TabItem>
</Tabs>

### TMC Sensorless Homing

Fit the DIAG jumper for each axis that uses sensorless homing. Remove it for any axis that uses a mechanical endstop.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_TMC_DIAG_Mode.webp').default} width="100%"/>

### Selecting the Drive Voltage

:::warning

Before using a separate 48 V supply, verify that the drivers support 48 V and set the jumpers as shown. Connect the 48 V supply only to the dedicated motor power input. Never connect it to the main power input or the heated bed output.

:::

<Tabs groupId="m4p-driver-power">
    <TabItem value="m4p-power-24" label="Use 24 V PSU" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_driver_24.webp').default} width="100%"/>
    </TabItem>
    <TabItem value="m4p-power-48" label="Use 48 V PSU">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_driver_48.webp').default} width="100%"/>
    </TabItem>
</Tabs>

## Core Board

### Core Board Install

Disconnect power before installing or removing the compute module. Keep the area around it well ventilated. For sustained heavy workloads, consider adding a heatsink or fan.

<Tabs groupId="m4p-cm">
    <TabItem value="m4p-cm-rpi" label="Use RPI CM4/CM5" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/m4p_cm_rpi.webp').default} width="100%"/>
    </TabItem>
    <TabItem value="m4p-cm-cb" label="Use CB1/CB2">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/m4p_cm_cb.webp').default} width="100%"/>
    </TabItem>
</Tabs>

### SD Card Slots

The M4P motherboard has two SD card slots with different purposes. The image below marks the slots on the back of the board, where SOC-Card and MCU-Card are next to each other. Refer to the silkscreen on your board for different hardware revisions.

<ImageView
    src={require('@site/docs/board-docs/manta-series/manta-m4p/img/manta-m4p-sd-cards.webp').default}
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

The red LED1 at the lower right lights up when the board has power. Fit J8 only to supply or draw power via USB. The USB Type-C data lines connect to the compute module for flashing the CM4 eMMC.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_TYPE_C.webp').default} width="45%"/>

### GPIO (40 Pin)

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/m4p-40pin-gpio.webp').default} width="50%"/>

### DSI / CSI Connect

On the CM4, the DSI and CSI ports on the board correspond to DSI1 and CSI1, respectively. After connecting the cables, follow [CM4 peripheral setup](../manta-core-image-rpi.md#cm4-peripheral-setup) to configure the drivers. The CB1 does not support these ports.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_DSI_CSI_Wiring.webp').default} width="100%"/>

### SPI Display

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_SPI_Display_Wiring.webp').default} width="100%"/>

## Fan Voltage Selection

`FAN0` through `FAN2` share one voltage selection jumper and cannot be set independently. With the power off, select 5 V or the board input voltage (DCIN). Check that all fans connected to these ports support the selected voltage.

## Sensor

### BLTouch

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_BLTouch_Wiring.webp').default} width="60%"/>

### ADXL345

After wiring, follow the [ADXL345 configuration example](./manta-m4p-firmware.md#adxl345) to set up Klipper and test the sensor.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_ADXL345.webp').default} width="60%"/>

## Other Hardware

### NeoPixel

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_RGB_Wiring.webp').default} width="80%"/>

### LCD Wiring (EXP1 / EXP2)

Connect EXP1 and EXP2 on the display to the matching headers on the board.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/manta-m4p-lcd.webp').default} width="80%"/>
