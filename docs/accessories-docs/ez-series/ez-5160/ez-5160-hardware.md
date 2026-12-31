---
sidebar_position: 2
description: EZ5160 Pro 步进电机驱动模块的接线和安装注意事项
---

# EZ5160 Pro 硬件

## 尺寸

<ImageView src={require('./img/ez-5160-dimensions.webp').default} width="50%"/>

## EZ 系列引脚参考

下图分别显示控制信号面和电源面。查看金手指时，请将缺口方向与图示对齐。

<ImageView src={require('./img/ez-5160-signals.webp').default} width="45%"/>

<ImageView src={require('./img/ez-5160-power.webp').default} width="45%"/>

表中两列分别从 EN 和 VM 开始编号。通过 SPI 连接时，主板的 MOSI 接 SDI，MISO 接 SDO，SCK 接 SCK。每个驱动的 CSN 接对应轴的片选引脚。

| 序号 | J1 控制信号 | J2 电源和电机 |
| --- | --- | --- |
| 1 | EN 使能 | VM 电机供电 |
| 2 | SDI / CFG1 (MOSI) | GND |
| 3 | SCK / CFG2 | B2 |
| 4 | CSN / CFG3 | B1 |
| 5 | SDO / CFG0 (MISO) | A1 |
| 6 | DIAG 堵转检测 | A2 |
| 7 | STEP 脉冲 | VIO 逻辑供电 |
| 8 | DIR 方向 | GND |

## 安装注意事项

:::warning

先断开主电源和 USB，再安装或拔下驱动。请勿带电插拔驱动或电机。

:::

将金手指缺口对准 EZ 插座的定位结构，确认方向后插到底。下图为同一插座的两面。请保留出厂散热片。供电超过 36 V 或电流超过 1.5 A 时必须主动散热。

<ImageView src={require('./img/ez-5160-orientation.webp').default} width="70%"/>

## SKR 3 EZ 电机供电选择

在断电状态下，为使用的驱动插座选择一路电源。下图红框标出了各插座的跳线位置。

**使用主板电源**。电机和主板共用 12–24 V DC 电源。

<ImageView src={require('@site/docs/board-docs/skr-series/skr-3-ez/img/skr-3-ez-motor-vbb.webp').default} width="85%"/>

**使用独立电机电源**。按下图设置跳线。SKR 3 EZ 的电机电源输入支持 12–48 V DC，主板供电仍为 12–24 V DC。

<ImageView src={require('@site/docs/board-docs/skr-series/skr-3-ez/img/skr-3-ez-motor-hv.webp').default} width="85%"/>

[配置 Klipper 或 Marlin](./ez-5160-firmware.md)

## 模型下载与参考资料 {/* #模型下载 */}

<ResourceCard
    title="EZ5160 Pro V1.0 用户手册"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-EZ-Driver/blob/main/BIGTREETECH%20EZ5160%20Pro%20V1.0/BIGTREETECH%20EZ5160%20V1.0%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C.pdf"
    fileName="BIGTREETECH EZ5160 V1.0用户手册.pdf"
/>

<ResourceCard
    title="EZ5160 Pro V1.0 三维模型"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-EZ-Driver/blob/main/BIGTREETECH%20EZ5160%20Pro%20V1.0/BIGTREETECH%20EZ5160%20V1.0.step"
    fileName="BIGTREETECH EZ5160 V1.0.step"
/>
