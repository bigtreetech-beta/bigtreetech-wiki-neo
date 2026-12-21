---
sidebar_position: 10
description: Octopus 系列固件 (STM32F446 / STM32F429)
---

# Octopus 系列固件 (STM32F446 / STM32F429)

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## 构建固件

以下步骤保留出厂引导程序。若已安装 Katapult，请使用安装时的偏移量和更新方式。

通过 SSH 登录 Klipper 上位机，执行以下命令。

```bash
cd ~/klipper
make clean
make menuconfig
```

启用 `Enable extra low-level configuration options`，根据 MCU 丝印设置下列选项。

以下参数仅适用于搭载 STM32F446 或 STM32F429 的 Octopus 标准版和 Octopus Pro V1.0 / V1.0.1。

| 选项 | STM32F446 | STM32F429 |
| --- | --- | --- |
| Micro-controller Architecture | STMicroelectronics STM32 | STMicroelectronics STM32 |
| Processor model | STM32F446 | STM32F429 |
| Bootloader offset | 32KiB bootloader | 32KiB bootloader |
| Clock Reference | 12 MHz crystal | 8 MHz crystal |

- 使用 USB 串口时，选择 `USB (on PA11/PA12)`。
- 使用主板桥接 CAN 工具板时，选择 `USB to CAN bus bridge`，USB 使用 `PA11/PA12`，CAN 使用 `PD0/PD1`。新总线速率设为 `1000000`，已有总线请与所有节点保持一致。

按 `Q` 退出，按 `Y` 保存，运行 `make`。

## 写入固件

<Tabs groupId="octopus-f446-flash-method">
    <TabItem value="microsd" label="microSD 卡" default>

        若读卡器连接的是另一台电脑，请先通过 SFTP 将上位机上的 `~/klipper/out/klipper.bin` 下载到该电脑。

        1. 将 `klipper.bin` 复制到 FAT32 格式的 microSD 卡根目录，重命名为 `firmware.bin`。确认文件名没有重复的扩展名。
        2. 主板断电后插入卡，确认 BOOT 未短接且未按下，重新上电并等待更新完成。
        3. 断电取卡，确认文件已改名为 `FIRMWARE.CUR`。若文件名未变，检查卡格式，文件名和引导程序偏移量。

    </TabItem>
    <TabItem value="usb-dfu" label="USB DFU">

        已安装出厂引导程序且需要通过 USB 更新时，沿用上表偏移量。断电后断开加热负载，按板上标识设置 USB 供电跳线。使用 BOOT 跳线的主板，短接 BOOT 后连接 USB 数据线并复位。使用 BOOT 按键的主板，连接 USB 后按住 BOOT，按一下 RESET，再松开 BOOT。

        运行 `lsusb`，确认只有目标主板显示为 `0483:df11`，再在同一 Klipper 目录执行以下命令。

        ```bash
        make flash FLASH_DEVICE=0483:df11
        ```

        写入后断开 USB，移除已安装的 BOOT 跳线并恢复供电跳线。核对配置后再接回负载。

    </TabItem>
</Tabs>

## 确认连接

- USB 串口固件：在上位机执行 `ls -1 /dev/serial/by-id/*`，将目标主板对应的完整路径填入 `[mcu]` 的 `serial`。
- CAN 桥接固件：连接 CAN 总线并在两端接入终端电阻，按 [CAN 配置](../ebb-series/ebb-can.mdx#can0) 设置 `can0` 和 `txqueuelen 1024`，查询主板 UUID，填入 `[mcu]` 的 `canbus_uuid`。不要同时填写 `serial`。
