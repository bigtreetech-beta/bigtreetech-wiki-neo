---
sidebar_position: 1
description: CB2 and CB2 Lite compute modules
---

# CB2

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import DocCardList from '@theme/DocCardList';

{/* import lib end */}

<div class="div-table">

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-title.webp').default} width="40%" class="right-image"/>

## Overview {/* #product-overview */}

BIGTREETECH CB2 uses a Rockchip RK3566 and connects to a carrier board through two 100-pin BTB connectors. It supports Gigabit Ethernet, dual-band Wi-Fi and Bluetooth.

## Features {/* #product-features */}

- CPU: Rockchip RK3566, 4-core Cortex-A55, 1.8 GHz
- GPU: Mali-G52 1-Core-2EE
- NPU: 0.8 TOPS
- MIPI DSI display interface and a two-lane MIPI CSI-2 camera interface
- Three USB 2.0 ports and one USB 3.0 port
- PCIe 2.1 x1
- Gigabit Ethernet and 433 Mbps Wi-Fi
- 40-pin GPIO
- Same BTB connector type as Raspberry Pi CM4

</div>

## Select your model

Select the model shown on the packaging or in your order.

<Tabs groupId="cb2-board" queryString="board">

    <TabItem value="standard" label="CB2" default>

        CB2 has 2 GB or 4 GB of LPDDR4 memory and onboard eMMC. It can boot from eMMC or a microSD card on the carrier board.

        [Buy CB2 (standard version)](https://biqu.equipment/products/bigtreetech-pi-2-cb2?variant=41018191839330)

    </TabItem>

    <TabItem value="lite" label="CB2 Lite">

        CB2 Lite has no onboard eMMC. Write the OS image to a microSD card and insert it into the slot for the compute module on the carrier board. Keep the card inserted while the system is running.

    </TabItem>

</Tabs>

## Specifications {/* #product-specifications */}

| Item | Specification |
| --- | --- |
| Dimensions | 40 mm $\times$ 55 mm |
| Mounting dimensions | 33 mm $\times$ 48 mm |
| Input | 5 V $\pm$ 5% / 2 A |
| Output | 3.3 V $\pm$ 2% / 100 mA |
| Output | 1.8 V $\pm$ 2% / 100 mA |
| Wi-Fi | 2.4 GHz / 5 GHz, 802.11 ac/a/b/g/n |
| Bluetooth | 5.2 |

<DocCardList />
