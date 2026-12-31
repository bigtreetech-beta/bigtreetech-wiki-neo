---
sidebar_position: 2
description: Manta M8P V2 硬件功能配置
---

# Manta M8P V2 硬件功能

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning

请先断开主板电源和 USB 连接，再接线或调整硬件。切勿带电插拔驱动模块或更改跳线。

:::

## 外观尺寸

<ResourceCard
    title="Manta M8P V2.0 三维模型"
    fileType="STEP"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V2.0/3D/BIGTREETECH%20MANTA%20M8P%20V2.0.zip"
    fileName="BIGTREETECH MANTA M8P V2.0.zip"
/>

<ImageView src={require('./img/m8p-v2-dimensions.png').default} width="100%"/>

## Pinout

<ResourceCard
    title="Manta M8P V2.0 原理图"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V2.0/Hardware/BIGTREETECH%20MANTA%20M8P%20V2.0-SCH.pdf"
    fileName="BIGTREETECH MANTA M8P V2.0-SCH.pdf"
/>

<ImageView src={require('./img/m8p-v2-pinout.png').default} width="100%"/>

## 步进电机驱动

### 电机驱动配置 (SPI / UART)

<Tabs groupId="m8p-v2-stepper-driver">
    <TabItem value="tmc-uart" label="UART 模式" default>
        <ImageView
            src={require('./img/m8p_v2_0_tmc_uart.png').default}
            alt="" width="100%"
        />
    </TabItem>
    <TabItem value="tmc-spi" label="SPI 模式">
        <ImageView
            src={require('./img/m8p_v2_0_tmc_spi.png').default}
            alt="" width="100%"
        />
    </TabItem>
    <TabItem value="step-dir" label="STEP/DIR 模式">
        按所需细分设置跳线。A4988 使用 `MS1` 至 `MS3`，DRV8825 使用 `MS0` 至 `MS2`。这两种驱动都需要用跳线帽短接 `RST` 和 `SLP`。

        <ImageView src={require('./img/m8p_v2_0_step-dir.png').default} width="100%"/>
    </TabItem>
</Tabs>

### 驱动电压选择

:::warning

使用 48 V 独立供电时，请先确认驱动模块支持该电压，按图设置跳线，并将电源接到驱动专用输入端。切勿将 48 V 接到主板或热床电源输入端。

:::

<Tabs groupId="m8p-v2-driver-power">
    <TabItem value="m8p-power-24" label="使用 24 V 电源" default>
        <ImageView src={require('./img/M8P_driver_24.png').default} width="100%"/>
    </TabItem>
    <TabItem value="m8p-power-48" label="使用 48 V 电源">
        <ImageView src={require('./img/M8P_driver_48.png').default} width="100%"/>
    </TabItem>
</Tabs>

### TMC 无感归零

使用无感归零时，按图短接对应轴的 DIAG 跳线。使用机械限位开关时，移除该轴的 DIAG 跳线。

<ImageView src={require('./img/m8p_v2_0_tmc_sensorless.png').default} width="100%"/>

## 核心板

### 核心板安装

断电后再插拔核心板。保持核心板周围通风，长时间高负载运行时可加装散热片或风扇。

<Tabs groupId="m8p-v2-cm">
    <TabItem value="m8p-cm-rpi" label="使用树莓派 CM4/CM5" default>
        <ImageView src={require('./img/M8P-v2_cm_rpi.png').default} width="100%"/>
    </TabItem>
    <TabItem value="m8p-cm-cb" label="使用 CB1/CB2">
        <ImageView src={require('./img/M8P-v2_cm_cb.png').default} width="100%"/>
    </TabItem>
</Tabs>

### SD 卡接口

M8P V2.0 主板设有两个用途不同的 microSD 卡槽。下图使用 V2.0 的商品背面图标注 SOC-Card 与 MCU-Card 的位置；勿将系统卡与 MCU 固件卡混用。

<ImageView
    src={require('./img/manta-m8p-v2-sd-cards.webp').default}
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

主板通电后，主板左下角的指示灯亮起。仅在通过 USB 给主板供电或向外供电时短接 VUSB。

<ImageView src={require('./img/m8p_v2_0_usb.png').default} width="50%"/>

### DSI / CSI 连接

使用 CM4 时，主板的 DSI 和 CSI 接口分别对应 DSI1 和 CSI1。接线后按 [CM4 外设配置](../manta-core-image-rpi.md#cm4-外设配置) 设置驱动。CB1 不支持这两个接口。

<ImageView src={require('./img/m8p_v2_0_dsi.png').default} width="100%"/>

## 风扇

### 风扇电压选择

根据风扇的额定电压设置跳线帽。

:::warning

`FAN6` 与接近开关共用供电电压。调整 `FAN6` 的电压前，请确认风扇和接近开关均支持所选电压。

:::

<ImageView src={require('./img/m8p_v2_0_cnc.png').default} width="100%"/>

### PWM 风扇接线（4 Pin）

<ImageView src={require('./img/m8p_v2_0_4pin_fan.png').default} width="60%"/>

## 传感器

### 温度传感器设置（$100\,\mathrm{k}\Omega$ NTC 或 PT1000）

TH0–TH3 接 $100\,\mathrm{k}\Omega$ NTC 热敏电阻时，移除对应的 PT 跳线帽。上拉电阻为 $4.7\,\mathrm{k}\Omega$（精度 0.1%），Klipper 中使用 `pullup_resistor: 4700`。

:::info

接 PT1000 时，插上对应的 PT 跳线帽，上拉电阻变为 $2.2\,\mathrm{k}\Omega$。在对应的 Klipper 配置段中设置 `sensor_type: PT1000` 和 `pullup_resistor: 2200`。

这种接法的测温精度低于使用 MAX31865 模块。

<ImageView src={require('./img/m8p_v2_0_100k.png').default} width="20%"/>

:::

### BLTouch

<ImageView src={require('./img/m8p_v2_0_bltouch.png').default} width="100%"/>

### 接近开关接线

接近开关的供电电压由 `FAN6` 的电压跳线决定。接线前，请确认所选电压符合接近开关的供电要求。

<Tabs groupId="m8p-v2-proximity">
    <TabItem value="m8p-v2-proximity-npn" label="NPN 接近开关" default>
        <ImageView src={require('./img/m8p_v2_0_proximity1.png').default} width="80%"/>
    </TabItem>
    <TabItem value="m8p-v2-proximity-pnp" label="PNP 接近开关">
        <ImageView src={require('./img/m8p_v2_0_proximity.png').default} width="80%"/>
    </TabItem>
</Tabs>

### I²C 接线（温湿度传感器）

<ImageView src={require('./img/m8p_v2_0_i2c.png').default} width="80%"/>

## 其他硬件

### MINI12864 V2.0 接线

断电后，用 FPC 排线连接主板的 `EXP` 接口和屏幕的 `Display` 接口，无需连接 `EXP1` 和 `EXP2`。按图对齐两端的 `5V` 和 `SD-MISO` 引脚，再锁紧排线。

<ImageView src={require('./img/manta-m8p-v2-mini12864.webp').default} width="100%"/>

### NeoPixel

<ImageView src={require('./img/m8p_v2_0_rgb.png').default} width="80%"/>

### 舵机接线

<ImageView src={require('./img/m8p_v2_0_servo.png').default} width="80%"/>

### Relay V1.2 继电器模块

断电后，按图连接主板与 Relay V1.2 的控制线。

<ImageView src={require('./img/manta-m8p-v2-relay.webp').default} width="80%"/>
