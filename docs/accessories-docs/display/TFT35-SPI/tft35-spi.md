---
sidebar_position: 1
description: TFT35 SPI V2.1 接口与 CB1 系统配置
---

# TFT35 SPI

<PurchaseCard
    product="TFT35 SPI"
    store="biqu"
    href="https://biqu.equipment/products/bigtreetech-tft35-spi-v2-1-touchscreen-io2can-module?variant=40214263529570"
/>

## 产品简介

TFT35 SPI V2.1 是一款 3.5 英寸的 3D 打印机触摸显示屏。

## 功能亮点

- 通过 SPI 传输显示数据，通过 I²C 传输触摸数据。
- 可通过 FPC 排线或 XH2.54 端子连接主板。

## 规格

| 参数 | TFT35 SPI |
| --- | --- |
| 外形尺寸 | $98 \times 56$ mm |
| 安装尺寸 | $98 \times 56$ mm，详见[尺寸图](#尺寸) |
| 输入电压 | 5 V DC |
| 逻辑电压 | 3.3 V DC |
| 屏幕尺寸 | 3.5 英寸 |
| 分辨率 | $480 \times 320$ |
| SPI 显示驱动芯片 | ILI9488 |
| 触摸驱动芯片 | NS2009 |

## 尺寸

<ImageView src={require('./img/tft35-spi-dimensions.webp').default} width="50%"/>

## 接口示意图

<ImageView src={require('./img/tft35-spi-interface.webp').default} width="50%"/>

## 引脚定义 {/* #pinout */}

<ImageView src={require('./img/tft35-spi-pinout.webp').default} width="50%"/>

## 软件安装

以下以 CB1 为例说明如何启用 TFT35 SPI。CB1 系统镜像 V2.2.0 及更早版本不支持该显示屏，请使用 V2.2.1 或更新版本。

从 [CB1 发布页](https://github.com/bigtreetech/CB1/releases) 下载系统镜像并写入 SD 卡。

<ImageView src={require('./img/tft35-spi-cb1-release.webp').default} width="80%"/>

打开 SD 卡上名为 `BOOT` 的 FAT32 分区。根据镜像版本，在分区根目录打开相应文件。

<ImageView src={require('./img/tft35-spi-boot-partition.webp').default} width="80%"/>

| CB1 系统镜像 | 文件 | 启用屏幕 |
| --- | --- | --- |
| V2.2.1 | `BoardEnv.txt` | 使用 `overlays=tft35_spi25` 将 SPI 时钟降至 25 MHz，避免默认的 50 MHz 导致显示异常 |
| V2.2.1 之后仍使用 `BoardEnv.txt` 的镜像 | `BoardEnv.txt` | 使用 `overlays=tft35_spi` |
| V3.0.0 和 V3.1.0 | `armbianEnv.txt` | 使用 `overlays=tft35_spi` |

如果配置行以 `#` 开头，删除行首的 `#`。只保留一行生效的 `overlays`。在 V3.1.0 中，将其中的 `hdmi` 替换为 `tft35_spi`，保留其他需要的选项，用空格分隔。保存后安全弹出系统卡，断电装回，再开机检查显示和触摸。

下图以使用 `BoardEnv.txt` 的旧版镜像为例。

<ImageView src={require('./img/tft35-spi-boardenv.webp').default} width="80%"/>

## 旋转屏幕

如果画面与触摸方向不一致，先按版本检查旋转设置，保存并重启。方向正确但触点仍有偏移时，再考虑校准。

- [CB1 V3.1.0](https://github.com/bigtreetech/CB1/releases/tag/V3.1.0) 在 `armbianEnv.txt` 中找到 `#param_fbtft_spi_rotate=0`，删除行首的 `#`，将角度设为 `0`，`90`，`180` 或 `270`。触摸方向会同步调整。以下示例将屏幕旋转 90 度。

    ```ini title="armbianEnv.txt"
    param_fbtft_spi_rotate=90
    ```

- CB1 V3.0.0 在 `armbianEnv.txt` 中设置 `param_tft35_spi_rotate`。在 `system.cfg` 中将 `ks_src` 设为 `"TFT35"`，按文件注释设置匹配的 `ks_angle`。
- CB1 V2.3.4 在 `BoardEnv.txt` 中设置 `param_tft35_spi_rotate`。触摸方向未同步时，再按 `system.cfg` 的注释调整 `ks_angle`。

## 校准触摸位置（X11）

以下方法适用于使用 Xorg 和 libinput 的 TFT35 SPI 电阻屏。以单屏横向显示，分辨率为 $480 \times 320$，显示编号为 `:0` 为例。使用 Wayland 时，请勿套用下面的 Xorg 配置。

### 读取触点坐标

1. 保持 KlipperScreen 或桌面运行，以启动该图形会话的用户登录终端。安装工具并列出触摸设备。

    ```bash
    sudo apt update
    sudo apt install xinput xinput-calibrator
    DISPLAY=:0 xinput_calibrator --list
    ```

    <ImageView src={require('./img/tft35-spi-touch-id.webp').default} width="55%"/>

2. 找到对应的触摸设备，例如 `ns2009` 或 `TSC2007 Touchscreen`。将以下命令中的 `6` 换成实际 ID，记录 `libinput Calibration Matrix` 和 `Coordinate Transformation Matrix` 的原始值。

    ```bash
    DISPLAY=:0 xinput list-props 6
    ```

    如果缺少任一属性，请先核对设备和驱动。以下计算要求屏幕未旋转，两个矩阵均为单位矩阵（`1 0 0 0 1 0 0 0 1`）。若已设置旋转或校准，先备份配置并恢复默认设置，避免重复校正。

3. 启动校准，依次点击四个十字的中心。记下输出中 `click 0` 和 `click 3` 的 X 和 Y 坐标。

    ```bash
    DISPLAY=:0 xinput_calibrator -v --device 6
    ```

    <ImageView src={require('./img/tft35-spi-touch-points.webp').default} width="95%"/>

### 计算并测试校准矩阵

不要直接使用 `xinput_calibrator` 输出的 `MinX` 等参数。将下例中的四个数字依次替换为实测的 X0，Y0，X3 和 Y3。此计算适用于十字中心距屏幕边缘为对应边长 1/8 的校准界面。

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

将下面的设备 ID 和后面九个数值换成自己的结果。此命令只修改当前会话。

```bash
DISPLAY=:0 xinput set-prop 6 "libinput Calibration Matrix" 1.011236 0 -0.003511 0 0.975610 0.018293 0 0 1
```

测试屏幕中心和四角。如果偏移变大，执行以下命令恢复单位矩阵，重新核对方向和坐标。

```bash
DISPLAY=:0 xinput set-prop 6 "libinput Calibration Matrix" 1 0 0 0 1 0 0 0 1
```

### 保存或撤销校准

临时测试准确后，创建仅匹配该触摸屏的配置文件。如果同名文件已存在，请先备份。

```bash
sudo mkdir -p /etc/X11/xorg.conf.d
sudo nano /etc/X11/xorg.conf.d/99-tft35-spi.conf
```

将 `MatchProduct` 替换为实际设备名称，将 `CalibrationMatrix` 替换为测试通过的九个数值。

```text title="99-tft35-spi.conf"
Section "InputClass"
    Identifier "TFT35 SPI"
    MatchProduct "TSC2007 Touchscreen"
    MatchIsTouchscreen "on"
    Option "CalibrationMatrix" "1.011236 0 -0.003511 0 0.975610 0.018293 0 0 1"
EndSection
```

保存后在打印机空闲时重启系统。重新查询设备 ID，用 `xinput list-props` 检查矩阵并测试触摸。要撤销校准，通过 SSH 将新增文件的后缀改为 `.disabled` 或恢复备份，然后重启。
