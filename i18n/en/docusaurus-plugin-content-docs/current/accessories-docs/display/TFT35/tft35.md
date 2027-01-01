---
sidebar_position: 1
description: TFT35 V3.0 wiring, display modes and firmware updates
---

# TFT35

<PurchaseCard
    product="TFT35 V3.0.1"
    store="biqu"
    href="https://biqu.equipment/products/bigtreetech-tft35-v3-0-display-two-working-modes"
/>

<div class="div-table">

<ImageView src={require('@site/docs/accessories-docs/display/TFT35/img/tft35-title.webp').default} width="45%" class="right-image"/>

## Product Profile

TFT35 V3.0 is a dual-mode 3D printer display that can replace a standard 12864 LCD.

</div>

## Features

- Choose between UART touchscreen mode and 12864 mode.
- Print from an SD card or USB flash drive in touchscreen mode.
- Update the display firmware using an SD card.
- The display has a port for an external Wi-Fi module and two expansion ports, UART3 and UART4.
- Dedicated ports support filament runout detection (FIL-DET) and automatic shutdown after printing (PS-ON).

## <span id="产品规格" style={{scrollMarginTop: "inherit"}} />Specifications

| Parameter | TFT35 |
| --- | --- |
| Overall dimensions | $110 \times 58$ mm |
| Mounting dimensions | $103.76 \times 49.43$ mm |
| Microcontroller (STM32 version) | STM32F207VCT6 (Arm Cortex-M3, 120 MHz) |
| Input voltage | 5 V DC |
| SD card logic voltage | 3.3 V or 5 V, compatible with MEGA2560 boards |

:::note[Status LEDs]

The red power LED (D2) lights up when the display receives power. The red SD card LED (D1) lights up when you insert a card and turns off when you remove it.

:::

## <span id="尺寸" style={{scrollMarginTop: "inherit"}} />Dimensions

<ImageView src={require('@site/docs/accessories-docs/display/TFT35/img/tft35-dimensions.webp').default} width="50%"/>

## <span id="接口示意图" style={{scrollMarginTop: "inherit"}} />Interface Diagram

<ImageView src={require('@site/docs/accessories-docs/display/TFT35/img/tft35-interface.webp').default} width="50%"/>

### Precautions

:::warning

Turn off the power before connecting or disconnecting cables. Check the pinouts on both the display and the mainboard. Verify the wire order, connector orientation and fit before powering on.

:::

### Wiring and Mode Selection

1. **12864 mode** disables touch input. If the mainboard has EXP1 and EXP2, connect each to the matching port on the display. For an E3 mainboard with a single EXP connector, such as the SKR MINI E3 or SKR E3 DIP, connect it to EXP3 on the display.
2. **UART touchscreen mode** enables touch input. Connect RS232 on the display to the TFT port on the mainboard. You can also use AUX-2 if it supports a serial display and the pinout matches.
3. **To switch modes**, press and hold the rotary encoder for about 3 seconds until the mode selection screen appears. Turn the encoder to select a mode, then press it to confirm.

## <span id="软件配置" style={{scrollMarginTop: "inherit"}} />Software Configuration

The display ships with firmware installed and is ready to use. To update it, follow these steps.

1. Download the firmware and resources for your display model and hardware revision from [BIGTREETECH-TouchScreenFirmware](https://github.com/bigtreetech/BIGTREETECH-TouchScreenFirmware#firmware-update). Choose the standard `TFT35_V3.0` file without `_E3` or `_B1` in its name.The standard, E3 and B1 firmware files are not interchangeable.
2. Check the chip on the display. For STM32, select the `.bin` file starting with `BIGTREE_TFT`. For GD, select the `.bin` file starting with `BIGTREE_GD_TFT`. Keep the original filename and capitalization.
3. Use a blank FAT32 SD card no larger than 8 GB. Copy the selected `.bin` file, the `TFT35` folder containing fonts and icons, and `config.ini` to the root of the card. For additional languages, include the corresponding `language_*.ini` files.
4. Turn off the power and insert the SD card into the display's card reader. Power on to start the update. To restart the update, reset the display.
5. Wait for the display to confirm that the update is complete. Calibrate the touchscreen if prompted. If you see an error, follow the on-screen instructions to replace missing or outdated files before using the display.
