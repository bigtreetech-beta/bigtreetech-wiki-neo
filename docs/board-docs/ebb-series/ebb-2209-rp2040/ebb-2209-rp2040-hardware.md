---
sidebar_position: 2
description: 供电，接线和传感器选择
---

# EBB SB2209 CAN (RP2040) 硬件功能

:::warning[接线前断电]

关闭打印机并断开 VIN 和 USB，再插拔电机，加热棒或跳线。按引脚图核对电源极性。USB 供电仅用于 MCU，不能驱动加热棒和电机。

:::

## 引脚图 {/* #pinout */}

<ImageView src={require('./img/ebb-2209-rp2040-pinout.png').default} width="90%"/>

## 供电与 CAN

1. 常规运行时将电源接到 VIN 和 GND。仅用 USB 供电刷写时接上 `USB_5V` 跳线，刷写结束后拔掉 USB 并取下跳线。
2. 按引脚图连接 CANH 和 CANL，固件中选择 RX `gpio4` 和 TX `gpio5`。

工具板位于 CAN 总线末端时接上 `120R` 跳线。中间节点不接。详见 [CAN 接线与终端电阻](../ebb-can.mdx#wiring)。

## 电机和热端

将散热片装到驱动芯片上，按引脚图连接电机两组线圈。加热棒接 `HE0`。固定线束时为工具头移动预留长度，避免接插件受力。

### TH0

将热敏电阻接到 `TH0`，在 `[extruder]` 中按实际传感器型号设置 `sensor_type`。`gpio28` 用于板载温度传感器，热端使用 `gpio27`。

### MAX31865

仅适用于带 MAX31865 的版本。将探头接到专用接口，断电后按开关编号设置拨码。`ON` 方向以开关上的标记为准。

| 探头 | 1 | 2 | 3 | 4 | `rtd_nominal_r` | `rtd_reference_r` | `rtd_num_of_wires` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PT100 (2 线) | ON | ON | ON | OFF | 100 | 430 | 2 |
| PT1000 (2 线) | ON | ON | OFF | ON | 1000 | 4300 | 2 |
| PT100 (4 线) | OFF | OFF | ON | OFF | 100 | 430 | 4 |
| PT1000 (4 线) | OFF | OFF | OFF | ON | 1000 | 4300 | 4 |

## 风扇和灯带

连接 EBB SB0000 CAN 子板前核对插接方向。涡轮风扇和轴流风扇共用电压选择，二者额定电压必须一致。按子板标记选择 5 V，12 V 或 VIN。四线风扇单独选压，每组只能选择一个电源。

| 接口 | 信号引脚 |
| --- | --- |
| 两线风扇 | `gpio13` / `gpio14` |
| 四线风扇 | PWM `gpio15`，转速反馈 `gpio12` |
| NeoPixel | `gpio16` |

## 探针和限位开关

- BLTouch 信号接 `gpio21`，控制接 `gpio22`。X 限位开关使用 `gpio24`。
- `gpio6` 接口由风扇和接近开关共用。接近开关选择 `IND`，风扇选择 `FAN`。使用 NPN 开关时短接 `NPN`，使用 PNP 时移除该跳线。不要同时启用两种功能。

完整装配图和线长建议见 [StealthBurner 装配指南](https://github.com/bigtreetech/EBB/blob/master/EBB%20SB2209%20CAN%20%28RP2040%29/Build%20Guide/EBB%20SB2209%20CAN%20V1.0%EF%BC%88RP2040%EF%BC%89Build%20Guide_20250508.pdf)。
