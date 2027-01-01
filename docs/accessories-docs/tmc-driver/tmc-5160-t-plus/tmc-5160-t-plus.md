---
sidebar_position: 1
description: TMC5160T Plus 步进电机驱动模块的规格与安装
---

# TMC5160T Plus

<PurchaseCard
    product="TMC5160T Plus"
    store="biqu"
    href="https://biqu.equipment/products/bigtreetech-tmc5160-v1-0-driver-spi-mode-silent-high-precision-stepstick-stepper-motor-driver-with-heatsink-for-skr-v1-3-gen-v1-4-reprap?variant=40447047991394"
/>

<div class="div-table">

<ImageView src={require('./img/tmc-5160-t-plus-title.webp').default} width="35%" class="right-image"/>

## 产品简介

TMC5160T Plus 是一款外置步进电机驱动模块，采用 8 个功率 MOSFET。电机由独立的 HVIN 端子供电。通过随附的转接板，可连接标准驱动插座或 EZ 驱动插座。

</div>

## 产品规格 {/* #specifications */}

| 参数 | TMC5160T Plus V1.0 |
| --- | --- |
| 驱动芯片 | TMC5160-TA |
| 电机供电电压 | HVIN 8–60 V DC |
| 电流有效值 | 10.6 A |
| 峰值电流 | 15 A |
| 采样电阻 | $0.022 \Omega$ |
| 最大细分 | 256 |
| 工作模式 | SPI 或 STEP/DIR 独立模式 |
| 带外壳尺寸 | $64 \times 56 \times 32.55\,\mathrm{mm}$ |
| 不带外壳尺寸 | $58 \times 50 \times 28\,\mathrm{mm}$ |
| 板载电容 | $2 \times 560\,\mu\mathrm{F}$ |

:::warning

8–60 V DC 仅适用于 HVIN。主板经转接板输出到驱动的电压不得超过 24 V。上电时，先接通驱动电源，再接通主板电源。电流超过 3 A 时必须主动散热。

:::

1. [硬件安装与接线](./tmc-5160-t-plus-hardware.md)
2. [Klipper 和 Marlin 配置](./tmc-5160-t-plus-firmware.md)
