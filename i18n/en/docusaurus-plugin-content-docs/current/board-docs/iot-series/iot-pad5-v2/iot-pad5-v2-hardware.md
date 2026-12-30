---
sidebar_position: 2
description: Pad5 V2.0 Hardware Configuration
---

# Pad5 V2 Hardware

## Peripheral Interfaces

### Interface Diagram

<ImageView src={require('@site/docs/board-docs/iot-series/iot-pad5-v2/img/interface.webp').default} width="60%"/>

### Feature Overview

The table below shows which features each core board supports. A check mark indicates support and a cross indicates no support.

<ImageView src={require('@site/docs/board-docs/iot-series/iot-pad5-v2/img/functional.webp').default} width="60%"/>

## Feature Details

### GPIO Header (40 Pins) {/* #40-pin-gpio */}

The diagram shows the GPIO pinout mapping for different core boards on the 40-pin header.

<ImageView src={require('@site/docs/board-docs/iot-series/iot-pad5-v2/img/40pin-gpio.webp').default} width="100%"/>

### CAN Interface

With a CM5 or CM4, the Pad5 converts SPI signals from the SoC to CAN signals.

SPI to CAN Mapping: CS-GPIO8，MISO-GPIO9，MOSI-GPIO10，SCK-GPIO11，INT-GPIO24

### Fan Interface

The Pad5 supports a 4-wire fan for active cooling when used with CM5. Connector type: ZX-SH1.0 4P

<ImageView src={require('@site/docs/board-docs/iot-series/iot-pad5-v2/img/fan.webp').default} width="60%"/>

### RTC Circuit

With a CM5, CM4 or CB2, the Pad5 uses the I2C interface on the SoC to control the PCF8563 real-time clock.

:::info

Before using the RTC, install a CR1220 3V coin cell battery with the logo side facing up; recommended brands include Panasonic, Lithium Cell, and similar.

:::

### MIPI Interfaces

The Pad5 supports MIPI-DSI (display) and MIPI-CSI (camera) when used with CM5, CM4, or CB2. On the CM5, both MIPI interfaces can be used interchangeably, with DPHY0 and DPHY1 functioning as either DSI or CSI. On the CM4 and CB2, the CSI interface connects only to a camera, while the DSI interface connects only to a DSI display.

:::info

Use the correct cable for each device—do not use a camera cable for the display or vice versa—and ensure the gold fingers are properly aligned with the connector and the latch is secured.

:::

DSI Cable:

<ImageView src={require('@site/docs/board-docs/iot-series/iot-pad5-v2/img/mipi-dsi.webp').default} width="45%"/>

CSI Cable：

<ImageView src={require('@site/docs/board-docs/iot-series/iot-pad5-v2/img/mipi-csi.webp').default} width="45%"/>

Pin Sequence:

<ImageView src={require('@site/docs/board-docs/iot-series/iot-pad5-v2/img/mipi.webp').default} width="45%"/>

### Buttons

<ImageView src={require('@site/docs/board-docs/iot-series/iot-pad5-v2/img/button.webp').default} width="60%"/>

BK+: Increase backlight brightness (0–100%). Each click increases by 1%; long press adjusts faster.

Press Rotate to rotate the display by $180^{\circ}$.

BK-: Decrease backlight brightness (0–100%). Each click decreases by 1%; long press adjusts faster.

ON/OFF: Power switch (supported only with Raspberry Pi CM5).
