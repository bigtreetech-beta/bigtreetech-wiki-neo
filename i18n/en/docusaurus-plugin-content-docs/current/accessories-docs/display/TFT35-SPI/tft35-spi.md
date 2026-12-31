---
sidebar_position: 1
description: TFT35 SPI V2.1 interfaces and CB1 setup
---

# TFT35 SPI

<PurchaseCard
    product="TFT35 SPI"
    store="biqu"
    href="https://biqu.equipment/products/bigtreetech-tft35-spi-v2-1-touchscreen-io2can-module?variant=40214263529570"
/>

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

Open the FAT32 partition labeled `BOOT` on the SD card. Open the file for your image version in the root of that partition.

<ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-boot-partition.webp').default} width="80%"/>

| CB1 OS image | File | How to enable the display |
| --- | --- | --- |
| V2.2.1 | `BoardEnv.txt` | Use `overlays=tft35_spi25` to reduce the SPI clock to 25 MHz and avoid display issues at the default 50 MHz. |
| Images after V2.2.1 that still use `BoardEnv.txt` | `BoardEnv.txt` | Use `overlays=tft35_spi`. |
| V3.0.0 and V3.1.0 | `armbianEnv.txt` | Use `overlays=tft35_spi`. |

If the setting is commented out with `#`, remove the leading `#`. Keep only one active `overlays` line. On V3.1.0, replace `hdmi` with `tft35_spi` and keep the other options you need, separated by spaces. Save the file and safely eject the card. Reinsert it with the power off, then power on and check the display and touch input.

The example below shows an older image that uses `BoardEnv.txt`.

<ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-boardenv.webp').default} width="80%"/>

## Rotate the display

If the display and touch input have different orientations, check the rotation settings for your image first. Save and reboot. Calibrate only if the orientation is correct but touches are still offset.

- For [CB1 V3.1.0](https://github.com/bigtreetech/CB1/releases/tag/V3.1.0), find `#param_fbtft_spi_rotate=0` in `armbianEnv.txt`. Remove the leading `#` and set the angle to `0`, `90`, `180` or `270`. Touch input rotates with the display. This example rotates the screen 90 degrees.

    ```ini title="armbianEnv.txt"
    param_fbtft_spi_rotate=90
    ```

- On CB1 V3.0.0, set `param_tft35_spi_rotate` in `armbianEnv.txt`. In `system.cfg`, set `ks_src` to `"TFT35"` and use the file comments to select the matching `ks_angle`.
- On CB1 V2.3.4, set `param_tft35_spi_rotate` in `BoardEnv.txt`. If touch input does not rotate with the display, adjust `ks_angle` as described in the comments in `system.cfg`.

## Calibrate touch input on X11

This method applies to the TFT35 SPI resistive touchscreen running Xorg with libinput. The example uses one landscape display at $480 \times 320$ with display number `:0`. Do not use these Xorg settings on Wayland.

### Record touch coordinates

1. Leave KlipperScreen or the desktop running. Sign in to a terminal as the user who started the graphical session. Install the tools and list the touch devices.

    ```bash
    sudo apt update
    sudo apt install xinput xinput-calibrator
    DISPLAY=:0 xinput_calibrator --list
    ```

    <ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-touch-id.webp').default} width="55%"/>

2. Find your touchscreen, for example `ns2009` or `TSC2007 Touchscreen`. Replace `6` in the command below with its actual ID. Record the original values of `libinput Calibration Matrix` and `Coordinate Transformation Matrix`.

    ```bash
    DISPLAY=:0 xinput list-props 6
    ```

    If either property is missing, check the device and driver first. The calculation below assumes no screen rotation and the identity matrix (`1 0 0 0 1 0 0 0 1`) for both properties. If you already configured rotation or calibration, back up your settings and restore the defaults to avoid applying corrections twice.

3. Start calibration and tap the center of each of the four crosses in order. Record the X and Y coordinates for `click 0` and `click 3` in the output.

    ```bash
    DISPLAY=:0 xinput_calibrator -v --device 6
    ```

    <ImageView src={require('@site/docs/accessories-docs/display/TFT35-SPI/img/tft35-spi-touch-points.webp').default} width="95%"/>

### Calculate and test the calibration matrix

Do not use the `MinX` and other values from `xinput_calibrator` directly. Replace the four numbers below with your measured X0, Y0, X3 and Y3, in that order. This calculation assumes the crosses are inset by 1/8 of the screen width and height from their respective edges.

```bash
python3 - 61 35 417 281 <<'PY'
import sys
x0, y0, x3, y3 = map(float, sys.argv[1:])
if not (0 <= x0 < x3 < 480 and 0 <= y0 < y3 < 320):
    sys.exit("Check the display orientation and touch coordinates.")
a = 360 / (x3 - x0)
e = 240 / (y3 - y0)
c = (60 - a * x0) / 480
f = (40 - e * y0) / 320
print(f"{a:.6f} 0 {c:.6f} 0 {e:.6f} {f:.6f} 0 0 1")
PY
```

Replace the device ID and the nine numbers after the property name with your own values. This command affects only the current session.

```bash
DISPLAY=:0 xinput set-prop 6 "libinput Calibration Matrix" 1.011236 0 -0.003511 0 0.975610 0.018293 0 0 1
```

Test the center and all four corners of the screen. If the offset increases, restore the identity matrix with the following command and check the orientation and coordinates again.

```bash
DISPLAY=:0 xinput set-prop 6 "libinput Calibration Matrix" 1 0 0 0 1 0 0 0 1
```

### Save or undo the calibration

Once the temporary settings work, create a configuration file that matches only this touchscreen. Back up any existing file with the same name first.

```bash
sudo mkdir -p /etc/X11/xorg.conf.d
sudo nano /etc/X11/xorg.conf.d/99-tft35-spi.conf
```

Set `MatchProduct` to the actual device name and `CalibrationMatrix` to the nine values you tested.

```text title="99-tft35-spi.conf"
Section "InputClass"
    Identifier "TFT35 SPI"
    MatchProduct "TSC2007 Touchscreen"
    MatchIsTouchscreen "on"
    Option "CalibrationMatrix" "1.011236 0 -0.003511 0 0.975610 0.018293 0 0 1"
EndSection
```

Save the file and reboot when the printer is idle. Look up the device ID again, check the matrix with `xinput list-props` and test the touchscreen. To undo the calibration, connect over SSH and change the new file's extension to `.disabled` or restore your backup, then reboot.
