---
sidebar_position: 1
description: TMC5160T Plus stepper motor driver specifications and installation
---

# TMC5160T Plus

<PurchaseCard
    product="TMC5160T Plus"
    store="biqu"
    href="https://biqu.equipment/products/bigtreetech-tmc5160-v1-0-driver-spi-mode-silent-high-precision-stepstick-stepper-motor-driver-with-heatsink-for-skr-v1-3-gen-v1-4-reprap?variant=40447047991394"
/>

<div class="div-table">

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-plus/img/tmc-5160-t-plus-title.webp').default} width="35%" class="right-image"/>

## <span id="产品简介" style={{scrollMarginTop: "inherit"}} />Product Overview

The TMC5160T Plus is an external stepper motor driver with eight power MOSFETs. A separate HVIN input supplies motor power. The included adapters connect the driver to a standard or EZ driver socket.

</div>

## Specifications

| Parameter | TMC5160T Plus V1.0 |
| --- | --- |
| Driver IC | TMC5160-TA |
| Motor supply voltage | HVIN 8–60 V DC |
| RMS current | 10.6 A |
| Peak current | 15 A |
| Sense resistance | $0.022 \Omega$ |
| Maximum microsteps per full step | 256 |
| Operating modes | SPI or standalone STEP/DIR |
| Dimensions with case | $64 \times 56 \times 32.55\,\mathrm{mm}$ |
| Dimensions without case | $58 \times 50 \times 28\,\mathrm{mm}$ |
| Onboard capacitors | $2 \times 560\,\mu\mathrm{F}$ |

:::warning

The 8–60 V DC range applies only to HVIN. The mainboard must supply no more than 24 V through the adapter. Power on the driver before the mainboard. Use active cooling above 3 A.

:::

1. [Installation and wiring](./tmc-5160-t-plus-hardware.md)
2. [Klipper and Marlin configuration](./tmc-5160-t-plus-firmware.md)
