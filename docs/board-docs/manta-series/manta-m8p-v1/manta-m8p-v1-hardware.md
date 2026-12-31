---
sidebar_position: 2
description: Manta M8P V1.0 和 V1.1 的引脚图，驱动跳线设置，风扇与传感器接线
---

# Manta M8P V1 硬件功能

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning

请先断开主板电源和 USB 连接，再接线或调整硬件。切勿带电插拔驱动模块或更改跳线。

:::

## 外观尺寸

<ResourceCard
    title="Manta M8P V1.0 三维模型"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/3D/BIGTREETECH%20MANTA%20M8P%20V1.0.step"
    fileName="BIGTREETECH MANTA M8P V1.0.step"
/>

<ResourceCard
    title="Manta M8P V1.1 三维模型"
    fileType="STEP"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/3D/BIGTREETECH%20MANTA%20M8P%20V1.1.step.zip"
    fileName="BIGTREETECH MANTA M8P V1.1.step.zip"
/>

<Tabs groupId="m8p-dim">
    <TabItem value="m8p-dim-1" label="正面尺寸" default>
        <ImageView src={require('./img/M8P_dimensions_1.png').default} width="100%"/>
    </TabItem>
    <TabItem value="m8p-dim-2" label="反面尺寸">
        <ImageView src={require('./img/M8P_dimensions_2.png').default} width="100%"/>
    </TabItem>
</Tabs>

## Pinout

<ResourceCard
    title="Manta M8P V1.0 原理图"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/Hardware/BIGTREETECH%20MANTA%20M8P%20V1.0-SCH.pdf"
    fileName="BIGTREETECH MANTA M8P V1.0-SCH.pdf"
/>

<ResourceCard
    title="Manta M8P V1.1 原理图"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/Hardware/BIGTREETECH%20MANTA%20M8P%20V1.1-SCH.pdf"
    fileName="BIGTREETECH MANTA M8P V1.1-SCH.pdf"
/>

<Tabs groupId="m8p-v1-board" queryString="board">
    <TabItem value="v1-1" label="Manta M8P V1.1" default>

        V1.1 的 `FAN4` 是两线接口。请忽略图中四线 `FAN4` 的标注。`PC13` 已单独引出至 `J37`。

        <ImageView src={require('./img/M8P_pinout-v1_1.png').default} width="100%"/>
    </TabItem>
    <TabItem value="v1-0" label="Manta M8P V1.0">
        <ImageView src={require('./img/M8P_pinout-v1_0.png').default} width="100%"/>
    </TabItem>
</Tabs>

:::info[Manta M8P V1.1 新增功能]

CAN 接口（两个 2 针 XH2.54 接口）

USB 端口功能选择（UART 转 USB 或 USB OTG）

Pi FAN（由 GPIO26 控制）

<ImageView src={require('./img/M8P_Add_Func1.png').default} width="80%"/>

:::

## 硬件功能配置

### USB 供电

主板通电后，MCU 左侧的红色指示灯 D32 亮起。仅在通过 USB 给主板供电或向外供电时短接 VUSB。

<ImageView src={require('./img/M8P_USB_PS.png').default} width="80%"/>

### 步进电机驱动

:::note[第 6 路电机只能单向转动]

此问题仅影响少量 M8P V1.1 主板，V1.0 不受影响。如果遇到此问题，请核对主板版本并[提交支持工单](https://biqu3d.com/pages/submit-a-ticket)。

:::

#### TMC 2208 / TMC 2209 UART 模式

<ImageView src={require('./img/M8P_uart.png').default} width="80%"/>

#### TMC 2130 / TMC 5160 SPI 模式

<ImageView src={require('./img/M8P_spi.png').default} width="80%"/>

#### TMC 无感归零

使用无感归零时，按图短接对应轴的 DIAG 跳线。使用机械限位开关时，移除该轴的 DIAG 跳线。

<ImageView src={require('./img/M8P_Dri_sensorless.png').default} width="80%"/>

#### 仅使用 STEP/DIR 驱动

按所需细分设置跳线。A4988 使用 `MS1` 至 `MS3`，DRV8825 使用 `MS0` 至 `MS2`。这两种驱动都需要用跳线帽短接 `RST` 和 `SLP`。

<ImageView src={require('./img/M8P_Dri_Step.png').default} width="80%"/>

### 驱动电压选择

:::warning

使用 48 V 独立供电时，请先确认驱动模块支持该电压，按图设置跳线，并将电源接到驱动专用输入端。切勿将 48 V 接到主板或热床电源输入端。

:::

<Tabs groupId="m8p-driver-power">
    <TabItem value="m8p-power-24" label="使用 24 V 电源" default>
        <ImageView src={require('./img/M8P_driver_24.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m8p-power-48" label="使用 48 V 电源">
        <ImageView src={require('./img/M8P_driver_48.png').default} width="80%"/>
    </TabItem>
</Tabs>

### 核心板安装

断电后再插拔核心板。保持核心板周围通风，长时间高负载运行时可加装散热片或风扇。

<Tabs groupId="m8p-cm">
    <TabItem value="m8p-cm-rpi" label="使用树莓派 CM4/CM5" default>
        <ImageView src={require('./img/M8P_cm_rpi.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m8p-cm-cb" label="使用 CB1/CB2">
        <ImageView src={require('./img/M8P_cm_cb.png').default} width="80%"/>
    </TabItem>
</Tabs>

### SD 卡接口

M8P V1.0 与 V1.1 均设有两个用途不同的 microSD 卡槽，且卡槽位置相同。下图使用 V1.1 的商品背面图，卡槽位置说明同样适用于 V1.0；勿将系统卡与 MCU 固件卡混用。

<ImageView
    src={require('./img/manta-m8p-v1-sd-cards.webp').default}
    width="100%"
/>

| 卡槽 | 用途 |
| --- | --- |
| SOC-Card | 供使用 microSD 卡的核心板存放系统镜像，不用于更新主板 MCU 固件。 |
| MCU-Card | 用于更新主板 MCU 固件，不是核心板的系统卡槽。 |

:::warning[MCU-Card 使用条件]

通过 MCU-Card 更新固件，要求主板保留出厂自带的 Bootloader。若 Bootloader 被擦除或覆盖，该卡槽便无法执行固件更新；须先通过其他烧录方式恢复适用于此型号及硬件版本的出厂 Bootloader。

:::

### 风扇电压选择

根据风扇的额定电压设置跳线帽。

:::warning

`FAN6` 与接近开关共用供电电压。调整 `FAN6` 的电压前，请确认风扇和接近开关均支持所选电压。

:::

<ImageView src={require('./img/M8P_fan.png').default} width="60%"/>

### PWM 风扇接线（4 Pin）

<Tabs groupId="m8p-v1-board" queryString="board">
    <TabItem value="v1-1" label="Manta M8P V1.1" default>

        四线 PWM 风扇接 `FAN5` 或 `FAN6`。`FAN4` 仅支持两线风扇，使用 `PE4` 控制，不支持测速。

        按本页引脚图的方向，各接口从左到右的引脚如下。

        | 接口 | PWM 控制 | 转速反馈 | 电源 | 地 |
        | --- | --- | --- | --- | --- |
        | FAN5 | PB8 | PC14 | VF5 | GND |
        | FAN6 | PB9 | PC15 | VF6 | GND |

    </TabItem>
    <TabItem value="v1-0" label="Manta M8P V1.0">

        四线 PWM 风扇可接 `FAN4`，`FAN5` 或 `FAN6`。`FAN4` 使用 `PE4` 控制，通过 `PC13` 读取转速。

        <ImageView src={require('./img/M8P_4_pin_pwm.png').default} width="60%"/>

    </TabItem>
</Tabs>

### 温度传感器设置（$100\,\mathrm{k}\Omega$ NTC 或 PT1000）

TH0–TH3 接 $100\,\mathrm{k}\Omega$ NTC 热敏电阻时，移除对应的 PT 跳线帽。上拉电阻为 $4.7\,\mathrm{k}\Omega$（精度 0.1%），Klipper 中使用 `pullup_resistor: 4700`。

:::info

接 PT1000 时，插上对应的 PT 跳线帽，上拉电阻变为 $2.2\,\mathrm{k}\Omega$。在对应的 Klipper 配置段中设置 `sensor_type: PT1000` 和 `pullup_resistor: 2200`。

这种接法的测温精度低于使用 MAX31865 模块。

<ImageView src={require('./img/M8P_pt1000.png').default} width="30%"/>

:::

### BLTouch

<ImageView src={require('./img/M8P_BLTouch.png').default} width="80%"/>

### 接近开关接线

接近开关的供电电压由 `FAN6` 的电压跳线决定。接线前，请确认所选电压符合接近开关的供电要求。

<Tabs groupId="m8p-proximity">
    <TabItem value="m8p-proximity-npn" label="NPN 接近开关" default>
        <ImageView src={require('./img/M8P_Proximity_npn.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m8p-proximity-pnp" label="PNP 接近开关">
        <ImageView src={require('./img/M8P_Proximity_pnp.png').default} width="80%"/>
    </TabItem>
</Tabs>

### ADXL345 加速计

:::info

使用加速度计参考 Klipper [Measuring_Resonances](https://www.klipper3d.org/Measuring_Resonances.html)

请参阅 [Manta M8P V1 固件配置](./manta-m8p-v1-firmware.md#adxl345) 中的 ADXL345 示例。

:::

<ImageView src={require('./img/M8P_ADXL345.png').default} width="80%"/>

### NeoPixel

<ImageView src={require('./img/M8P_RGB.png').default} width="80%"/>

### 断料检测

<ImageView src={require('./img/M8P_Filament.png').default} width="80%"/>

### GPIO（40 Pin）

下图为 Raspberry Pi CM4 的引脚定义。使用 CB1 时，请按 [CB1 的 40 Pin GPIO 引脚表](../../iot-series/iot-cb1/iot-cb1-hardware.md#40-pin-gpio) 接线。

<ImageView src={require('./img/M8P_40_Pin.png').default} width="60%"/>

### DSI/CSI 接线

使用 CM4 时，主板的 DSI 和 CSI 接口分别对应 DSI1 和 CSI1。接线后按 [CM4 外设配置](../manta-core-image-rpi.md#cm4-外设配置) 设置驱动。CB1 不支持这两个接口。

<ImageView src={require('./img/M8P_DSI.png').default} width="80%"/>

### LCD 接线（EXP1 / EXP2）

将屏幕的 EXP1 和 EXP2 分别接到主板的同名接口。

<ImageView src={require('./img/manta-m8p-v1-lcd.webp').default} width="80%"/>

### Relay V1.2 继电器模块

断电后，按图连接主板与 Relay V1.2 的控制线。

<ImageView src={require('./img/manta-m8p-v1-relay.webp').default} width="80%"/>
