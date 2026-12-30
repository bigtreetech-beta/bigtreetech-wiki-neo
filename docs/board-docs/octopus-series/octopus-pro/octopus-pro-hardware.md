---
sidebar_position: 2
description: Octopus Pro 硬件功能
---

# Octopus Pro 硬件功能

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::warning[接线前断电]

断开所有电源和 USB，再插拔电机，驱动或跳线。上电前检查电源极性和各接口的电压。

:::

## 外观尺寸 {/* #尺寸 */}

<ImageView src={require('./img/octopus-pro-dimensions.webp').default} width="80%"/>

## Pinout

对照 PCB 版本选择引脚图。V1.0 / V1.0.1 的 CAN 接口为 RJ11，V1.1 为 2 针 XH2.54。

<Tabs groupId="octopus-pro-board" queryString="board">
    <TabItem value="v1-0" label="V1.0 / V1.0.1" default>

        <ImageView src={require('./img/octopus-pro-v1-0-pinout.webp').default} width="100%"/>

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        <ImageView src={require('./img/octopus-pro-v1-1-pinout.webp').default} width="100%"/>

    </TabItem>
</Tabs>

| 信号 | V1.0 / V1.0.1 | V1.1 |
| --- | --- | --- |
| HE0 | PA2 | PA0 |
| HE2 | PB10 | PB0 |
| MOTOR3 EN | PA0 | PA2 |
| RGB | PB0 | PB10 |

## 硬件功能配置

### 电源接线

| 输入端子 | 用途 | 输入电压 |
| --- | --- | --- |
| `POWER` | 主板 | DC 15–24 V |
| `MOTOR_POWER` | 电机 | DC 12–56 V |
| `BED_POWER` | 热床 | DC 12–24 V |

请勿将 12 V 接入 `POWER`。使用多个电源时须共地。将热床接到 `BED_OUT`，按主板背面丝印核对正负极。

<ImageView src={require('./img/octopus-pro-power.webp').default} width="80%"/>

### USB 接口供电

仅通过 USB-C 给 MCU 供电时接上 USB 供电跳线。移除跳线后，使用 USB 通信时也需要主板电源。

<ImageView src={require('./img/octopus-pro-usb-power.webp').default} width="80%"/>

### 自动断电接线

:::danger[Relay V1.2]

继电器切断主板供电后，模块输入端仍可能带电。接线前必须断开市电。

:::

<ImageView src={require('./img/octopus-pro-relay.webp').default} width="80%"/>

### 断电检测

将断电检测模块的信号线接到 `POWER_DET`，按图核对供电和地线。

<ImageView src={require('./img/octopus-pro-power-loss.webp').default} width="80%"/>

### BLTouch {/* #bl-touch */}

<ImageView src={require('./img/octopus-pro-bltouch.webp').default} width="80%"/>

### 接近开关

将传感器接到 `PROBE`，信号引脚为 `PC5`。先选择与传感器匹配的供电电压，再按输出类型设置上拉跳线。需要上拉的 NPN 开集电极输出可通过下图跳线启用板载 $12\,\mathrm{k\Omega}$ 上拉电阻。

<ImageView src={require('./img/octopus-pro-probe.webp').default} width="80%"/>

### NeoPixel

<ImageView src={require('./img/octopus-pro-neopixel.webp').default} width="80%"/>

### Raspberry Pi

使用 USB-C 数据线，或按下图连接 UART2。串口连接时 TX 接对端 RX，RX 接对端 TX，并共地。

<ImageView src={require('./img/octopus-pro-uart.webp').default} width="80%"/>

### 电机驱动配置

<Tabs groupId="octopus-stepper-driver">
    <TabItem value="tmc-uart" label="UART" default>

        <ImageView src={require('./img/octopus-pro-driver-uart.webp').default} width="80%"/>

    </TabItem>
    <TabItem value="tmc-spi" label="SPI">

        <ImageView src={require('./img/octopus-pro-driver-spi.webp').default} width="80%"/>

    </TabItem>
    <TabItem value="step-dir" label="STEP/DIR">

        <ImageView src={require('./img/octopus-pro-driver-step-dir.webp').default} width="80%"/>

        按驱动型号设置细分跳线。使用 A4988 或 DRV8825 时，还需用跳线帽短接 `RST` 和 `SLP`。

        <ImageView src={require('./img/octopus-pro-driver-step-dir-config.webp').default} width="80%"/>

    </TabItem>
</Tabs>

### 驱动供电 {/* #电机驱动电压选择 */}

按驱动额定电压分别设置各插槽跳线。高压输入仅适用于支持该电压的驱动。

<Tabs groupId="octopus-pro-power">
    <TabItem value="vbb" label="VBB" default>

        由 `POWER` 供电，输入电压为 DC 15–24 V。

        <ImageView src={require('./img/octopus-pro-driver-vbb.webp').default} width="65%"/>

    </TabItem>
    <TabItem value="high-voltage" label="Motor Power">

        由 `MOTOR_POWER` 供电，输入电压为 DC 12–56 V。

        <ImageView src={require('./img/octopus-pro-driver-hv.webp').default} width="65%"/>

    </TabItem>
</Tabs>

### 风扇和接近开关电压 {/* #风扇电压选择 */}

6 路 PWM 风扇，2 路常开风扇和接近开关分别设置供电电压。每个接口只接一组电压选择跳线。

<Tabs groupId="octopus-fan-v">
    <TabItem value="24v-fan" label="24 V" default>

        <ImageView src={require('./img/octopus-pro-fan-24.webp').default} width="80%"/>

    </TabItem>
    <TabItem value="12v-fan" label="12 V">

        <ImageView src={require('./img/octopus-pro-fan-12.webp').default} width="80%"/>

    </TabItem>
    <TabItem value="5v-fan" label="5 V">

        <ImageView src={require('./img/octopus-pro-fan-5.webp').default} width="80%"/>

    </TabItem>
</Tabs>

### TMC StallGuard {/* #tmc-stallguard-跳线设置 */}

无感归零时，接上对应驱动的 DIAG 跳线，将诊断信号接到限位输入。使用机械限位开关时移除该跳线。

<ImageView src={require('./img/octopus-pro-tmc-diag.webp').default} width="80%"/>

### MAX31865 {/* #max-31865 */}

按传感器类型和线数设置拨码开关。

<ImageView src={require('./img/octopus-pro-max31865.webp').default} width="55%"/>

| 传感器 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| PT100 (两线) | ON | ON | ON | OFF |
| PT1000 (两线) | ON | ON | OFF | ON |
| PT100 (四线) | OFF | OFF | ON | OFF |
| PT1000 (四线) | OFF | OFF | OFF | ON |
