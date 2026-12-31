---
sidebar_position: 2
description: Manta M4P 硬件功能配置
---

# Manta M4P 硬件功能

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning

请先断开主板电源和 USB 连接，再接线或调整硬件。切勿带电插拔驱动模块或更改跳线。

:::

## 外观尺寸

<ResourceCard
    title="Manta M4P V2.1 三维模型"
    fileUrl="https://github.com/bigtreetech/Manta-M4P/blob/master/3D/BIGTREETECH_Manta_M4P_V2.1_220608_3D.step"
    fileName="BIGTREETECH_Manta_M4P_V2.1_220608_3D.step"
/>

<ImageView src={require('./img/M4P_Size.webp').default} width="100%"/>

## Pinout

<ResourceCard
    title="Manta M4P V2.1 原理图"
    fileUrl="https://github.com/bigtreetech/Manta-M4P/blob/master/Hardware/bigtreetech_manta_m4p_v2.1_220608_SCH.pdf"
    fileName="bigtreetech_manta_m4p_v2.1_220608_SCH.pdf"
/>

<ImageView src={require('./img/M4P_Pinout.webp').default} width="100%"/>

## 步进电机驱动

### 驱动模式

<Tabs groupId="m4p-stepper-driver">
    <TabItem value="tmc-uart" label="UART 模式" default>
        <ImageView
            src={require('./img/M4P_TMC_UART_Mode.webp').default}
            alt="" width="100%"
        />
    </TabItem>
    <TabItem value="tmc-spi" label="SPI 模式">
        <ImageView
            src={require('./img/M4P_TMC_SPI_Mode.webp').default}
            alt="" width="100%"
        />
    </TabItem>
    <TabItem value="step-dir" label="STEP/DIR 模式">
        按所需细分设置跳线。A4988 使用 `MS1` 至 `MS3`，DRV8825 使用 `MS0` 至 `MS2`。这两种驱动都需要用跳线帽短接 `RST` 和 `SLP`。
        <ImageView src={require('./img/M4P_Stepper_Driver.webp').default} width="100%"/>
    </TabItem>
</Tabs>

### TMC 无感归零

使用无感归零时，按图短接对应轴的 DIAG 跳线。使用机械限位开关时，移除该轴的 DIAG 跳线。

<ImageView src={require('./img/M4P_TMC_DIAG_Mode.webp').default} width="100%"/>

### 驱动电压选择

:::warning

使用 48 V 独立供电时，请先确认驱动模块支持该电压，再按图设置跳线。48 V 电源只能接到驱动专用电源输入端，切勿接到主板电源输入端或热床输出端。

:::

<Tabs groupId="m4p-driver-power">
    <TabItem value="m4p-power-24" label="使用 24 V 电源" default>
        <ImageView src={require('./img/M4P_driver_24.webp').default} width="100%"/>
    </TabItem>
    <TabItem value="m4p-power-48" label="使用 48 V 电源">
        <ImageView src={require('./img/M4P_driver_48.webp').default} width="100%"/>
    </TabItem>
</Tabs>

## 核心板

### 核心板安装

断电后再插拔核心板。保持核心板周围通风，长时间高负载运行时可加装散热片或风扇。

<Tabs groupId="m4p-cm">
    <TabItem value="m4p-cm-rpi" label="使用树莓派 CM4/CM5" default>
        <ImageView src={require('./img/m4p_cm_rpi.webp').default} width="100%"/>
    </TabItem>
    <TabItem value="m4p-cm-cb" label="使用 CB1/CB2">
        <ImageView src={require('./img/m4p_cm_cb.webp').default} width="100%"/>
    </TabItem>
</Tabs>

### SD 卡接口

M4P 主板设有两个用途不同的 SD 卡槽。下图标注主板背面的卡槽位置，SOC-Card 与 MCU-Card 相邻；不同硬件版本请以实物丝印为准。

<ImageView
    src={require('./img/manta-m4p-sd-cards.webp').default}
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

主板通电后，右下方的红色 LED1 亮起。仅在通过 USB 给主板供电或向外供电时短接 J8。USB Type-C 的数据线连接核心板，可用于写入 CM4 的 eMMC。

<ImageView src={require('./img/M4P_TYPE_C.webp').default} width="45%"/>

### GPIO（40 Pin）

<ImageView src={require('./img/m4p-40pin-gpio.webp').default} width="50%"/>

### DSI / CSI 连接

使用 CM4 时，主板的 DSI 和 CSI 接口分别对应 DSI1 和 CSI1。接线后按 [CM4 外设配置](../manta-core-image-rpi.md#cm4-外设配置) 设置驱动。CB1 不支持这两个接口。

<ImageView src={require('./img/M4P_DSI_CSI_Wiring.webp').default} width="100%"/>

### SPI 显示器

<ImageView src={require('./img/M4P_SPI_Display_Wiring.webp').default} width="100%"/>

## 风扇电压选择

`FAN0` 至 `FAN2` 共用一个电压选择跳线，不能单独设置电压。断电后，选择 5 V 或主板输入电压（DCIN）。请确认这三个端口上连接的风扇均支持所选电压。

## 传感器

### BLTouch

<ImageView src={require('./img/M4P_BLTouch_Wiring.webp').default} width="60%"/>

### ADXL345

接线后，按 [ADXL345 配置示例](./manta-m4p-firmware.md#adxl345) 设置 Klipper 并测试传感器。

<ImageView src={require('./img/M4P_ADXL345.webp').default} width="60%"/>

## 其他硬件

### NeoPixel

<ImageView src={require('./img/M4P_RGB_Wiring.webp').default} width="80%"/>

### LCD 接线（EXP1 / EXP2）

将屏幕的 EXP1 和 EXP2 分别接到主板的同名接口。

<ImageView src={require('./img/manta-m4p-lcd.webp').default} width="80%"/>
