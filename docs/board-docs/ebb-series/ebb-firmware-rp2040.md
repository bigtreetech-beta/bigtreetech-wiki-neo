---
sidebar_position: 13
description: RP2040 工具板的固件编译和刷写
---

# EBB 系列固件 (RP2040)

本页适用于 EBB SB2209 CAN V1.0 (RP2040)。先核对板上型号和 MCU，再选择通信方式。

## 构建固件

使用 SSH 登录 Klipper 上位机，在当前使用的 Klipper 目录中配置固件。切换目标板时，请重新检查所有选项。

```bash
cd "$HOME/klipper"
make clean
make menuconfig
```

启用 `Enable extra low-level configuration options`。下图为直接刷写 CAN 固件的示例。

<ImageView src={require('./img/ebb-rp2040-make-can.webp').default} width="75%"/>

| 选项 | 设置 |
| --- | --- |
| Micro-controller Architecture | Raspberry Pi RP2040/RP235x |
| Processor model | rp2040 |
| Flash chip (No bootloader) | W25Q080 with CLKDIV 2 |
| CAN | CAN bus, RX `4`, TX `5` |
| USB | USBSERIAL |
| CAN bus speed | `1000000` |

`Communication interface` 只选一项。通过 USB 线刷写也可以使用 CAN 通信。选择 CAN 时，波特率必须与已有总线一致。

直接刷写 Klipper 时，`Bootloader offset` 选 `No bootloader`。使用 Katapult 时，选 `16KiB bootloader`。RP2040 版 Katapult 的应用程序偏移量固定为 16 KiB，无需查找 STM32 的 `Application start offset` 选项。

按 `Q` 退出，按 `Y` 保存，执行 `make`。

## 写入固件

已安装 Katapult 且希望保留它时，跳过下面的 USB 直刷步骤，按 [通过 CAN 更新固件](./ebb-can.mdx#katapult) 操作。

1. 关闭打印机电源，断开工具板 VIN。使用 USB 单独供电时，接上 `USB_5V` 跳线，用 USB 数据线连接上位机。
2. 按住 BOOT，按下并松开 RESET，再松开 BOOT，进入 BOOTSEL 模式。执行 `lsusb`，确认只连接了一块 ID 为 `2e8a:0003` 的目标板。
3. 在 Klipper 目录中执行下列命令。也可以将 `out/klipper.uf2` 复制到 `RPI-RP2` 磁盘，二选一即可。

```bash
make flash FLASH_DEVICE=2e8a:0003
```

写入完成后断开 USB，取下 USB 供电跳线，检查接线后恢复正常供电。

## 确认连接

- CAN 通信请按 [CAN 总线配置](./ebb-can.mdx) 查询 UUID。
- USB 通信请重新连接数据线，执行 `ls /dev/serial/by-id/`。在工具板的 MCU 配置段中用 `serial:` 和实际设备路径替换 `canbus_uuid:`。

如果未发现设备，请检查数据线，跳线和供电，再核对 MCU，引导偏移量及固件通信接口。
