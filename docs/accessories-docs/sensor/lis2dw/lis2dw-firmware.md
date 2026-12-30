---
sidebar_position: 3
description: 编译和写入 LIS2DW 固件，配置 USB 串口和共振测量参数
---

# LIS2DW 固件配置

## 编译 Klipper 固件

通过 SSH 登录上位机。若此目录也用于编译主板固件，请先备份原有的 `.config` 文件。

```bash
cd ~/klipper
make clean
make menuconfig
```

启用 `Enable extra low-level configuration options`，选择 RP2040，`No bootloader`，`GENERIC_03H with CLKDIV 4` 和 `USBSERIAL`。

<ImageView src={require('./img/lis2dw-firmware-config.png').default} width="80%"/>

按 `Q` 退出，按 `Y` 保存，执行 `make`。

## 写入固件

1. 断开模块的 USB 连接。按住 BOOT 按键，将模块接到上位机，再松开按键。
2. 执行 `lsusb`，确认只有目标模块显示为 `2e8a:0003`。
3. 在 Klipper 目录中执行以下命令写入固件。

```bash
make flash FLASH_DEVICE=2e8a:0003
```

等待模块重启后，执行以下命令，记录新增的完整串口路径。

```bash
ls -1 /dev/serial/by-id/*
```

## 配置 Klipper

将以下配置合并到 `printer.cfg`。已有同名配置段时直接更新原配置段。

```klipper_cfg title="printer.cfg"
[mcu btt_lis2dw]
serial: /dev/serial/by-id/usb-Klipper_rp2040_btt_acc-if00

[lis2dw]
cs_pin: btt_lis2dw:gpio9
spi_software_sclk_pin: btt_lis2dw:gpio10
spi_software_mosi_pin: btt_lis2dw:gpio11
spi_software_miso_pin: btt_lis2dw:gpio8
axes_map: -y,x,-z

[resonance_tester]
probe_points: 100, 100, 20
accel_chip: lis2dw
```

保存前请核对以下设置。

- `serial`：替换为上一步记录的模块串口路径。
- `axes_map`：按打印机 X，Y 和 Z 正方向依次填写对应的传感器轴。方向相反时在轴名前加 `-`。重新安装模块后需再次核对。
- `probe_points`：填写喷嘴可到达的测量坐标（X，Y，Z），单位为 mm。选择靠近打印区域中心且喷嘴与热床之间有足够间距的位置。

保存后执行 `RESTART`。保持模块静止，在 Klipper 控制台执行 `ACCELEROMETER_QUERY`。确认返回三个轴的加速度读数后再测量共振。
