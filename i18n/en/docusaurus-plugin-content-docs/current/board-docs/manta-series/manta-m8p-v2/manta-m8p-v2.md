---
sidebar_position: 1
description: Manta M8P V2 integrated 3D printer controller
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

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v2/img/m8p-v2-main.png').default} width="45%" class="right-image"/>

## Overview

The Manta M8P V2 has 8 stepper driver sockets. A CB1 or Raspberry Pi CM4 mounts directly on the board as the Klipper host to simplify wiring.

V2.0 uses an STM32H723 and requires different firmware and pin assignments from V1.

## Specifications

| Specification | Manta M8P V2 |
| --- | --- |
| MCU | STM32H723ZET6 (Arm Cortex-M7, 550 MHz) |
| Board supply | 12 V / 24 V DC |
| Separate driver supply example | 48 V DC |
| Bed supply | 12 V / 24 V DC |
| Maximum bed current | 10 A (10.5 A peak) |
| Maximum hotend heater current | 5.5 A (6 A peak) |
| Maximum current per fan port | 1 A (1.1 A peak) |
| Combined current for heater cartridges, motor drivers, and fans | Less than 12 A |

</div>

<DocCardList />
