---
sidebar_position: 1
description: EZ5160 Pro 步进电机驱动模块的规格与安装
---

# EZ5160 Pro

<PurchaseCard
    product="EZ5160 Pro"
    store="biqu"
    href="https://biqu.equipment/products/ez-drive-easy-driver-ez2209-ez5160-pro-v1-0?variant=39787467178082"
/>

<div class="div-table">

<ImageView src={require('./img/ez-5160-title.webp').default} width="35%" class="right-image"/>

## 产品简介

EZ5160 Pro 是一款采用金手指接口的步进电机驱动模块，适用于配有 EZ 驱动插座的主板。通过 SPI 可以设置电流和细分，选择低噪声的 stealthChop 或适合高速运动的 spreadCycle。

</div>

## 产品规格 {/* #specification */}

| 参数 | EZ5160 Pro V1.0 |
| --- | --- |
| 驱动芯片 | TMC5160-TA |
| 电机供电电压 | VM 8–48 V DC |
| 电流有效值 | 2.5 A |
| 峰值电流 | 3 A |
| 采样电阻 | $0.075 \Omega$ |
| 最大细分 | 256 |
| 工作模式 | SPI |
| 尺寸 | $18.5 \times 20\,\mathrm{mm}$ |

:::warning

EZ 插座最大承受电流为 3 A。供电电压超过 36 V 或电流超过 1.5 A 时，必须使用风扇等主动散热装置。

:::

1. [硬件安装与接线](./ez-5160-hardware.md)
2. [Klipper 和 Marlin 配置](./ez-5160-firmware.md)
