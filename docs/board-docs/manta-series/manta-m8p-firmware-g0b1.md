---
sidebar_position: 10
---

# Manta M8P V1 固件烧录 (STM32G0B1)

V1.0 使用 USB。V1.1 可使用 USB，也可通过板载 CAN 接口连接工具板。

## 编译 Klipper 固件

通过 SSH 登录已安装 Klipper 的上位机，执行以下命令。

```bash
cd ~/klipper
make clean
make menuconfig
```

保留出厂引导程序并使用 microSD 卡更新时，按下表设置。

| 选项 | 设置 |
| --- | --- |
| Enable extra low-level configuration options | 启用 |
| Micro-controller Architecture | STMicroelectronics STM32 |
| Processor model | STM32G0B1 |
| Bootloader offset | 8KiB bootloader |
| Clock Reference | 8 MHz crystal |
| Communication interface | USB (on PA11/PA12) |

如需桥接 CAN（仅 V1.1），将 `Communication interface` 改为 `USB to CAN bus bridge (USB on PA11/PA12)`，将 `CAN bus interface` 设为 `CAN bus (on PD12/PD13)`。所有节点的 CAN 速率须一致，例如 `1000000` bit/s。

按 `Q` 退出，按 `Y` 保存，然后编译。

```bash
make
```

## 通过 microSD 卡更新

此方式要求主板保留出厂引导程序。若已覆盖，请先恢复与主板型号和硬件版本匹配的出厂引导程序。

1. 将 `~/klipper/out/klipper.bin` 复制到 microSD 卡根目录，重命名为 `firmware.bin`。
2. 正常关闭上位机并断电，将卡插入主板的 `MCU-Card` 卡槽。系统卡留在 `SOC-Card` 中。
3. 上电并等待更新完成。关机断电后取出固件卡，检查文件是否已改名为 `FIRMWARE.CUR`。若文件名未变，请检查卡槽，文件名和引导程序。

## 通过 DFU 直接烧录（可选）

:::warning

以下方式会覆盖出厂引导程序。恢复对应型号和版本的出厂引导程序后，才能再次通过 MCU-Card 更新。需要保留该功能时，请使用上面的 microSD 卡方式。

:::

1. 重新运行 `make clean` 和 `make menuconfig`，将 `Bootloader offset` 改为 `No bootloader`。保存后运行 `make`。下图为 USB 通信示例。

   <ImageView src={require('./img/manta-m8p-v1-make-usb.png').default} width="80%"/>

2. 在主板通电时按住 `BOOT`，按下并松开 `RESET`，再松开 `BOOT`。
3. 在上位机运行 `lsusb`。确认目标主板是唯一显示为 `0483:df11` 的设备后，在 `~/klipper` 中执行以下命令。

   ```bash
   make flash FLASH_DEVICE=0483:df11
   ```

4. 烧录完成后，按 `RESET` 重启主板 MCU。

## 确认连接

启动上位机后，按所选通信方式配置 [Manta M8P V1 主板](./manta-m8p-v1/manta-m8p-v1-firmware.md)。
