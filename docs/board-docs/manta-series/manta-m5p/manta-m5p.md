---
sidebar_position: 1
description: Manta M5P 一体式打印机主板
---

# Manta M5P

{/* import lib start */}

import DocCardList from '@theme/DocCardList';

{/* import lib end */}

<PurchaseCard
    product="Manta M5P"
    store="biqu"
    href="https://biqu.equipment/products/manta-m4p-m8p?variant=40215552852066"
/>

<div class="div-table">

<ImageView src={require('./img/M5P_Title.png').default} width="45%" class="right-image"/>

## 简介

Manta M5P 集成了 5 个步进电机驱动插槽，可直接安装 CB1 或 Raspberry Pi CM4 作为 Klipper 上位机，简化接线。

板载 CAN 接口可用于连接 CAN 工具板。

## 硬件规格

| 项目 | Manta M5P |
| --- | --- |
| MCU | STM32G0B1RET6 (Arm Cortex-M0+, 64 MHz) |
| 主板供电 | 12 V / 24 V DC |
| 驱动独立供电示例 | 48 V DC |
| 逻辑电压 | 3.3 V DC |
| 热端最大电流 | 5 A |
| 热床端口最大电流 | 10 A |
| 单个风扇端口最大电流 | 1 A |
| 风扇接口总电流 | 小于 2.5 A |

</div>

<DocCardList />
