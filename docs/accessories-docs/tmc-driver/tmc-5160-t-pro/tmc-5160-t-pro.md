---
sidebar_position: 1
description: TMC5160T Pro 步进电机驱动模块的规格与安装
---

# TMC5160T Pro

<PurchaseCard
    product="TMC5160T Pro"
    store="biqu"
    href="https://biqu.equipment/products/tmc5160-pro-v1-0"
/>

<div class="div-table">

<ImageView src={require('./img/tmc-5160-t-pro-title.webp').default} width="35%" class="right-image"/>

## 产品简介

TMC5160T Pro 采用外置功率 MOSFET，通过 STEP 和 DIR 信号控制电机运动，通过 SPI 设置驱动电流和细分。以下安装说明适用于 TMC5160T Pro V1.0。

</div>

## 产品规格 {/* #specifications */}

| 参数 | TMC5160T Pro V1.0 |
| --- | --- |
| 驱动芯片 | TMC5160-TA |
| 电机供电电压 | VM 8–56 V DC |
| 电流有效值 | 3.1 A |
| 峰值电流 | 4.4 A |
| 采样电阻 | $0.075 \Omega$ |
| 最大细分 | 256 |
| 工作模式 | SPI |
| 尺寸 | $20.4 \times 15.3 \times 23.2\,\mathrm{mm}$ |
| MOSFET 型号 | JMSL0615AUD |

:::warning

请先核对模块丝印。TMC5160T Pro V1.0 的 VM 输入范围为 8–56 V DC，普通 TMC5160T 为 8–24 V DC。供电电压还必须符合主板的电压限制。驱动插座最大承受电流为 3 A，设置电流时请同时考虑插座和电机的额定值。

:::

## 尺寸

<ImageView src={require('./img/tmc-5160-t-pro-dimensions.webp').default} width="50%"/>

## 接口示意图

<ImageView src={require('./img/tmc-5160-t-pro-pinout.webp').default} width="60%"/>

表中两列分别从 EN 和 VM 开始编号。通过 SPI 连接时，主板的 MOSI 接 SDI，MISO 接 SDO，SCK 接 SCK。每个驱动的 CSN 接对应轴的片选引脚。

| 序号 | J1 控制信号 | J2 电源和电机 |
| --- | --- | --- |
| 1 | EN 使能 | VM 电机供电 |
| 2 | SDI / CFG1 (MOSI) | GND |
| 3 | SCK / CFG2 | A2 |
| 4 | CSN / CFG3 | A1 |
| 5 | SDO / CFG0 (MISO) | B2 |
| 6 | CLK 外部时钟 | B1 |
| 7 | STEP 脉冲 | VIO 逻辑供电 |
| 8 | DIR 方向 | GND |

顶部的 DIAG0 和 DIAG1 为诊断引脚。ENCA 和 ENCB 为编码器 A 相和 B 相输入，ENCN 为索引输入。

## 安装注意事项

:::warning

先断开主电源和 USB，再安装或拔下驱动。请勿带电插拔驱动或电机。

:::

红框中的方形焊盘标识 EN。将 EN 与主板驱动插座上的 EN 对齐，核对 VM 和 GND 后再插入。请勿仅凭散热片的方向判断。

<ImageView src={require('./img/tmc-5160-t-pro-orientation.webp').default} width="40%"/>

## 采样电阻

:::warning

红框标出出厂安装的 $0.075 \Omega$ 采样电阻。不建议自行更换。受模块尺寸限制，阻值不得低于 $0.066 \Omega$。

:::

<ImageView src={require('./img/tmc-5160-t-pro-sense-resistors.webp').default} width="40%"/>

## 软件配置

### SKR 3 引脚设置

断开电源和 USB。在 SKR 3 上，每个使用 SPI 的插座需要 4 个跳线帽。按图示方向，每排横向安装 1 个。图中从左到右依次对应下表的插座。

<ImageView src={require('@site/docs/board-docs/skr-series/skr-3/img/skr-3-spi.webp').default} width="85%"/>

各轴共用 SCK（PE14）和两根数据线 MOSI（PE13）与 MISO（PE15）。片选引脚按下表设置。

| 插座 | X | Y | Z | E0 | E1 |
| --- | --- | --- | --- | --- | --- |
| `cs_pin` | PD5 | PD0 | PE1 | PC6 | PD12 |

### Klipper SPI 配置 {/* #klipper-spi-配置 */}

在 `printer.cfg` 中添加或更新 X 轴的驱动配置段。使用 Y 轴时，将 `stepper_x` 改为 `stepper_y`，并将 `cs_pin` 改为 `PD0`。

```klipper_cfg title="printer.cfg"
[tmc5160 stepper_x]
cs_pin: PD5
spi_software_sclk_pin: PE14
spi_software_mosi_pin: PE13
spi_software_miso_pin: PE15
run_current: 0.80
sense_resistor: 0.075
interpolate: False
stealthchop_threshold: 0
```

`run_current` 使用电流有效值，示例中的 0.80 A 等于 800 mA。请根据电机和驱动的额定值以及插座限制调整，切勿填入峰值电流。`sense_resistor` 对应模块的采样电阻，单位为欧姆。

`interpolate: False` 关闭内部插值。`stealthchop_threshold: 0` 关闭 stealthChop，使用 spreadCycle。

保存配置，确认供电正常后重启 Klipper。在控制台发送 `DUMP_TMC STEPPER=stepper_x`。如果输出包含 `DRV_STATUS` 等寄存器的值，说明 Klipper 能读取驱动状态。

### Marlin 配置

TMC5160 的 SPI 模式需要 Marlin 2.0 或更高版本。以下以 Marlin 2.1.x 为例。

1. 在 `Configuration.h` 中确认 `MOTHERBOARD` 与主板型号匹配，将 `X_DRIVER_TYPE` 设为 `TMC5160`。
2. 在主板引脚文件中核对 `X_CS_PIN` 为 `PD5`，`TMC_SPI_SCK` 为 `PE14`，`TMC_SPI_MOSI` 为 `PE13`，`TMC_SPI_MISO` 为 `PE15`。
3. 在 `Configuration_adv.h` 中启用 `TMC_USE_SW_SPI`。将 `X_RSENSE` 设为 `0.075`，设置 `X_CURRENT`（单位为 mA，使用有效值）和 `X_MICROSTEPS`。
4. 若修改细分，请同步更新 `Configuration.h` 中 `DEFAULT_AXIS_STEPS_PER_UNIT` 对应轴的值。例如，细分从 16 改为 32，原来的 80 步/mm 应改为 160 步/mm。
5. 在 `Configuration_adv.h` 中启用 `TMC_DEBUG`。编译并刷入固件后，发送 `M122`。出现 `Testing X connection... OK` 表示 X 轴通信正常。

### 通信故障排查

如果 Klipper 报 `Unable to write tmc spi` 或 Marlin 显示 `All HIGH` 或 `All LOW`，请先确认电机电源已接通。断电后检查模块方向和接线，核对片选引脚与实际插座是否一致，再检查时钟线和数据线。

## 参考资料

<ResourceCard
    title="TMC5160T Pro V1.0 用户手册"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160(T)%20Pro%20V1.1/TMC5160T%20Pro%20V1.0%20%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C.pdf"
    fileName="TMC5160T Pro V1.0 用户手册.pdf"
/>

<ResourceCard
    title="TMC5160T Pro 原理图"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160(T)%20Pro%20V1.1/Hardware/BIGTREETECH%20TMC5160T_Pro-SCH.pdf"
    fileName="BIGTREETECH TMC5160T_Pro-SCH.pdf"
/>

<ResourceCard
    title="TMC5160 Pro V1.1 三维模型（仅供 V1.1 结构参考）"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160(T)%20Pro%20V1.1/3D/TMC5160_Pro%20V1.1.step"
    fileName="TMC5160_Pro V1.1.step"
/>
