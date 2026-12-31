---
sidebar_position: 1
description: EZ5160 Pro stepper motor driver specifications and installation
---

# EZ5160 Pro

<PurchaseCard
    product="EZ5160 Pro"
    store="biqu"
    href="https://biqu.equipment/products/ez-drive-easy-driver-ez2209-ez5160-pro-v1-0?variant=39787467178082"
/>

<div class="div-table">

<ImageView src={require('@site/docs/accessories-docs/ez-series/ez-5160/img/ez-5160-title.webp').default} width="35%" class="right-image"/>

## <span id="产品简介" style={{scrollMarginTop: "inherit"}} />Product Overview

The EZ5160 Pro is a stepper motor driver with an edge connector for EZ driver sockets. Use SPI to set motor current and microstep resolution and to select stealthChop for quiet operation or spreadCycle for high speeds.

</div>

## Specifications {/* #specification */}

| Parameter | EZ5160 Pro V1.0 |
| --- | --- |
| Driver IC | TMC5160-TA |
| Motor supply voltage | VM 8–48 V DC |
| RMS current | 2.5 A |
| Peak current | 3 A |
| Sense resistance | $0.075 \Omega$ |
| Maximum microsteps per full step | 256 |
| Operating mode | SPI |
| Dimensions | $18.5 \times 20\,\mathrm{mm}$ |

:::warning

The EZ socket is rated for a maximum of 3 A. Use active cooling, such as a fan, when the supply voltage exceeds 36 V or the current exceeds 1.5 A.

:::

1. [Installation and wiring](./ez-5160-hardware.md)
2. [Klipper and Marlin configuration](./ez-5160-firmware.md)
