---
sidebar_position: 1
description: Manta M4P integrated 3D printer controller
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

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m4p/img/M4P_Title.webp').default} width="45%" class="right-image"/>

## Overview

The Manta M4P has 4 stepper driver sockets. A CB1 or Raspberry Pi CM4 mounts directly on the board as the Klipper host to simplify wiring.

Check the marking on the MCU before compiling firmware.

## Specifications

| Specification | Manta M4P |
| --- | --- |
| MCU | STM32G0B0 / STM32G0B1 (Arm Cortex-M0+, 64 MHz) |
| Board supply | 12 V / 24 V DC |
| Separate driver supply example | 48 V DC |
| Logic voltage | 3.3 V DC |
| Maximum hotend current | 5 A |
| Maximum bed output current | 10 A |
| Maximum current per fan port | 1 A |

</div>

<DocCardList />
