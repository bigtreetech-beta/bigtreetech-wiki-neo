---
sidebar_position: 2
description: EZ5160 Pro stepper motor driver wiring and installation precautions
---

# EZ5160 Pro Hardware

## Dimensions

<ImageView src={require('@site/docs/accessories-docs/ez-series/ez-5160/img/ez-5160-dimensions.webp').default} width="50%"/>

## <span id="ez-系列引脚参考" style={{scrollMarginTop: "inherit"}} />EZ Connector Pinout

The diagrams show the signal side and the power side. Orient the notch in the edge connector as shown.

<ImageView src={require('@site/docs/accessories-docs/ez-series/ez-5160/img/ez-5160-signals.webp').default} width="45%"/>

<ImageView src={require('@site/docs/accessories-docs/ez-series/ez-5160/img/ez-5160-power.webp').default} width="45%"/>

The two columns start at EN and VM respectively. For SPI, connect mainboard MOSI to SDI, MISO to SDO and SCK to SCK. Connect CSN to the chip select pin for the corresponding axis.

| Pin | J1 control signals | J2 power and motor |
| --- | --- | --- |
| 1 | EN Enable | VM Motor supply |
| 2 | SDI / CFG1 (MOSI) | GND |
| 3 | SCK / CFG2 | B2 |
| 4 | CSN / CFG3 | B1 |
| 5 | SDO / CFG0 (MISO) | A1 |
| 6 | DIAG Stall detection | A2 |
| 7 | STEP Step pulse | VIO Logic supply |
| 8 | DIR Direction | GND |

## Installation Precautions

:::warning

Disconnect the main supply and USB before installing or removing the driver. Never connect or disconnect a driver or motor while powered.

:::

Align the notch in the edge connector with the key in the EZ socket and insert the module fully. The photos show both sides of the socket. Leave the factory heatsink in place. Use active cooling above 36 V or 1.5 A.

<ImageView src={require('@site/docs/accessories-docs/ez-series/ez-5160/img/ez-5160-orientation.webp').default} width="70%"/>

## SKR 3 EZ Motor Power Selection

With all power disconnected, select one power source for each socket in use. The red boxes show the jumper positions.

**Mainboard supply**. The motor and board share a 12–24 V DC supply.

<ImageView src={require('@site/docs/board-docs/skr-series/skr-3-ez/img/skr-3-ez-motor-vbb.webp').default} width="85%"/>

**Separate motor supply**. Set the jumpers as shown below. The SKR 3 EZ accepts 12–48 V DC on the motor power input. Keep the mainboard supply at 12–24 V DC.

<ImageView src={require('@site/docs/board-docs/skr-series/skr-3-ez/img/skr-3-ez-motor-hv.webp').default} width="85%"/>

[Configure Klipper or Marlin](./ez-5160-firmware.md)

## <span id="模型下载" style={{scrollMarginTop: "inherit"}} />Downloads and References

<ResourceCard
    title="EZ5160 Pro V1.0 user manual"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-EZ-Driver/blob/main/BIGTREETECH%20EZ5160%20Pro%20V1.0/BIGTREETECH%20EZ5160%20V1.0%20User%20Manual.pdf"
    fileName="BIGTREETECH EZ5160 V1.0 User Manual.pdf"
/>

<ResourceCard
    title="EZ5160 Pro V1.0 3D model"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-EZ-Driver/blob/main/BIGTREETECH%20EZ5160%20Pro%20V1.0/BIGTREETECH%20EZ5160%20V1.0.step"
    fileName="BIGTREETECH EZ5160 V1.0.step"
/>
