---
sidebar_position: 1
description: Manta M8P V2 一体式打印机主板
---

# Manta M8P V2

{/* import lib start */}

import DocCardList from '@theme/DocCardList';

{/* import lib end */}

<PurchaseCard
    product="Manta M8P V2"
    store="biqu"
    href="https://biqu.equipment/products/manta-m4p-m8p?variant=40447029379170"
/>

<div class="div-table">

<ImageView src={require('./img/m8p-v2-main.png').default} width="45%" class="right-image"/>

## 简介

Manta M8P V2 集成了 8 个步进电机驱动插槽，可直接安装 CB1 或 Raspberry Pi CM4 作为 Klipper 上位机，简化接线。

V2.0 使用 STM32H723，固件和引脚配置与 V1 不同。

## 硬件规格

| 项目 | Manta M8P V2 |
| --- | --- |
| MCU | STM32H723ZET6 (Arm Cortex-M7, 550 MHz) |
| 主板供电 | 12 V / 24 V DC |
| 驱动独立供电示例 | 48 V DC |
| 热床供电 | 12 V / 24 V DC |
| 热床最大电流 | 10 A (峰值 10.5 A) |
| 热端加热最大电流 | 5.5 A (峰值 6 A) |
| 单个风扇端口最大电流 | 1 A (峰值 1.1 A) |
| 加热棒 + 驱动 + 风扇 | 总电流小于 12 A |

</div>

<DocCardList />
