---
sidebar_position: 1
description: Manta M8P V1 一体式打印机主板
---

# Manta M8P V1

{/* import lib start */}

import DocCardList from '@theme/DocCardList';

{/* import lib end */}

<div class="div-table">

<ImageView src={require('./img/m8p-v1-main.png').default} width="45%" class="right-image"/>

## 简介

Manta M8P V1 集成了 8 个步进电机驱动插槽，可直接安装 CB1 或 Raspberry Pi CM4 作为 Klipper 上位机，简化接线。

V1.1 增加了板载 CAN 接口。V1.0 没有此接口。

## 硬件规格

| 项目 | Manta M8P V1 |
| --- | --- |
| MCU | STM32G0B1VET6 (Arm Cortex-M0+, 64 MHz) |
| 主板供电 | 12 V / 24 V DC |
| 热床供电 | 12 V / 24 V DC |
| 热床最大电流 | 10 A (峰值 12 A) |
| 热端加热最大电流 | 5.5 A (峰值 6 A) |
| 单个风扇端口最大电流 | 1 A (峰值 1.5 A) |
| 加热棒 + 驱动 + 风扇 | 总电流小于 12 A |
| 尺寸 | $170\,\mathrm{mm} \times 102.7\,\mathrm{mm}$ |

</div>

<DocCardList />
