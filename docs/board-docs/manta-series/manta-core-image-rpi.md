---
sidebar_position: 10
description: Manta 系列 Raspberry Pi 核心板系统写入
---

# Manta 系列核心板系统写入（Raspberry Pi CM4 / CM5）

## 准备工作

先确认主板版本支持所用的核心板。Lite 版使用 microSD 卡，带 eMMC 的版本直接写入板载存储。此操作用于安装上位机系统，主板 MCU 固件需单独烧录。

在电脑上安装 [Raspberry Pi Imager](https://www.raspberrypi.com/software/)，准备与核心板兼容的[系统镜像](https://www.raspberrypi.com/software/operating-systems/)。

:::warning

写入镜像会清空目标设备。请先备份数据，并按设备名称和容量确认目标盘。

:::

## 连接存储设备

### Lite 版（microSD 卡）

通过读卡器将 microSD 卡连接到电脑。

### eMMC 版

连接主板前，选择以下一种方式准备电脑。

- **Imager 内置支持**：在 Raspberry Pi Imager 中按 `Ctrl + Alt + S`（Windows 或 Linux）或 `Cmd + Option + S`（macOS）。在 `Advanced Features` 中启用 `Enable Rpiboot/Fastboot Support`，点击 `Apply`。
- **独立工具**：如果 Imager 没有该选项，可在 Windows 上安装 [rpiboot](https://github.com/raspberrypi/usbboot/tree/master/win32)。在 Linux 或 macOS 上，按 [usbboot 构建说明](https://github.com/raspberrypi/usbboot#building) 安装 `rpiboot`。

1. 主板断电后，将拨码开关 3（`BOOT` 或 `RPIBOOT`）和 4（`USBOTG`）拨到 `ON`。
2. 用 USB Type-C 数据线连接主板和电脑，按主板供电要求接通电源。
3. 使用内置支持时，等待 Imager 识别核心板。使用独立工具时，在 Windows 上启动 `rpiboot - Mass Storage Gadget`，在 Linux 上执行 `sudo rpiboot`，或在 macOS 上执行 `rpiboot -d mass-storage-gadget64`，等待电脑识别出 eMMC 存储设备。

## 写入系统

1. 打开 Raspberry Pi Imager，选择操作系统。

   <ImageView src={require('./img/cm-flash-1.png').default} width="65%"/>

2. 如已下载镜像，选择 `Use custom`，打开本地镜像文件。

   <ImageView src={require('./img/cm-flash-2.png').default} width="65%"/>

3. 选择刚才连接的 microSD 卡或 eMMC。使用 Raspberry Pi OS 时，在写入前设置主机名，用户名和密码，启用 SSH 并选择登录方式。使用 Wi-Fi 时，填写网络名称和密码。自定义镜像若不支持这些选项，请按镜像说明配置网络和 SSH。核对目标盘后开始写入。

   <ImageView src={require('./img/cm-flash-3.png').default} width="65%"/>

4. 等待写入和校验完成，安全弹出设备。

   <ImageView src={require('./img/cm-flash-4.png').default} width="65%"/>

## 启动核心板

- **Lite**：断电后，将系统卡插入 `SOC-Card`。`MCU-Card` 仅用于更新主板 MCU 固件。
- **eMMC**：断开主板电源和 USB 连接，将拨码开关 3 和 4 拨回 `OFF`。

重新上电，等待系统启动。使用有线网络时，将网线接到主板的网口。

### 通过 SSH 登录

在路由器的设备列表中找到核心板的 IP 地址。从同一局域网的电脑打开终端，使用写入镜像时设置的用户名和实际 IP 地址登录。例如，用户名为 `maker`，IP 地址为 `192.168.1.50` 时，执行以下命令。

```bash
ssh maker@192.168.1.50
```

首次连接时核对主机指纹，按所选方式使用密码或密钥登录。若连接被拒绝，请检查 SSH 是否已启用。

## CM4 外设配置

以下设置适用于 Manta M4P / M5P / M8P 搭配 CM4 和 Raspberry Pi OS。只配置已连接的设备。

先备份 `/boot/firmware/config.txt`（旧版系统可能是 `/boot/config.txt`）。保存修改后重启 CM4。

### USB 2.0 Hub

在 CM4 上运行 `lsusb`。如果能看到接入主板的 USB 设备，无需修改配置。

如果所有 USB 设备都无法识别，先关机断电，确认拨码开关 4（`USBOTG`）已拨回 `OFF`。重新启动后，检查 `config.txt` 的 `[cm4]` 段。Raspberry Pi OS 默认使用以下配置启用 USB 主机模式。

```ini title="config.txt"
[cm4]
otg_mode=1
```

如果 CM4 已使用 `dtoverlay=dwc2,dr_mode=host`，请勿再为 CM4 启用 `otg_mode=1`。无需修改 `[cm5]` 段。

### DSI1 显示屏

断电后将显示屏接到主板的 DSI 接口。使用下表中的触摸屏时，注释掉 `display_auto_detect=1`，保留 `dtoverlay=vc4-kms-v3d`，在 `[all]` 段只加入与屏幕型号对应的一行。

| 显示屏型号 | 配置 |
| --- | --- |
| Raspberry Pi Touch Display（第一代，7 英寸） | `dtoverlay=vc4-kms-dsi-7inch` |
| Raspberry Pi Touch Display 2（5 英寸） | `dtoverlay=vc4-kms-dsi-ili9881-5inch` |
| Raspberry Pi Touch Display 2（7 英寸） | `dtoverlay=vc4-kms-dsi-ili9881-7inch` |

### CSI1 摄像头

断电后将摄像头接到主板的 CSI 接口。注释掉 `camera_auto_detect=1`，根据摄像头型号在 `[all]` 段加入对应的一行。

| 摄像头型号 | 配置 |
| --- | --- |
| Raspberry Pi Camera Module 2 | `dtoverlay=imx219` |
| Raspberry Pi Camera Module 3 | `dtoverlay=imx708` |

重启后运行 `rpicam-hello --list-cameras`，确认列表中有对应的传感器型号。
