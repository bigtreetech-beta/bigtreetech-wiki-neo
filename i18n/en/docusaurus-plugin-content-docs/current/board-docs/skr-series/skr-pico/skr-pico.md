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

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-title.webp').default} width="42%" class="right-image"/>

## Overview {/* #introduction */}

SKR Pico is designed for the Voron 0 series and can be stacked with a Raspberry Pi. Z1 and Z2 share one driver.

</div>

## Specifications

| Item | Specification |
| --- | --- |
| MCU | RP2040 (Arm Cortex-M0+) |
| Dimensions | 85 mm $\times$ 56 mm |
| PCB layers | 4 |
| Power input | DC 12 V / 24 V |
| Logic voltage | 3.3 V |
| Stepper drivers | 4 TMC2209 drivers |
| Motor ports | X / Y / Z1 / Z2 / E |
| Temperature sensor ports | TH0 / THB |
| Raspberry Pi communication | USB-C / UART |

<DocCardList />
