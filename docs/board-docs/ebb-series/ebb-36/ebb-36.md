---
sidebar_position: 1
description: EBB36 CAN 第一代工具板的版本与规格
---

# EBB36 CAN (Gen 1)

{/* import lib start */}

import DocCardList from '@theme/DocCardList';

{/* import lib end */}

[购买 EBB36 CAN V1.2（不带 MAX31865）](https://biqu.equipment/products/bigtreetech-ebb36-42-can-bus-u2c-v2-1-klipper-board?variant=39760665215074)

<div class="div-table">

<ImageView src={require('./img/ebb_36_title.png').default} width="40%" class="right-image"/>

## 产品简介

BIGTREETECH EBB36 CAN 适配 36 系列挤出机步进电机。将工具头上的电机，加热棒，温度传感器和风扇接到工具板，再通过 USB 或 CAN 与 Klipper 上位机通信。

本页适用于第一代 V1.0，V1.1 和 V1.2。三种版本的加热引脚不同。请先核对 PCB 版本，GEN2 请勿使用本页配置。

</div>

## 硬件规格

| 参数 | 规格 |
| --- | --- |
| 外形尺寸 | $51.5 \times 37\,\mathrm{mm}$ |
| V1.0 | STM32F072C8T6, 48 MHz |
| V1.1 / V1.2 | STM32G0B1CBT6, 64 MHz |
| 输入电压 | DC 12–24 V |
| 电源输入电流 | 6 A |
| 逻辑电压 | 3.3 V |
| 加热棒输出 | 最大 5 A |
| 风扇 | 两路可控风扇，1 A，峰值 1.5 A |
| 挤出机驱动 | TMC2209 (UART) |
| 加速度计 | ADXL345 |
| 温度检测 | TH0，部分版本带 MAX31865 |
| 扩展接口 | 限位开关，调平探针，耗材检测，RGB，I2C |

<DocCardList />
