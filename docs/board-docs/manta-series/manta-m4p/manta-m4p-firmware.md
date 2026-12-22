---
sidebar_position: 3
description: Manta M4P 固件配置
---

# Manta M4P 固件配置

## 准备工作

1. 安装核心板，按型号写入系统。请参阅 [Raspberry Pi CM4 / CM5 系统写入](../manta-core-image-rpi.md) 或 [CB1 系统写入与网络配置](../../iot-series/iot-cb1/iot-cb1-firmware.md)。
2. 在上位机安装 Klipper，查看主板上的 MCU 丝印，按芯片型号选择固件。

- **STM32G0B1**：按 [Manta M4P 烧录指南](../manta-m4p-firmware-g0b1.md) 编译并写入固件。
- **STM32G0B0**：在 `make menuconfig` 中将 `Processor model` 设为 `STM32G0B0`。烧录前请核对该硬件版本的引导程序偏移和晶振频率，切勿刷入 STM32G0B1 固件。

## 配置主板连接

### USB

在上位机运行以下命令，将主板的完整设备路径填入 `printer.cfg` 中 `[mcu]` 的 `serial:`。

```bash
ls /dev/serial/by-id/*
```

若未找到主板，请检查 MCU 是否已启动，编译时是否选择了 USB 通信。

## Klipper 配置参考

先备份 `printer.cfg`。按主板版本和实际接线核对引脚，填入实际的 MCU 连接信息，并按打印机参数设置各轴行程和温度传感器类型。保存后执行 `RESTART`，确认 Klipper 就绪且室温读数正常，再测试加热和运动。

[generic-bigtreetech-manta-m4p.cfg](https://github.com/bigtreetech/Manta-M4P/blob/master/Firmware/Klipper/generic-bigtreetech-manta-m4p.cfg)

[generic-bigtreetech-manta-m4p-voron0.cfg](https://github.com/bigtreetech/Manta-M4P/blob/master/Firmware/Klipper/generic-bigtreetech-manta-m4p-voron0.cfg)

### ADXL345

按[接线图](./manta-m4p-hardware.md#adxl345)将传感器接到 M4P 的 SPI 接口。在 `printer.cfg` 中添加或更新以下配置。

```klipper_cfg title="printer.cfg"
[adxl345]
cs_pin: PD9
spi_bus: spi1
```

保存后执行 `RESTART`，再执行 `ACCELEROMETER_QUERY`。正常时会返回三个轴的加速度值。
