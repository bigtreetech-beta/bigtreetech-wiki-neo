---
sidebar_position: 2
description: EBB36 CAN 引脚和接线
---

# EBB36 CAN 硬件功能

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning[接线前断电]

关闭打印机并断开 VIN 和 USB，再插拔电机，加热棒或跳线。按引脚图核对电源极性。USB 供电仅用于 MCU，不能驱动加热棒和电机。

:::

## 外观尺寸

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('./img/G0B1/EBB_G0B1_Diagram.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('./img/072/EBB_072_Diagram.png').default} width="60%"/>

    </TabItem>
</Tabs>

## 引脚图 {/* #pinout */}

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('./img/G0B1/EBB_G0B1_Pin.png').default} width="76%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('./img/072/EBB_072_Pin.png').default} width="76%"/>

    </TabItem>
</Tabs>

| 版本 | CAN RX / TX | 加热棒 | TH0 |
| --- | --- | --- | --- |
| V1.0 | PB8 / PB9 | PB1 | PA0 |
| V1.1 | PB0 / PB1 | PA2 | PA3 |
| V1.2 | PB0 / PB1 | PB13 | PA3 |

## 硬件功能配置

### USB 接口供电

仅在使用 USB 单独给 MCU 供电时短接 `VUSB`。恢复 VIN 供电前，先断开 USB 并取下跳线帽。

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('./img/G0B1/EBB_G0B1_USB_Power.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('./img/072/EBB_072_USB_Power.png').default} width="60%"/>

    </TabItem>
</Tabs>

:::danger[EBB36 / EBB42 V1.1]

V1.1 进入 DFU 模式时会将加热输出 `PA2` 置为高电平。先关闭打印机电源并断开工具板 VIN，确认加热棒无法通电，再通过 USB 单独给 MCU 供电。退出 DFU 并确认配置与版本匹配后，断电恢复接线。

:::

### CAN

工具板位于 CAN 总线末端时接上 `120R` 跳线。中间节点不接。详见 [CAN 接线与终端电阻](../ebb-can.mdx#wiring)。

## 硬件安装

将挤出机电机接到电机接口，加热棒接到加热输出。风扇电源取自 VIN，风扇额定电压必须与输入电压一致。

### TH0

- 100K NTC：不接 `2.2K` 跳线，使用 $4.7\,\mathrm{k\Omega}$ 上拉电阻。`sensor_type` 必须与热敏电阻型号匹配，`pullup_resistor` 为 `4700`。
- PT1000：仅在带上拉选择跳线的板上，短接对应跳线，设置 `sensor_type: PT1000` 和 `pullup_resistor: 2200`。若使用 MAX31865 接口，按下表设置。

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('./img/G0B1/EBB_G0B1_PT100.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('./img/072/EBB_072_PT100.png').default} width="60%"/>

    </TabItem>
</Tabs>

### MAX31865

仅适用于带 MAX31865 的版本。将探头接到专用接口，断电后按开关编号设置拨码。`ON` 方向以开关上的标记为准。

| 探头 | 1 | 2 | 3 | 4 | `rtd_nominal_r` | `rtd_reference_r` | `rtd_num_of_wires` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PT100 (2 线) | ON | ON | ON | OFF | 100 | 430 | 2 |
| PT1000 (2 线) | ON | ON | OFF | ON | 1000 | 4300 | 2 |
| PT100 (4 线) | OFF | OFF | ON | OFF | 100 | 430 | 4 |
| PT1000 (4 线) | OFF | OFF | OFF | ON | 1000 | 4300 | 4 |

下图依次为两线和四线接法。

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('./img/G0B1/EBB_G0B1_TwoW.png').default} width="45%"/>

        <ImageView src={require('./img/G0B1/EBB_G0B1_FourW.png').default} width="45%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('./img/072/EBB_072_TwoW.png').default} width="45%"/>

        <ImageView src={require('./img/072/EBB_072_FourW.png').default} width="45%"/>

    </TabItem>
</Tabs>

### BLTouch

核对信号线，电源和地线的位置。接好后按实际安装位置校准探针偏移量。

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('./img/G0B1/EBB_G0B1_BLTouch.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('./img/072/EBB_072_BLTouch.png').default} width="60%"/>

    </TabItem>
</Tabs>

### 耗材传感器

图中单路断料开关的信号线在 V1.0 上接 `PB6`，在 V1.1 / V1.2 上接 `PB3`。若使用官方示例的双信号接法，V1.1 / V1.2 的断料开关接 `PB4`，运动传感器接 `PB3`。请按接线设置 `switch_pin`，不要让两个传感器共用一个信号引脚。

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('./img/G0B1/EBB_G0B1_Broke.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('./img/072/EBB_072_Broke.png').default} width="60%"/>

    </TabItem>
</Tabs>

### NeoPixel

按 `5V`，数据和 `GND` 标记连接，数据线接灯带输入端。

<Tabs groupId="ebb-36-gen1-layout" queryString="layout">
    <TabItem value="v1-1-v1-2" label="V1.1 / V1.2" default>

        <ImageView src={require('./img/G0B1/EBB_G0B1_RGB.png').default} width="60%"/>

    </TabItem>
    <TabItem value="v1-0" label="V1.0">

        <ImageView src={require('./img/072/EBB_072_RGB.png').default} width="60%"/>

    </TabItem>
</Tabs>
