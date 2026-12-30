---
sidebar_position: 1
description: Manta M8P V1 integrated 3D printer controller
---

# Manta M8P V1

{/* import lib start */}

import DocCardList from '@theme/DocCardList';

{/* import lib end */}

<div class="div-table">

<ImageView src={require('@site/docs/board-docs/manta-series/manta-m8p-v1/img/m8p-v1-main.png').default} width="45%" class="right-image"/>

## Overview

The Manta M8P V1 has 8 stepper driver sockets. A CB1 or Raspberry Pi CM4 mounts directly on the board as the Klipper host to simplify wiring.

V1.1 adds an onboard CAN interface, which is unavailable on V1.0.

## Specifications

| Specification | Manta M8P V1 |
| --- | --- |
| MCU | STM32G0B1VET6 (Arm Cortex-M0+, 64 MHz) |
| Board supply | 12 V / 24 V DC |
| Bed supply | 12 V / 24 V DC |
| Maximum bed current | 10 A (12 A peak) |
| Maximum hotend heater current | 5.5 A (6 A peak) |
| Maximum current per fan port | 1 A (1.5 A peak) |
| Combined current for heater cartridges, motor drivers, and fans | Less than 12 A |
| Dimensions | $170\,\mathrm{mm} \times 102.7\,\mathrm{mm}$ |

</div>

<DocCardList />
