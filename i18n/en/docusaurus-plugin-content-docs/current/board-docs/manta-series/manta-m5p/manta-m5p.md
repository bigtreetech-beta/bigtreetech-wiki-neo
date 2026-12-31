---
sidebar_position: 1
description: Manta M5P integrated 3D printer controller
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

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m5p/img/M5P_Title.png').default} width="45%" class="right-image"/>

## Overview

The Manta M5P has 5 stepper driver sockets. A CB1 or Raspberry Pi CM4 mounts directly on the board as the Klipper host to simplify wiring.

The onboard CAN interface can connect to a CAN toolboard.

## Specifications

| Specification | Manta M5P |
| --- | --- |
| MCU | STM32G0B1RET6 (Arm Cortex-M0+, 64 MHz) |
| Board supply | 12 V / 24 V DC |
| Separate driver supply example | 48 V DC |
| Logic voltage | 3.3 V DC |
| Maximum hotend current | 5 A |
| Maximum bed output current | 10 A |
| Maximum current per fan port | 1 A |
| Total fan current | Less than 2.5 A |

</div>

<DocCardList />
