---
sidebar_position: 1
description: EBB36 CAN first-generation revisions and specifications
---

# EBB36 CAN (Gen 1)

{/* import lib start */}

import DocCardList from '@theme/DocCardList';

{/* import lib end */}

[Buy EBB36 CAN V1.2 (without MAX31865)](https://biqu.equipment/products/bigtreetech-ebb36-42-can-bus-u2c-v2-1-klipper-board?variant=39760665215074)

<div class="div-table">

<ImageView src={require('@site/docs/board-docs/ebb-series/ebb-36/img/ebb_36_title.png').default} width="40%" class="right-image"/>

## Overview

BIGTREETECH EBB36 CAN fits size 36 extruder stepper motors. Connect the motor, heater, temperature sensor and fans to the toolboard, then connect it to the Klipper host over USB or CAN.

This guide covers the first generation, V1.0, V1.1 and V1.2. Each version has a different heater pin. Check the PCB revision first. Do not use these settings on GEN2.

</div>

## Specifications

| Parameter | Specification |
| --- | --- |
| Dimensions | $51.5 \times 37\,\mathrm{mm}$ |
| V1.0 | STM32F072C8T6, 48 MHz |
| V1.1 / V1.2 | STM32G0B1CBT6, 64 MHz |
| Input voltage | DC 12–24 V |
| Input current | 6 A |
| Logic voltage | 3.3 V |
| Heater output | 5 A maximum |
| Fans | Two controlled outputs, 1 A, 1.5 A peak |
| Extruder driver | TMC2209 (UART) |
| Accelerometer | ADXL345 |
| Temperature sensing | TH0, optional onboard MAX31865 |
| Expansion | Endstop, leveling probe, filament sensor, RGB, I2C |

<DocCardList />
