---
sidebar_position: 1
description: TFT24 V1.1 wiring, display modes and firmware updates
---

# TFT24

<div class="div-table">

<ImageView src={require('@site/docs/accessories-docs/display/TFT24/img/tft24-title.webp').default} width="45%" class="right-image"/>

## Product Profile

TFT24 V1.1 is a compact dual-mode 3D printer display that can replace a standard 12864 LCD.

</div>

## Features

- Choose between UART touchscreen mode and 12864 mode.
- Print from an SD card or USB flash drive in touchscreen mode.
- Update the display firmware using an SD card.

## <span id="产品规格" style={{scrollMarginTop: "inherit"}} />Specifications

| Parameter | TFT24 |
| --- | --- |
| Overall dimensions | $105 \times 46$ mm |
| Mounting dimensions | See the [drawing](#dimensions). |
| Microcontroller (STM32 version) | STM32F105RCT6 (Arm Cortex-M3, 72 MHz) |
| Input voltage | 5 V DC |

:::note[Status LEDs]

The red power LED (D3) lights up when the display receives power. The red SD card LED (D1) lights up when you insert a card and turns off when you remove it.

:::

## <span id="尺寸" style={{scrollMarginTop: "inherit"}} />Dimensions

<ImageView src={require('@site/docs/accessories-docs/display/TFT24/img/tft24-dimensions.webp').default} width="50%"/>

## <span id="接口示意图" style={{scrollMarginTop: "inherit"}} />Interface Diagram

<ImageView src={require('@site/docs/accessories-docs/display/TFT24/img/tft24-interface.webp').default} width="50%"/>

In the diagram, the USB port on the left accepts a flash drive and the slot on the right takes an SD card. Along the top, Power is the separate 5 V input, RS232 connects to the mainboard in touchscreen mode, and SWD is the firmware programming header. The two bottom connectors (EXP2 and EXP1) are for 12864 mode.

### Precautions

:::warning

Turn off the power before connecting or disconnecting cables. Check the pinouts on both the display and the mainboard. Verify the wire order, connector orientation and fit before powering on.

:::

### Wiring and Mode Selection

1. **12864 mode** disables touch input. If the mainboard has EXP1 and EXP2, connect each to the matching port on the display. TFT24 has only EXP1 and EXP2. For an E3 mainboard with a single EXP connector, use a compatible Y-split cable.
2. **UART touchscreen mode** enables touch input. Connect RS232 on the display to the TFT port on the mainboard. You can also use AUX-2 if it supports a serial display and the pinout matches.

Some early factory releases used separate firmware for each mode. With those releases, wire the display for the installed mode. With the current open-source firmware, select the firmware for your hardware revision and wire the display for the mode you plan to use.

## <span id="软件配置" style={{scrollMarginTop: "inherit"}} />Software Configuration

The display ships with firmware installed and is ready to use. To update it, follow these steps.

1. Download the firmware and resources for your display model and hardware revision from [BIGTREETECH-TouchScreenFirmware](https://github.com/bigtreetech/BIGTREETECH-TouchScreenFirmware#firmware-update). Choose a filename containing `TFT24_V1.1`.
2. Check the chip on the display. For STM32, select the `.bin` file starting with `BIGTREE_TFT`. For GD, select the `.bin` file starting with `BIGTREE_GD_TFT`. Keep the original filename and capitalization.
3. Use a blank FAT32 SD card no larger than 8 GB. Copy the selected `.bin` file, the `TFT24` folder containing fonts and icons, and `config.ini` to the root of the card. For additional languages, include the corresponding `language_*.ini` files.
4. Turn off the power and insert the SD card into the display's card reader. Power on to start the update. To restart the update, reset the display.
5. Wait for the display to confirm that the update is complete. Calibrate the touchscreen if prompted. If you see an error, follow the on-screen instructions to replace missing or outdated files before using the display.
