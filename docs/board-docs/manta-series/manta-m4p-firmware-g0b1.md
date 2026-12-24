---
sidebar_position: 10
description: 为 Manta M4P 的 STM32G0B1 编译 Klipper 固件并通过 microSD 卡或 USB 更新
---

# Manta M4P 固件烧录 (STM32G0B1)

请先核对 MCU 丝印。以下设置仅适用于 STM32G0B1。若标有 STM32G0B0，请参阅 [M4P 固件配置](./manta-m4p/manta-m4p-firmware.md) 中的型号说明。

## 编译 Klipper 固件

通过 SSH 登录已安装 Klipper 的上位机，执行以下命令。

```bash
cd ~/klipper
make clean
make menuconfig
```

保留出厂引导程序时，按下表设置。

| 选项 | 设置 |
| --- | --- |
| Enable extra low-level configuration options | 启用 |
| Micro-controller Architecture | STMicroelectronics STM32 |
| Processor model | STM32G0B1 |
| Bootloader offset | 8KiB bootloader |
| Clock Reference | 8 MHz crystal |
| Communication interface | USB (on PA11/PA12) |

<ImageView src={require('./img/manta-m4p-make-usb.png').default} width="80%"/>

按 `Q` 退出，按 `Y` 保存，然后编译。

```bash
make
```

## 通过 microSD 卡更新

此方式要求主板保留出厂引导程序。若已覆盖，请先恢复与主板型号和硬件版本匹配的出厂引导程序。

1. 将 `~/klipper/out/klipper.bin` 复制到 FAT32 格式的 microSD 卡根目录，重命名为 `firmware.bin`。
2. 正常关闭上位机并断电，将卡插入主板的 `MCU-Card` 卡槽。系统卡留在 `SOC-Card` 中。
3. 上电并等待更新完成。关机断电后取出固件卡，检查文件是否已改名为 `FIRMWARE.CUR`。若文件名未变，请检查卡槽，文件名和引导程序。

## 通过 USB 更新（DFU）

仅适用于已运行 Klipper 且可通过 USB 识别的 STM32G0B1 主板。首次烧录或无法识别主板时，使用上面的 microSD 卡方法。两种方法任选一种。

1. 确认打印已停止，加热器已关闭。在上位机查看 USB 设备，核对目标主板的完整路径。

    ```bash
    ls /dev/serial/by-id/*
    ```

2. 进入 Klipper 源码目录，将下例中的设备路径换成实际值。示例使用单实例服务 `klipper`。如有多台打印机，只停止目标主板对应的服务。

    ```bash
    cd ~/klipper
    sudo systemctl stop klipper
    make flash FLASH_DEVICE=/dev/serial/by-id/usb-Klipper_stm32g0b1xx_190028000D50415833323520-if00
    ```

3. 等待更新结束。再次执行 `ls /dev/serial/by-id/*`，确认主板已重新出现，再启动刚才停止的服务。

    ```bash
    sudo systemctl start klipper
    ```

如果 `dfu-util` 报错，请检查写入进度和设备是否重新出现。若无法确认更新成功，使用 microSD 卡重新烧录并检查连接。

## 确认连接

启动上位机后，按所选通信方式配置 [Manta M4P 主板](./manta-m4p/manta-m4p-firmware.md)。
