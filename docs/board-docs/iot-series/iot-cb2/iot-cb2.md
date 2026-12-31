---
sidebar_position: 1
description: CB2 和 CB2 Lite 核心板
---

# CB2

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import DocCardList from '@theme/DocCardList';

{/* import lib end */}

<div class="div-table">

<ImageView src={require('./img/cb2-title.webp').default} width="40%" class="right-image"/>

## 产品简介

BIGTREETECH CB2 采用瑞芯微 RK3566，通过两个 100 针 BTB 连接器连接底板，支持千兆以太网，双频 Wi-Fi 和蓝牙。

## 产品特点

- CPU: Rockchip RK3566, 4-core Cortex-A55, 1.8 GHz
- GPU: Mali-G52 1-Core-2EE
- NPU: 0.8 TOPS
- MIPI DSI 显示接口，双通道 MIPI CSI-2 摄像头接口
- 3 路 USB 2.0 和 1 路 USB 3.0
- PCIe 2.1 x1
- 千兆以太网和 433 Mbps Wi-Fi
- 40 针 GPIO
- BTB 连接器与 Raspberry Pi CM4 使用相同规格

</div>

## 选择版本

请按包装或订单上的型号选择版本。

<Tabs groupId="cb2-board" queryString="board">

    <TabItem value="standard" label="CB2" default>

        CB2 配备 2 GB 或 4 GB LPDDR4 内存和板载 eMMC，可从 eMMC 或底板上的 microSD 卡启动。

        [购买 CB2 标准版](https://biqu.equipment/products/bigtreetech-pi-2-cb2?variant=41018191839330)

    </TabItem>

    <TabItem value="lite" label="CB2 Lite">

        CB2 Lite 没有板载 eMMC。请将系统写入 microSD 卡，插入底板上供核心板使用的卡槽。系统运行期间请勿拔卡。

    </TabItem>

</Tabs>

## 硬件规格 {/* #产品参数 */}

| 项目 | 规格 |
| --- | --- |
| 外观尺寸 | 40 mm $\times$ 55 mm |
| 安装尺寸 | 33 mm $\times$ 48 mm |
| 输入电压 | 5 V $\pm$ 5% / 2 A |
| 输出电压 | 3.3 V $\pm$ 2% / 100 mA |
| 输出电压 | 1.8 V $\pm$ 2% / 100 mA |
| Wi-Fi | 2.4 GHz / 5 GHz, 802.11 ac/a/b/g/n |
| 蓝牙 | 5.2 |

<DocCardList />
