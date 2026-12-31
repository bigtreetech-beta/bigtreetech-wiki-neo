---
sidebar_position: 2
description: MicroProbe 硬件
---

# MicroProbe 硬件

## 模型与安装支架

<ResourceCard
    title="MicroProbe 三维模型"
    fileUrl="https://github.com/bigtreetech/MicroProbe/blob/master/BIQU%20microprobe%20mockup.STEP"
    fileName="BIQU microprobe mockup.STEP"
/>

:::info[打印机适配件]

EVA 工具头 [MicroProbe Bracket for EVA](https://github.com/bigtreetech/MicroProbe/tree/master/MicroProbe%20Bracket%20for%20EVA)

EVA 3 工具头 [MicroProbe V2 Bracket for EVA 3](https://github.com/bigtreetech/MicroProbe/tree/master/MicroProbe%20V2%20Bracket%20for%20EVA%203)

Voron Stealthburner 工具头 [MicroProbe V2 Bracket for Stealthburner](https://github.com/bigtreetech/MicroProbe/tree/master/MicroProbe%20V2%20Bracket%20for%20Stealthburner)

Terminator 工具头 [Microprobe Bracket for Terminator](https://github.com/bigtreetech/MicroProbe/tree/master/Microprobe%20Bracket%20for%20Terminator)

:::

## 硬件连接

下图以 SKR 3 为例。断电后，将控制线接到 SERVOS（`PE5`），检测线接到 Z-STOP（`PC0`）。按图核对 5 V 和 GND 的位置。MicroProbe V2 需要较强的上拉，建议使用带外部上拉电阻的 Z-STOP 接口。

<ImageView src={require('./img/microprobe-connect.png').default} width="50%"/>
