---
sidebar_position: 10
description: SKR 系列固件 (RP2040)
---

# SKR 系列固件 (RP2040)

## 构建固件

通过 SSH 登录 Klipper 上位机，执行以下命令。

```bash
cd ~/klipper
make clean
make menuconfig
```

SKR Pico V1.0 选择 `RP2040` 和 `No bootloader`。通过 USB 连接时选择 `USBSERIAL`，通过 UART 连接时选择 `UART0 on GPIO0/GPIO1`。

<ImageView src={require('./img/skr-rp2040-make-usb.webp').default} width="80%"/>

按 `Q` 退出，按 `Y` 保存，运行 `make`，确认生成 `out/klipper.uf2`。

## 写入固件

若使用另一台电脑烧录，请先通过 SFTP 将上位机上的 `~/klipper/out/klipper.uf2` 下载到该电脑。

1. 断开主板电源和 USB，短接 BOOT。仅通过 USB 供电时，接上 VUSB 跳线。
2. 用 USB 数据线连接电脑，按 RESET。电脑应识别到 `RPI-RP2` 移动磁盘。
3. 将 `klipper.uf2` 复制到该磁盘。等待写入完成，磁盘会自动断开。
4. 断开 USB，移除 BOOT 跳线，按实际供电方式恢复 VUSB 跳线，再连接上位机并上电。

<ImageView src={require('./skr-pico/img/skr-pico-boot.webp').default} width="60%"/>

使用 USB 固件时，在上位机执行 `ls -1 /dev/serial/by-id/*`，将目标主板对应的完整路径填入 `[mcu]` 的 `serial`。UART 固件使用上位机的硬件串口，不会生成 USB 串口。
