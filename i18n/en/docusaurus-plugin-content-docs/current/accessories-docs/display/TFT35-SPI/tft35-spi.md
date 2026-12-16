---
sidebar_position: 1
description: TFT35 SPI V2.1 interfaces and CB1 setup
---

# TFT35 SPI

## Product Profile

TFT35 SPI V2.1 is a 3.5-inch touchscreen for 3D printers.

## Features

- The display uses SPI for image data and I²C for touch input.
- Connect the display to the mainboard with an FPC cable or via the XH2.54 connector.

## <span id="规格" style={{scrollMarginTop: "inherit"}} />Specifications

| Parameter | TFT35 SPI |
| --- | --- |
| Overall dimensions | $98 \times 56$ mm |
| Mounting dimensions | $98 \times 56$ mm. See the [drawing](#dimensions). |
| Input voltage | 5 V DC |
| Logic voltage | 3.3 V DC |
| Screen size | 3.5 inches |
| Resolution | $480 \times 320$ |
| SPI display driver | ILI9488 |
| Touch controller | NS2009 |

## <span id="尺寸" style={{scrollMarginTop: "inherit"}} />Dimensions

<ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-dimensions.webp').default} width="50%"/>

## <span id="接口示意图" style={{scrollMarginTop: "inherit"}} />Interface Diagram

<ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-interface.webp').default} width="50%"/>

## Pinout

<ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-pinout.webp').default} width="50%"/>

## <span id="软件安装" style={{scrollMarginTop: "inherit"}} />Software Installation

The steps below use CB1 as an example. Use CB1 OS image V2.2.1 or later. V2.2.0 and earlier versions do not support TFT35 SPI.

Download the OS image from the [CB1 releases page](https://github.com/bigtreetech/CB1/releases) and write it to the SD card.

<ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-cb1-release.webp').default} width="80%"/>

Open the FAT32 partition labeled `BOOT` on the SD card. In its root directory, open `BoardEnv.txt` with a text editor such as VS Code.

<ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-boot-partition.webp').default} width="80%"/>

Find `#overlays=tft35_spi` and remove the leading `#`. Save the file with the setting for your image version shown below.

| CB1 OS image | Setting | SPI clock speed |
| --- | --- | --- |
| V2.2.1 | `overlays=tft35_spi25` | Use 25 MHz to avoid display issues at the default 50 MHz. |
| Later than V2.2.1 | `overlays=tft35_spi` | The system uses a lower, more stable speed by default. |

The screenshot shows the setting for versions later than V2.2.1.

<ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-boardenv.webp').default} width="80%"/>
