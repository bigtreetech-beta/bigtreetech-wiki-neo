---
sidebar_position: 10
description: Manta 系列 Raspberry Pi 核心板系统写入
---

# Manta 系列核心板系统写入（Raspberry Pi CM4 / CM5）

## 准备工作

先确认主板版本支持所用的核心板。Lite 版使用 microSD 卡，带 eMMC 的版本直接写入板载存储。此操作用于安装上位机系统，主板 MCU 固件需单独烧录。

在电脑上安装 [Raspberry Pi Imager](https://www.raspberrypi.com/software/)，准备与核心板兼容的[系统镜像](https://www.raspberrypi.com/software/operating-systems/)。使用 eMMC 时还需安装 [rpiboot](https://github.com/raspberrypi/usbboot/tree/master/win32)（Windows）。

:::warning

写入镜像会清空目标设备。请先备份数据，并按设备名称和容量确认目标盘。

:::

## 连接存储设备

### Lite 版（microSD 卡）

通过读卡器将 microSD 卡连接到电脑。

### eMMC 版

1. 主板断电后，将拨码开关 3（`BOOT` 或 `RPIBOOT`）和 4（`USBOTG`）拨到 `ON`。
2. 用 USB Type-C 数据线连接主板和电脑，按主板供电要求接通电源。
3. 运行 `rpiboot`，等待电脑识别出 eMMC 存储设备。

## 写入系统

1. 打开 Raspberry Pi Imager，选择操作系统。

   <ImageView src={require('./img/cm-flash-1.png').default} width="65%"/>

2. 如已下载镜像，选择 `Use custom`，打开本地镜像文件。

   <ImageView src={require('./img/cm-flash-2.png').default} width="65%"/>

3. 选择刚才连接的 microSD 卡或 eMMC，确认后开始写入。

   <ImageView src={require('./img/cm-flash-3.png').default} width="65%"/>

4. 等待写入和校验完成，安全弹出设备。

   <ImageView src={require('./img/cm-flash-4.png').default} width="65%"/>

## 启动核心板

- **Lite**：断电后，将系统卡插入 `SOC-Card`。`MCU-Card` 仅用于更新主板 MCU 固件。
- **eMMC**：断开主板电源和 USB 连接，将拨码开关 3 和 4 拨回 `OFF`。

重新上电，等待系统启动。
