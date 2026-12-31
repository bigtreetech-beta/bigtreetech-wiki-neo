---
sidebar_position: 3
description: EBB SB2209 CAN (RP2040) 的 Klipper 引脚配置与首次检查
---

# EBB SB2209 CAN (RP2040) 固件配置

## 写入 Klipper 固件

按 [RP2040 固件教程](../ebb-firmware-rp2040.md) 操作。CAN 使用 RX `gpio4` 和 TX `gpio5`。请勿使用 STM32G0B1 或 SB2209 USB 的固件和配置。

## 连接工具板

在 `printer.cfg` 中配置 `[mcu EBBCan]`。CAN 和 USB 二选一，将示例 UUID 或串口路径替换为实际值。

- CAN：按 [CAN 总线配置](../ebb-can.mdx) 设置 `can0`，查询工具板 UUID。
- USB：执行 `ls /dev/serial/by-id/`，用 `serial: /dev/serial/by-id/...` 替换下面的 `canbus_uuid:` 行。

```klipper_cfg
[mcu EBBCan]
canbus_uuid: 11aa22bb33cc
```

## Klipper 配置文件参考

下列内容是引脚示例。将对应参数合并到已有配置段，不要重复添加同名配置段。保留打印机实际的挤出机传动参数，喷嘴直径，温控方式和温度限制。按电机规格设置 `run_current`，并核对方向。

以下热敏电阻示例仅适用于 EPCOS 100K B57560G104F。使用其他传感器时，先按硬件页和下方说明修改配置，再启动 Klipper。

```klipper_cfg
[temperature_sensor EBB_NTC]
sensor_type: Generic 3950
sensor_pin: EBBCan:gpio28

[adxl345]
cs_pin: EBBCan:gpio1
spi_software_sclk_pin: EBBCan:gpio2
spi_software_mosi_pin: EBBCan:gpio0
spi_software_miso_pin: EBBCan:gpio3
axes_map: z,-y,x

[extruder]
step_pin: EBBCan:gpio18
dir_pin: !EBBCan:gpio19
enable_pin: !EBBCan:gpio17
heater_pin: EBBCan:gpio7
sensor_type: EPCOS 100K B57560G104F
sensor_pin: EBBCan:gpio27
pullup_resistor: 4700

[fan]
pin: EBBCan:gpio13

[heater_fan hotend_fan]
pin: EBBCan:gpio14
heater: extruder
heater_temp: 50.0

[tmc2209 extruder]
uart_pin: EBBCan:gpio20
run_current: 0.650
```

<ResourceCard
    title="EBB SB2209 CAN (RP2040) V1.0 Klipper 配置示例"
    fileUrl="https://github.com/bigtreetech/EBB/blob/master/EBB%20SB2209%20CAN%20%28RP2040%29/sample-bigtreetech-ebb-sb-rp2040-canbus-v1.0.cfg"
    fileName="sample-bigtreetech-ebb-sb-rp2040-canbus-v1.0.cfg"
/>

### 温度传感器

直接接到 TH0 时，使用 `gpio27` 和 `pullup_resistor: 4700`，不要沿用 SB2209 USB 的引脚或上拉电阻配置。按实际传感器型号设置 `sensor_type`。接入 PT1000 时使用 `sensor_type: PT1000`。

改用 MAX31865 时，删除 TH0 的 `sensor_type`，`sensor_pin` 和 `pullup_resistor` 设置，在 `[extruder]` 中换成下列参数。示例为两线 PT100。其他探头须按 [拨码表](./ebb-2209-rp2040-hardware.md#max31865) 同步修改三个 `rtd_` 参数。

```klipper_cfg
sensor_type: MAX31865
sensor_pin: EBBCan:gpio9
spi_software_sclk_pin: EBBCan:gpio10
spi_software_mosi_pin: EBBCan:gpio8
spi_software_miso_pin: EBBCan:gpio11
rtd_nominal_r: 100
rtd_reference_r: 430
rtd_num_of_wires: 2
```

### 可选外设

仅启用已安装的外设。BLTouch 需要在 `[bltouch]` 中设置 `sensor_pin` 和 `control_pin`，并按实际安装位置设置和校准 `z_offset`。使用前先验证探针触发状态。

| 功能 | 引脚 |
| --- | --- |
| BLTouch `sensor_pin` | `^EBBCan:gpio21` |
| BLTouch `control_pin` | `EBBCan:gpio22` |
| NeoPixel | `EBBCan:gpio16` |
| 接近开关 | `^EBBCan:gpio6` |
| 四线风扇 PWM | `EBBCan:gpio15` |
| 转速反馈 | `EBBCan:gpio12` |

测量共振时，在 `[resonance_tester]` 中设置 `accel_chip: adxl345` 和打印范围内的 `probe_points`。若已有其他加速度计，请使用不同名称并指定本次测量的传感器。

## 首次通电检查

1. 保存配置并执行 `FIRMWARE_RESTART`。确认工具板已连接，室温读数合理且稳定。读数异常时不要加热。
2. 分别测试风扇和传感器。执行 `ACCELEROMETER_QUERY` 检查 ADXL345，按实际安装方向调整 `axes_map`。
3. 核对加热引脚和温度保护后，在现场监控首次升温。若未下达加热指令就开始升温，立即切断电源。
