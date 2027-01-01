---
sidebar_position: 1
description: Manta M4P 一体式打印机主板
---

# Manta M4P

{/* import lib start */}

import DocCardList from '@theme/DocCardList';

{/* import lib end */}

<PurchaseCard
    product="Manta M4P"
    store="biqu"
    href="https://biqu.equipment/products/manta-m4p-m8p?variant=39847241056354"
/>

<div class="div-table">

<ImageView src={require('./img/M4P_Title.webp').default} width="45%" class="right-image"/>

## 简介

Manta M4P 集成了 4 个步进电机驱动插槽，可直接安装 CB1 或 Raspberry Pi CM4 作为 Klipper 上位机，简化接线。

编译固件前，请核对主控芯片上的型号。

## 硬件规格

| 项目 | Manta M4P |
| --- | --- |
| MCU | STM32G0B0 / STM32G0B1 (Arm Cortex-M0+, 64 MHz) |
| 主板供电 | 12 V / 24 V DC |
| 驱动独立供电示例 | 48 V DC |
| 逻辑电压 | 3.3 V DC |
| 热端最大电流 | 5 A |
| 热床端口最大电流 | 10 A |
| 单个风扇端口最大电流 | 1 A |

</div>

<DocCardList />
