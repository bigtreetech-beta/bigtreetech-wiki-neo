---
sidebar_position: 2
description: SKR Pico 硬件功能
---

# SKR Pico 硬件功能

:::warning[接线前断电]

断开所有电源和 USB，再插拔电机，驱动或跳线。上电前检查电源极性和各接口的电压。

:::

## 外观尺寸

<ImageView src={require('./img/skr-pico-size.webp').default} width="80%"/>

## Pinout

<ImageView src={require('./img/skr-pico-pinout.webp').default} width="100%"/>

## 主板指示灯

| 指示灯 | 功能 |
| --- | --- |
| LED6 | 电源指示 |
| LED4 / LED5 | 热床 / 热端加热输出 |
| LED1 - LED3 | 风扇输出 |
| LED7 | 可编程 RGB 灯 |

## 硬件功能配置

### TMC2209 无感归零 {/* #tmc-2209-sensorless */}

使用无感归零时接上对应轴的跳线，并断开该轴的机械限位开关。恢复机械限位时，移除跳线并同步修改固件配置。

驱动电流达到 0.8 A 或更高时，建议用风扇主动散热。重新安装散热片时，确保导热垫贴合且不会引起短路。

<ImageView src={require('./img/skr-pico-sensorless-homing.webp').default} width="65%"/>

### NeoPixel

<ImageView src={require('./img/skr-pico-neopixel.webp').default} width="65%"/>

### BLTouch

<ImageView src={require('./img/skr-pico-bltouch.webp').default} width="65%"/>

### 接近开关

根据接近开关的输出类型设置 NPN 或 PNP 跳线。

<ImageView src={require('./img/skr-pico-proximity-sensor.webp').default} width="65%"/>

### USB 连接

<ImageView src={require('./img/skr-pico-raspberry-pi-usb.webp').default} width="65%"/>

### UART 连接

确认 TX 与对端 RX 交叉连接并共地。

<ImageView src={require('./img/skr-pico-raspberry-pi-uart.webp').default} width="65%"/>
