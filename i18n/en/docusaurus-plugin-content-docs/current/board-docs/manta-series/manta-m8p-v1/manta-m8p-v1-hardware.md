---
sidebar_position: 2
description: Pinouts, driver jumper settings, and fan and sensor wiring for Manta M8P V1.0 and V1.1.
---

# Manta M8P V1 Hardware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning

Disconnect power and USB before wiring the board, inserting or removing drivers, or changing jumpers.

:::

## Hardware Dimensions

<ResourceCard
    title="Manta M8P V1.0 3D model"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/3D/BIGTREETECH%20MANTA%20M8P%20V1.0.step"
    fileName="BIGTREETECH MANTA M8P V1.0.step"
/>

<ResourceCard
    title="Manta M8P V1.1 3D model"
    fileType="STEP"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/3D/BIGTREETECH%20MANTA%20M8P%20V1.1.step.zip"
    fileName="BIGTREETECH MANTA M8P V1.1.step.zip"
/>

<Tabs groupId="m8p-dim">
    <TabItem value="m8p-dim-1" label="Front Dimensions" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_dimensions_1.png').default} width="100%"/>
    </TabItem>
    <TabItem value="m8p-dim-2" label="Rear Dimensions">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_dimensions_2.png').default} width="100%"/>
    </TabItem>
</Tabs>

## Pinout

<ResourceCard
    title="Manta M8P V1.0 schematic"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/Hardware/BIGTREETECH%20MANTA%20M8P%20V1.0-SCH.pdf"
    fileName="BIGTREETECH MANTA M8P V1.0-SCH.pdf"
/>

<ResourceCard
    title="Manta M8P V1.1 schematic"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/Hardware/BIGTREETECH%20MANTA%20M8P%20V1.1-SCH.pdf"
    fileName="BIGTREETECH MANTA M8P V1.1-SCH.pdf"
/>

<Tabs groupId="m8p-v1-board" queryString="board">
    <TabItem value="v1-1" label="Manta M8P V1.1" default>

        On V1.1, `FAN4` is a two-pin connector. Ignore the four-pin `FAN4` label in the diagram. `PC13` is on a separate header, `J37`.

        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_pinout-v1_1.png').default} width="100%"/>
    </TabItem>
    <TabItem value="v1-0" label="Manta M8P V1.0">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_pinout-v1_0.png').default} width="100%"/>
    </TabItem>
</Tabs>

:::info[Changes in Manta M8P V1.1]

CAN interface (two 2-pin XH2.54 connectors)

USB port function selection (UART-to-USB or USB OTG)

Pi FAN (controlled by GPIO26)

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_Add_Func1.png').default} width="80%"/>

:::

## Hardware Configuration

### USB Power

After powering on the M8P motherboard, the red D32 LED to the left of the MCU lights up to indicate normal power. VUSB, located in the middle of the board, is the power selection header. Short it with a jumper only when USB is used to power the motherboard or to supply power through USB.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_USB_PS.png').default} width="80%"/>

### Stepper Motor Drivers

:::note[Motor 6 only turns in one direction]

This issue affects a small number of M8P V1.1 boards. V1.0 boards are unaffected. If you encounter this issue, check your board revision and [submit a support ticket](https://biqu3d.com/pages/submit-a-ticket).

:::

#### TMC 2208 / TMC 2209 UART Mode

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_uart.png').default} width="80%"/>

#### TMC 2130 / TMC 5160 SPI Mode

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_spi.png').default} width="80%"/>

#### TMC Sensorless Homing

Fit the DIAG jumper for each axis that uses sensorless homing. Remove it for any axis that uses a mechanical endstop.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_Dri_sensorless.png').default} width="80%"/>

#### STEP/DIR-Only Drivers

Set the microstep jumpers for the desired resolution. Use `MS1` through `MS3` for the A4988 and `MS0` through `MS2` for the DRV8825. For either driver, use a jumper to short `RST` and `SLP`.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_Dri_Step.png').default} width="80%"/>

### Driver Voltage Selection

:::warning

For a separate 48 V supply, verify the driver rating, set the jumpers as shown and connect the supply to the dedicated motor power input. Never connect 48 V to the board or bed power input.

:::

<Tabs groupId="m8p-driver-power">
    <TabItem value="m8p-power-24" label="Using a 24 V Power Supply" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_driver_24.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m8p-power-48" label="Using a 48 V Power Supply">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_driver_48.png').default} width="80%"/>
    </TabItem>
</Tabs>

### Compute Module Installation

Disconnect power before installing or removing the compute module. Keep the area around it well ventilated. For sustained heavy workloads, consider adding a heatsink or fan.

<Tabs groupId="m8p-cm">
    <TabItem value="m8p-cm-rpi" label="Using Raspberry Pi CM4/CM5" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_cm_rpi.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m8p-cm-cb" label="Using CB1/CB2">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_cm_cb.png').default} width="80%"/>
    </TabItem>
</Tabs>

### SD Card Slots

Both the M8P V1.0 and V1.1 have two microSD card slots with different purposes, in the same locations. The image below shows the back of the V1.1; the slot locations also apply to V1.0. Do not mix up the system card and the MCU firmware card.

<ImageView
    src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/manta-m8p-v1-sd-cards.webp').default}
    width="100%"
/>

| Slot | Purpose |
| --- | --- |
| SOC-Card | Stores the system image for compute modules that use a microSD card. It is not used to update the motherboard MCU firmware. |
| MCU-Card | Updates the motherboard MCU firmware. It is not the compute module's system card slot. |

:::warning[MCU-Card Requirements]

Updating firmware through the MCU-Card requires the factory-installed bootloader to remain on the motherboard. If the bootloader is erased or overwritten, this slot cannot perform firmware updates. First restore the factory bootloader for this board model and hardware revision by another flashing method.

:::

### Fan Voltage Selection

Set the jumpers to match the fans' rated voltages.

:::warning

`FAN6` and the proximity switch share the same supply voltage. Before changing the voltage for `FAN6`, check that both the fan and the proximity switch support the selected voltage.

:::

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_fan.png').default} width="60%"/>

### PWM Fan Wiring (4-Pin)

<Tabs groupId="m8p-v1-board" queryString="board">
    <TabItem value="v1-1" label="Manta M8P V1.1" default>

        Connect a four-wire PWM fan to `FAN5` or `FAN6`. `FAN4` only supports two-wire fans. It uses `PE4` for control and has no tachometer input.

        The table lists the pins from left to right with the board oriented as shown in the pinout diagram above.

        | Port | PWM control | Tachometer | Supply | Ground |
        | --- | --- | --- | --- | --- |
        | FAN5 | PB8 | PC14 | VF5 | GND |
        | FAN6 | PB9 | PC15 | VF6 | GND |

    </TabItem>
    <TabItem value="v1-0" label="Manta M8P V1.0">

        Connect a four-wire PWM fan to `FAN4`, `FAN5`, or `FAN6`. `FAN4` uses `PE4` for PWM control and `PC13` for the tachometer signal.

        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_4_pin_pwm.png').default} width="60%"/>

    </TabItem>
</Tabs>

### Temperature Sensor Setup ($100\,\mathrm{k}\Omega$ NTC or PT1000)

For a $100\,\mathrm{k}\Omega$ NTC thermistor on TH0–TH3, remove the corresponding PT jumper. The pull-up is $4.7\,\mathrm{k}\Omega$ (0.1%). Use `pullup_resistor: 4700` in Klipper.

:::info

For a PT1000, fit the corresponding PT jumper to select a $2.2\,\mathrm{k}\Omega$ pull-up. Set `sensor_type: PT1000` and `pullup_resistor: 2200` in the corresponding Klipper section.

This connection is less accurate than a MAX31865 module.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_pt1000.png').default} width="30%"/>

:::

### BLTouch

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_BLTouch.png').default} width="80%"/>

### Proximity Switch Wiring

The `FAN6` voltage jumper also sets the supply voltage for the proximity switch. Before connecting the switch, check that it supports the selected voltage.

<Tabs groupId="m8p-proximity">
    <TabItem value="m8p-proximity-npn" label="NPN Proximity Switch" default>
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_Proximity_npn.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m8p-proximity-pnp" label="PNP Proximity Switch">
        <ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_Proximity_pnp.png').default} width="80%"/>
    </TabItem>
</Tabs>

### ADXL345 Accelerometer

:::info

For accelerometer usage, refer to Klipper's [Measuring_Resonances](https://www.klipper3d.org/Measuring_Resonances.html)

See the [ADXL345 example](./manta-m8p-v1-firmware.md#adxl345) for the Manta M8P V1.

:::

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_ADXL345.png').default} width="80%"/>

### NeoPixel

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_RGB.png').default} width="80%"/>

### Filament Runout Detection

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_Filament.png').default} width="80%"/>

### GPIO (40 Pin)

The diagram below shows the Raspberry Pi CM4 pinout. For a CB1, use the [CB1 40-pin GPIO table](../../iot-series/iot-cb1/iot-cb1-hardware.md#40-pin-gpio).

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_40_Pin.png').default} width="60%"/>

### DSI/CSI Wiring

On the CM4, the DSI and CSI ports on the board correspond to DSI1 and CSI1, respectively. After connecting the cables, follow [CM4 peripheral setup](../manta-core-image-rpi.md#cm4-peripheral-setup) to configure the drivers. The CB1 does not support these ports.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/M8P_DSI.png').default} width="80%"/>

### LCD Wiring (EXP1 / EXP2)

Connect EXP1 and EXP2 on the display to the matching headers on the board.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/manta-m8p-v1-lcd.webp').default} width="80%"/>

### Relay V1.2 Module

With power disconnected, connect the Relay V1.2 control cable to the board as shown.

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/manta-m8p-v1-relay.webp').default} width="80%"/>
