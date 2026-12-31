---
sidebar_position: 3
description: EBB36 CAN 的 Klipper 引脚配置与首次检查
---

# EBB36 CAN 固件配置

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## 写入 Klipper 固件

:::danger[EBB36 / EBB42 V1.1]

V1.1 进入 DFU 模式时会将加热输出 `PA2` 置为高电平。先关闭打印机电源并断开工具板 VIN，确认加热棒无法通电，再通过 USB 单独给 MCU 供电。退出 DFU 并确认配置与版本匹配后，断电恢复接线。

:::

| 板号 | 固件编译与刷写 | CAN RX / TX | 加热引脚 |
| --- | --- | --- | --- |
| V1.0 | [STM32F072](../ebb-firmware-f072.md) | PB8 / PB9 | PB1 |
| V1.1 | [STM32G0B1](../ebb-firmware-g0b1.md) | PB0 / PB1 | PA2 |
| V1.2 | [STM32G0B1](../ebb-firmware-g0b1.md) | PB0 / PB1 | PB13 |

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

<Tabs groupId="ebb-36-gen1-pins" queryString="revision">
    <TabItem value="v1-2" label="V1.2" default>

        ```klipper_cfg
        [adxl345]
        cs_pin: EBBCan:PB12
        spi_bus: spi2_PB2_PB11_PB10
        axes_map: x,y,z

        [extruder]
        step_pin: EBBCan:PD0
        dir_pin: !EBBCan:PD1
        enable_pin: !EBBCan:PD2
        heater_pin: EBBCan:PB13
        sensor_type: EPCOS 100K B57560G104F
        sensor_pin: EBBCan:PA3

        [fan]
        pin: EBBCan:PA0

        [heater_fan hotend_fan]
        pin: EBBCan:PA1
        heater: extruder
        heater_temp: 50.0

        [tmc2209 extruder]
        uart_pin: EBBCan:PA15
        run_current: 0.650
        ```

        <ResourceCard
            title="EBB36 CAN V1.2 Klipper 配置示例"
            fileUrl="https://github.com/bigtreetech/EBB/blob/master/EBB%20CAN%20V1.1%20and%20V1.2%20%28STM32G0B1%29/sample-bigtreetech-ebb-canbus-v1.2.cfg"
            fileName="sample-bigtreetech-ebb-canbus-v1.2.cfg"
        />

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        ```klipper_cfg
        [adxl345]
        cs_pin: EBBCan:PB12
        spi_bus: spi2_PB2_PB11_PB10
        axes_map: x,y,z

        [extruder]
        step_pin: EBBCan:PD0
        dir_pin: !EBBCan:PD1
        enable_pin: !EBBCan:PD2
        heater_pin: EBBCan:PA2
        sensor_type: EPCOS 100K B57560G104F
        sensor_pin: EBBCan:PA3

        [fan]
        pin: EBBCan:PA0

        [heater_fan hotend_fan]
        pin: EBBCan:PA1
        heater: extruder
        heater_temp: 50.0

        [tmc2209 extruder]
        uart_pin: EBBCan:PA15
        run_current: 0.650
        ```

        <ResourceCard
            title="EBB36 CAN V1.1 Klipper 配置示例"
            fileUrl="https://github.com/bigtreetech/EBB/blob/master/EBB%20CAN%20V1.1%20and%20V1.2%20%28STM32G0B1%29/sample-bigtreetech-ebb-canbus-v1.1.cfg"
            fileName="sample-bigtreetech-ebb-canbus-v1.1.cfg"
        />

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        ```klipper_cfg
        [adxl345]
        cs_pin: EBBCan:PB12
        spi_bus: spi2
        axes_map: x,y,z

        [extruder]
        step_pin: EBBCan:PA9
        dir_pin: !EBBCan:PA8
        enable_pin: !EBBCan:PA10
        heater_pin: EBBCan:PB1
        sensor_type: EPCOS 100K B57560G104F
        sensor_pin: EBBCan:PA0

        [fan]
        pin: EBBCan:PA1

        [heater_fan hotend_fan]
        pin: EBBCan:PA2
        heater: extruder
        heater_temp: 50.0

        [tmc2209 extruder]
        uart_pin: EBBCan:PA13
        run_current: 0.650
        ```

        <ResourceCard
            title="EBB36 CAN V1.0 Klipper 配置示例"
            fileUrl="https://github.com/bigtreetech/EBB/blob/master/EBB%20CAN%20V1.0%20%28STM32F072%29/sample-bigtreetech-ebb-canbus-v1.0.cfg"
            fileName="sample-bigtreetech-ebb-canbus-v1.0.cfg"
        />

    </TabItem>
</Tabs>

### 温度传感器

使用 TH0 时，按实际跳线选择 `pullup_resistor`。例如，接入 PT1000 并选用 $2.2\,\mathrm{k\Omega}$ 上拉电阻时，保留对应板号的 TH0 引脚，在 `[extruder]` 中设置以下参数。

```klipper_cfg
sensor_type: PT1000
pullup_resistor: 2200
```

改用 MAX31865 时，删除 TH0 的 `sensor_type`，`sensor_pin` 和 `pullup_resistor` 设置，在 `[extruder]` 中换成下列参数。示例为两线 PT100。其他探头须按 [拨码表](./ebb-36-hardware.md#max31865) 同步修改三个 `rtd_` 参数。

<Tabs groupId="ebb-36-gen1-pins" queryString="revision">
    <TabItem value="v1-2" label="V1.2" default>

        ```klipper_cfg
        sensor_type: MAX31865
        sensor_pin: EBBCan:PA4
        spi_bus: spi1
        rtd_nominal_r: 100
        rtd_reference_r: 430
        rtd_num_of_wires: 2
        ```

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        ```klipper_cfg
        sensor_type: MAX31865
        sensor_pin: EBBCan:PA4
        spi_bus: spi1
        rtd_nominal_r: 100
        rtd_reference_r: 430
        rtd_num_of_wires: 2
        ```

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        ```klipper_cfg
        sensor_type: MAX31865
        sensor_pin: EBBCan:PA15
        spi_bus: spi1a
        rtd_nominal_r: 100
        rtd_reference_r: 430
        rtd_num_of_wires: 2
        ```

    </TabItem>
</Tabs>

### 可选外设

仅启用已安装的外设。BLTouch 需要在 `[bltouch]` 中设置 `sensor_pin` 和 `control_pin`，并按实际安装位置设置和校准 `z_offset`。使用前先验证探针触发状态。

耗材传感器的 `switch_pin` 按实际接线填写。下表为官方示例的接法。若按硬件页的 V1.1 / V1.2 接线图将单路断料开关接到 `PB3`，则使用 `switch_pin: EBBCan:PB3`，并停用占用该引脚的运动传感器配置。

| 功能 | V1.0 | V1.1 / V1.2 |
| --- | --- | --- |
| BLTouch `sensor_pin` | `^EBBCan:PA5` | `^EBBCan:PB8` |
| BLTouch `control_pin` | `EBBCan:PA4` | `EBBCan:PB9` |
| NeoPixel | `EBBCan:PA3` | `EBBCan:PD3` |
| 耗材开关 | `EBBCan:PB6` | `EBBCan:PB4` |
| 耗材运动传感器 | `^EBBCan:PB7` | `^EBBCan:PB3` |

测量共振时，在 `[resonance_tester]` 中设置 `accel_chip: adxl345` 和打印范围内的 `probe_points`。若已有其他加速度计，请使用不同名称并指定本次测量的传感器。

## 首次通电检查

1. 保存配置并执行 `FIRMWARE_RESTART`。确认工具板已连接，室温读数合理且稳定。读数异常时不要加热。
2. 分别测试风扇和传感器。执行 `ACCELEROMETER_QUERY` 检查 ADXL345，按实际安装方向调整 `axes_map`。
3. 核对加热引脚和温度保护后，在现场监控首次升温。若未下达加热指令就开始升温，立即切断电源。
