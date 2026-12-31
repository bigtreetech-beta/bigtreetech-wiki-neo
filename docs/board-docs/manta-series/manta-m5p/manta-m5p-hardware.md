---
sidebar_position: 2
description: Manta M5P 硬件功能配置
---

# Manta M5P 硬件功能

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning

请先断开主板电源和 USB 连接，再接线或调整硬件。切勿带电插拔驱动模块或更改跳线。

:::

## 外观尺寸

<ResourceCard
    title="Manta M5P 三维模型"
    fileType="STEP"
    fileUrl="https://github.com/bigtreetech/Manta-M5P/blob/master/3D/BIGTREETECH%20MANTA%20M5P-step.rar"
    fileName="BIGTREETECH MANTA M5P-step.rar"
/>

<Tabs groupId="m5p-dim">
    <TabItem value="m5p-dim-1" label="正面尺寸" default>
        <ImageView src={require('./img/M5P_Dimension1.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m5p-dim-2" label="反面尺寸">
        <ImageView src={require('./img/M5P_Dimension2.png').default} width="80%"/>
    </TabItem>
</Tabs>

## Pinout

<ResourceCard
    title="Manta M5P V1.0 原理图"
    fileUrl="https://github.com/bigtreetech/Manta-M5P/blob/master/Hardware/BIGTREETECH%20MANTA%20M5P%20V1.0-SCH.pdf"
    fileName="BIGTREETECH MANTA M5P V1.0-SCH.pdf"
/>

<ImageView src={require('./img/manta-m5p-pinout.png').default} width="100%"/>

## 步进电机驱动

### 驱动模式

<Tabs groupId="m5p-stepper-driver">
    <TabItem value="tmc-uart" label="UART 模式" default>
        <ImageView
            src={require('./img/manta-m5p-driver-uart.png').default}
            alt="" width="80%"
        />
    </TabItem>
    <TabItem value="tmc-spi" label="SPI 模式">
        <ImageView
            src={require('./img/manta-m5p-driver-spi.png').default}
            alt="" width="80%"
        />
    </TabItem>
    <TabItem value="step-dir" label="STEP/DIR 模式">
        按所需细分设置跳线。A4988 使用 `MS1` 至 `MS3`，DRV8825 使用 `MS0` 至 `MS2`。这两种驱动都需要用跳线帽短接 `RST` 和 `SLP`。
        <ImageView
            src={require('./img/manta-m5p-driver-step.png').default}
            alt="" width="80%"
        />
    </TabItem>
</Tabs>

### TMC 无感归零

使用无感归零时，按图短接对应轴的 DIAG 跳线。使用机械限位开关时，移除该轴的 DIAG 跳线。

<ImageView src={require('./img/manta-m5p-sensorless.png').default} width="80%"/>

### 驱动电压选择

:::warning

使用 48 V 独立供电时，请先确认驱动模块支持该电压，再按图设置跳线。48 V 电源只能接到驱动专用电源输入端，切勿接到主板电源输入端或热床输出端。

:::

<Tabs groupId="m5p-driver-power">
    <TabItem value="m5p-power-24" label="使用 24 V 电源" default>
        <ImageView src={require('./img/manta-m5p-driver-24.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m5p-power-48" label="使用 48 V 电源">
        <ImageView src={require('./img/manta-m5p-driver-48.png').default} width="80%"/>
    </TabItem>
</Tabs>

## 核心板

### 核心板安装

断电后再插拔核心板。保持核心板周围通风，长时间高负载运行时可加装散热片或风扇。

<Tabs groupId="m5p-cm">
    <TabItem value="m5p-cm-rpi" label="使用树莓派 CM4/CM5" default>
        <ImageView src={require('./img/m5p_cm_rpi.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m5p-cm-cb" label="使用 CB1/CB2">
        <ImageView src={require('./img/m5p_cm_cb.png').default} width="80%"/>
    </TabItem>
</Tabs>

### SD 卡接口

M5P 主板设有两个用途不同的 SD 卡槽：SOC-Card 位于正面，MCU-Card 位于背面。下方分别使用 M5P V1.0 的正面和背面正视商品图标注卡槽位置。

<ImageView
    src={require('./img/manta-m5p-soc-card.webp').default}
    width="100%"
/>

<ImageView
    src={require('./img/manta-m5p-mcu-card.webp').default}
    width="100%"
/>

| 卡槽 | 用途 |
| --- | --- |
| SOC-Card | 供使用 microSD 卡的核心板存放系统镜像，不用于更新主板 MCU 固件。 |
| MCU-Card | 用于更新主板 MCU 固件，不是核心板的系统卡槽。 |

:::warning[MCU-Card 使用条件]

通过 MCU-Card 更新固件，要求主板保留出厂自带的 Bootloader。若 Bootloader 被擦除或覆盖，该卡槽便无法执行固件更新；须先通过其他烧录方式恢复适用于此型号及硬件版本的出厂 Bootloader。

:::

### USB 供电

主板通电后，MCU 左侧的红色指示灯 D22 亮起。仅在使用 USB 供电时短接 VUSB。

<ImageView src={require('./img/M5P_USB_PS.png').default} width="45%"/>

### GPIO（40 Pin）

下图为 Raspberry Pi CM4 的引脚定义。使用 CB1 时，请按 [CB1 的 40 Pin GPIO 引脚表](../../iot-series/iot-cb1/iot-cb1-hardware.md#40-pin-gpio) 接线。

<ImageView src={require('./img/manta-m5p-cm4-gpio.webp').default} width="100%"/>

### DSI / CSI 连接

使用 CM4 时，主板的 DSI 和 CSI 接口分别对应 DSI1 和 CSI1。接线后按 [CM4 外设配置](../manta-core-image-rpi.md#cm4-外设配置) 设置驱动。CB1 不支持这两个接口。

<ImageView src={require('./img/M5P_DSI.png').default} width="100%"/>

## 风扇

### 风扇电压选择

使用跳线帽配置输出电压

:::warning

在选择电压之前，请确认风扇的工作电压

:::

<ImageView src={require('./img/manta-m5p-fan-voltage.png').default} width="40%"/>

## 传感器

### BLTouch

<ImageView src={require('./img/M5P_BLTouch_Wiring.png').default} width="80%"/>

### 温度传感器设置（$100\,\mathrm{k}\Omega$ NTC 或 PT1000）

TH0–TH1 接 $100\,\mathrm{k}\Omega$ NTC 热敏电阻时，移除对应的 PT 跳线帽。上拉电阻为 $4.7\,\mathrm{k}\Omega$（精度 0.1%），Klipper 中使用 `pullup_resistor: 4700`。

:::info[使用 PT1000]

接 PT1000 时，插上对应的 PT 跳线帽，上拉电阻变为 $2.2\,\mathrm{k}\Omega$。在对应的 Klipper 配置段中设置 `sensor_type: PT1000` 和 `pullup_resistor: 2200`。

这种接法的测温精度低于使用 MAX31865 模块。

<ImageView src={require('./img/M5P_100K.png').default} width="20%"/>

:::

### 耗材传感器

<ImageView src={require('./img/M5P_Filament.png').default} width="80%"/>

### 接近开关接线

使用图示的 PNP 接近开关时，短接 `Pull UP` 跳线。

<ImageView src={require('./img/M5P_Proximity-PNP.png').default} width="80%"/>

:::info[NPN 接近开关]

NPN 接近开关不需要接 `Pull UP` 跳线帽

:::

## 其他硬件

### NeoPixel

<ImageView src={require('./img/M5P_RGB_Wiring.png').default} width="80%"/>

### LCD 接线（EXP1 / EXP2）

将屏幕的 EXP1 和 EXP2 分别接到主板的同名接口。

<ImageView src={require('./img/manta-m5p-lcd.webp').default} width="80%"/>
