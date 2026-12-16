---
sidebar_position: 1
description: TFT43-DIP 树莓派显示与触摸配置
---

# TFT43-DIP

<div class="div-table">

<ImageView src={require('./img/tft43-dip-title.webp').default} width="45%" class="right-image"/>

## 产品简介

TFT43-DIP 是一款适用于树莓派的电容式触摸显示屏。

</div>

## 软件配置

2022-04-04 之后发布的 Raspberry Pi OS 已内置 DPI 驱动。请根据系统版本选择配置文件和触摸驱动的存放目录。

| 系统版本 | 配置文件 | 触摸驱动目录 |
| --- | --- | --- |
| Bookworm 及更新版本 | `/boot/firmware/config.txt` | `/boot/firmware/overlays/` |
| Bookworm 之前的版本 | `/boot/config.txt` | `/boot/overlays/` |

:::note

2022-09-22 版 Raspberry Pi OS 的 180 度显示旋转功能异常。请勿在该版本中使用 180 度旋转。

:::

### 显示功能

在 `config.txt` 的 `[all]` 部分添加以下配置。

```ini
dtoverlay=vc4-kms-dpi-generic
dtparam=rgb666-padhi,clock-frequency=32000000
dtparam=hactive=800,hfp=16,hsync=1,hbp=46
dtparam=vactive=480,vfp=7,vsync=3,vbp=23
dtparam=backlight-gpio=19
dtparam=rotate=0
```

显示旋转角度由 `dtparam=rotate=0` 设置。默认值为 `0`，可改为 `90`，`180` 或 `270`。

### 触摸功能

根据系统版本运行以下两条命令中的一条，下载 `gt911_btt_tft43_dip.dtbo`。

Bookworm 及更新版本

```shell
sudo wget https://raw.githubusercontent.com/bigtreetech/TFT43-DIP/master/gt911_btt_tft43_dip.dtbo -O /boot/firmware/overlays/gt911_btt_tft43_dip.dtbo
```

Bookworm 之前的版本

```shell
sudo wget https://raw.githubusercontent.com/bigtreetech/TFT43-DIP/master/gt911_btt_tft43_dip.dtbo -O /boot/overlays/gt911_btt_tft43_dip.dtbo
```

在同一 `[all]` 部分的显示配置后添加以下内容。

```ini
dtoverlay=gt911_btt_tft43_dip
```

默认方向无需设置触摸旋转参数。如果旋转了显示画面，请在上面这行之后添加对应的触摸参数。

| 显示旋转参数 | 触摸旋转参数 |
| --- | --- |
| `dtparam=rotate=0` | 无需添加 |
| `dtparam=rotate=90` | `dtparam=rotate_90` |
| `dtparam=rotate=180` | `dtparam=rotate_180` |
| `dtparam=rotate=270` | `dtparam=rotate_270` |

保存 `config.txt` 并重启树莓派，使配置生效。

## 示例配置文件

下载触摸驱动后，可选择以下一组完整配置放入 `[all]` 部分。请勿重复添加前面的配置。

### 正常显示

```ini
dtoverlay=vc4-kms-dpi-generic
dtparam=rgb666-padhi,clock-frequency=32000000
dtparam=hactive=800,hfp=16,hsync=1,hbp=46
dtparam=vactive=480,vfp=7,vsync=3,vbp=23
dtparam=backlight-gpio=19
dtparam=rotate=0

dtoverlay=gt911_btt_tft43_dip
```

### 旋转 90 度显示 {/* #旋转90度显示 */}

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
