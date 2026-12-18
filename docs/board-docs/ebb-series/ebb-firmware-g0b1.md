---
sidebar_position: 12
description: STM32G0B1 工具板的固件编译和刷写
---

# EBB 系列固件 (STM32G0B1)

本页适用于 EBB36 CAN V1.1/V1.2, EBB42 CAN V1.1/V1.2, EBB SB2240/2209 CAN (STM32G0B1)。先核对板上型号和 MCU，再选择通信方式。

:::danger[EBB36 / EBB42 V1.1]

V1.1 进入 DFU 模式时会将加热输出 `PA2` 置为高电平。先关闭打印机电源并断开工具板 VIN，确认加热棒无法通电，再通过 USB 单独给 MCU 供电。退出 DFU 并确认配置与版本匹配后，断电恢复接线。

:::

## 构建固件

使用 SSH 登录 Klipper 上位机，在当前使用的 Klipper 目录中配置固件。切换目标板时，请重新检查所有选项。

```bash
cd "$HOME/klipper"
make clean
make menuconfig
```

启用 `Enable extra low-level configuration options`。下图为直接刷写 CAN 固件的示例。

<ImageView src={require('./img/ebb-g0b1-make-can.png').default} width="75%"/>

| 选项 | 设置 |
| --- | --- |
| Micro-controller Architecture | STMicroelectronics STM32 |
| Processor model | STM32G0B1 |
| Clock Reference | 8 MHz crystal |
| CAN | CAN bus (on PB0/PB1) |
| USB | USB (on PA11/PA12) |
| CAN bus speed | `1000000` |

`Communication interface` 只选一项。通过 USB 线刷写也可以使用 CAN 通信。选择 CAN 时，波特率必须与已有总线一致。

这里的 `PB0/PB1` 不适用于 EBB36 GEN2 和 EBB42 GEN2。GEN2 使用 `PB12/PB13`。

直接刷写 Klipper 时，`Bootloader offset` 选择 `No bootloader`。保留 Katapult 时，选择与其 `Application start offset` 相同的偏移量，例如 `8KiB bootloader`。不知道当前偏移量时，请先核实，避免覆盖引导程序。

按 `Q` 退出，按 `Y` 保存，执行 `make`。

## 写入固件

已安装 Katapult 且希望保留它时，跳过下面的 USB 直刷步骤，按 [通过 CAN 更新固件](./ebb-can.mdx#katapult) 操作。

1. 关闭打印机电源并断开工具板 VIN。按板上标记接上 `VUSB` 或 `USB_5V` 跳线，用 USB 数据线连接上位机，单独给 MCU 供电。
2. 按住 BOOT，按下并松开 RESET，再松开 BOOT，进入 DFU 模式。执行 `lsusb`，确认只有目标板显示 `0483:df11`。
3. 在 Klipper 目录中执行下列命令。

```bash
make flash FLASH_DEVICE=0483:df11
```

写入完成后断开 USB，取下 USB 供电跳线，检查接线后恢复正常供电。

## 确认连接

- CAN 通信请按 [CAN 总线配置](./ebb-can.mdx) 查询 UUID。
- USB 通信请重新连接数据线，执行 `ls /dev/serial/by-id/`。在工具板的 MCU 配置段中用 `serial:` 和实际设备路径替换 `canbus_uuid:`。

如果未发现设备，请检查数据线，跳线和供电，再核对 MCU，引导偏移量及固件通信接口。
