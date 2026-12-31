---
sidebar_position: 2
description: MicroProbe hardware
---

# MicroProbe Hardware

## Models and Mounting Brackets

<ResourceCard
    title="MicroProbe 3D model"
    fileUrl="https://github.com/bigtreetech/MicroProbe/blob/master/BIQU%20microprobe%20mockup.STEP"
    fileName="BIQU microprobe mockup.STEP"
/>

:::info[Mounting brackets]

EVA toolhead [MicroProbe Bracket for EVA](https://github.com/bigtreetech/MicroProbe/tree/master/MicroProbe%20Bracket%20for%20EVA)

EVA 3 toolhead [MicroProbe V2 Bracket for EVA 3](https://github.com/bigtreetech/MicroProbe/tree/master/MicroProbe%20V2%20Bracket%20for%20EVA%203)

Voron Stealthburner toolhead [MicroProbe V2 Bracket for Stealthburner](https://github.com/bigtreetech/MicroProbe/tree/master/MicroProbe%20V2%20Bracket%20for%20Stealthburner)

Terminator toolhead [Microprobe Bracket for Terminator](https://github.com/bigtreetech/MicroProbe/tree/master/Microprobe%20Bracket%20for%20Terminator)

:::

## Wiring

The diagram shows an SKR 3. With the power off, connect the control wire to SERVOS (`PE5`) and the signal wire to Z-STOP (`PC0`). Check the 5 V and GND connections against the diagram. MicroProbe V2 needs a strong pull-up. We recommend using the Z-STOP port with an external pull-up resistor.

<ImageView src={require('@site/docs/accessories-docs/sensor/microprobe/img/microprobe-connect.png').default} width="50%"/>
