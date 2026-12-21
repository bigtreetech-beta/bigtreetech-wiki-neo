---
sidebar_position: 2
description: Octopus Max EZ 硬件功能
---

# Octopus Max EZ 硬件功能

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning[接线前断电]

断开所有电源和 USB，再插拔电机，驱动或跳线。上电前检查电源极性和各接口的电压。

:::

## 外观尺寸

<ImageView src={require('./img/max-ez-size-v1.png').default} width="80%"/>

## Pinout

<ImageView src={require('./img/max-ez-pinout-v1.png').default} width="100%"/>

## 硬件功能配置

### USB 接口供电

上电后，MCU 左侧的红色指示灯 D32 亮起。仅使用 USB 供电时接上 `VUSB` 跳线。

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware1.png').default} width="70%"/>

### EZ 驱动模式配置

通过固件设置驱动通信模式，无需设置通信模式跳线。

### TMC 驱动 DIAG PIN (Sensorless Homing)

使用无感归零时，接上对应轴的 DIAG 跳线。使用机械限位开关时移除该跳线。

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware2.png').default} width="70%"/>

### 驱动供电

按驱动额定电压分别设置各插槽跳线。高压输入仅适用于支持该电压的驱动。

<Tabs groupId="max-ez-power">
    <TabItem value="vbb" label="VBB" default>

        由主板电源输入供电，最高 24 V。

        <ImageView src={require('./img/max-ez-driver-vbb.png').default} width="65%"/>

    </TabItem>
    <TabItem value="high-voltage" label="Motor Power">

        由电机电源输入供电，最高 56 V。

        <ImageView src={require('./img/max-ez-driver-hv.png').default} width="65%"/>

    </TabItem>
</Tabs>

### 风扇电压选择

根据风扇额定电压选择 5 V，12 V 或 24 V。`MFAN` 与 `FAN6` 共用 `VFAN6`，请使用额定电压相同的风扇。

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware5.png').default} width="70%"/>

### 热敏电阻跳线 {/* #100k-ntc-或-pt1000-跳线配置 */}

- 100K NTC：保持对应跳线断开，TH0 至 TH3 默认使用 $4.7\,\mathrm{k\Omega}$ (0.1%) 上拉电阻。
- PT1000：接上对应跳线，并联 $4.12\,\mathrm{k\Omega}$ (0.1%) 电阻后，上拉电阻约为 $2.2\,\mathrm{k\Omega}$。此接法的测温精度低于 MAX31865。

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware6.png').default} width="70%"/>

### BLTouch {/* #bltouch-接线 */}

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware7.png').default} width="70%"/>

### 自动断电模块 (Relay V1.2) {/* #自动断电模块-v12-接线 */}

接线前先断开市电。

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware8.png').default} width="70%"/>

### MINI12864 / TFT {/* #mini12864--tft-屏幕 */}

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware9.png').default} width="70%"/>

### NeoPixel

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware10.png').default} width="70%"/>

### 耗材传感器

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware11.png').default} width="70%"/>

### 接近开关

按传感器输出类型设置跳线。下图以 24 V 供电为例。

<Tabs groupId="maxez-pro-switch">
    <TabItem value="npn" label="NPN" default>

        常开 NPN 接线示例，不接跳线。

        <ImageView src={require('./img/Octopus_MAX_EZ_Hardware12.png').default} width="70%"/>

    </TabItem>
    <TabItem value="pnp" label="PNP">

        常闭 PNP 接线示例，接上跳线。

        <ImageView src={require('./img/Octopus_MAX_EZ_Hardware13.png').default} width="70%"/>

    </TabItem>
</Tabs>

### 四线 PWM 风扇与水冷 {/* #4-pin-pwm-风扇-或者水冷 */}

下图以 12 V 供电为例。

<ImageView src={require('./img/Octopus_MAX_EZ_Hardware14.png').default} width="70%"/>
