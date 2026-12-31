---
sidebar_position: 1
description: SKR Pico
---

# SKR Pico

{/* import lib start */}

import DocCardList from '@theme/DocCardList';

{/* import lib end */}

<PurchaseCard
    product="SKR Pico"
    store="biqu"
    href="https://biqu.equipment/products/btt-skr-pico-v1-0"
/>

<div class="div-table">

<ImageView src={require('./img/skr-pico-title.webp').default} width="42%" class="right-image"/>

## 产品简介 {/* #简介 */}

SKR Pico 专为 Voron 0 系列设计，可与 Raspberry Pi 堆叠安装。Z1 和 Z2 接口共用一个驱动。

</div>

## 硬件规格 {/* #specification */}

| 项目 | 规格 |
| --- | --- |
| MCU | RP2040 (Arm Cortex-M0+) |
| 外观尺寸 | 85 mm $\times$ 56 mm |
| PCB 层数 | 4 层 |
| 电源输入 | DC 12 V / 24 V |
| 逻辑电压 | 3.3 V |
| 电机驱动器 | 4 路 TMC2209 |
| 电机接口 | X / Y / Z1 / Z2 / E |
| 温度传感器接口 | TH0 / THB |
| Raspberry Pi 通信 | USB-C / UART |

<DocCardList />
