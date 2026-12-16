---
sidebar_position: 1
description: TFT43-DIP display and touch configuration for Raspberry Pi
---

# TFT43-DIP

<div class="div-table">

<ImageView src={require('@site/docs/accessories-docs/display/TFT43-DIP/img/tft43-dip-title.webp').default} width="45%" class="right-image"/>

## <span id="产品简介" style={{scrollMarginTop: "inherit"}} />Product Profile

TFT43-DIP is a Raspberry Pi display with a capacitive touchscreen.

</div>

## <span id="软件配置" style={{scrollMarginTop: "inherit"}} />Software Configuration

Raspberry Pi OS releases after 2022-04-04 include the DPI driver. Use the configuration file and overlay directory for your OS version.

| OS version | Configuration file | Touch overlay directory |
| --- | --- | --- |
| Bookworm and later | `/boot/firmware/config.txt` | `/boot/firmware/overlays/` |
| Before Bookworm | `/boot/config.txt` | `/boot/overlays/` |

:::note

The 2022-09-22 release of Raspberry Pi OS has a known issue with 180-degree display rotation. Avoid this setting on that release.

:::

### <span id="显示功能" style={{scrollMarginTop: "inherit"}} />Display Function

Add the following lines to the `[all]` section of `config.txt`.

```ini
dtoverlay=vc4-kms-dpi-generic
dtparam=rgb666-padhi,clock-frequency=32000000
dtparam=hactive=800,hfp=16,hsync=1,hbp=46
dtparam=vactive=480,vfp=7,vsync=3,vbp=23
dtparam=backlight-gpio=19
dtparam=rotate=0
```

The line `dtparam=rotate=0` sets the display orientation. The default is `0`. The other supported values are `90`, `180` and `270`.

### <span id="触摸功能" style={{scrollMarginTop: "inherit"}} />Touch Function

Run the command for your OS version to download `gt911_btt_tft43_dip.dtbo`.

Bookworm and later

```shell
sudo wget https://raw.githubusercontent.com/bigtreetech/TFT43-DIP/master/gt911_btt_tft43_dip.dtbo -O /boot/firmware/overlays/gt911_btt_tft43_dip.dtbo
```

Before Bookworm

```shell
sudo wget https://raw.githubusercontent.com/bigtreetech/TFT43-DIP/master/gt911_btt_tft43_dip.dtbo -O /boot/overlays/gt911_btt_tft43_dip.dtbo
```

Add the following line after the display settings in the same `[all]` section.

```ini
dtoverlay=gt911_btt_tft43_dip
```

The default orientation needs no touch rotation parameter. If you rotate the display, add the matching touch parameter immediately after the overlay line.

| Display rotation | Touch rotation |
| --- | --- |
| `dtparam=rotate=0` | Omit this parameter |
| `dtparam=rotate=90` | `dtparam=rotate_90` |
| `dtparam=rotate=180` | `dtparam=rotate_180` |
| `dtparam=rotate=270` | `dtparam=rotate_270` |

Save `config.txt` and restart the Raspberry Pi to apply the changes.

## <span id="示例配置文件" style={{scrollMarginTop: "inherit"}} />Configuration Examples

After downloading the touch overlay, use one of the following complete examples in the `[all]` section. Replace the earlier settings with the example to avoid duplicate entries.

### <span id="正常显示" style={{scrollMarginTop: "inherit"}} />Normal Display

```ini
dtoverlay=vc4-kms-dpi-generic
dtparam=rgb666-padhi,clock-frequency=32000000
dtparam=hactive=800,hfp=16,hsync=1,hbp=46
dtparam=vactive=480,vfp=7,vsync=3,vbp=23
dtparam=backlight-gpio=19
dtparam=rotate=0

dtoverlay=gt911_btt_tft43_dip
```

### <span id="旋转90度显示" style={{scrollMarginTop: "inherit"}} />90-Degree Rotation

```ini
dtoverlay=vc4-kms-dpi-generic
dtparam=rgb666-padhi,clock-frequency=32000000
dtparam=hactive=800,hfp=16,hsync=1,hbp=46
dtparam=vactive=480,vfp=7,vsync=3,vbp=23
dtparam=backlight-gpio=19
dtparam=rotate=90

dtoverlay=gt911_btt_tft43_dip
dtparam=rotate_90
```
