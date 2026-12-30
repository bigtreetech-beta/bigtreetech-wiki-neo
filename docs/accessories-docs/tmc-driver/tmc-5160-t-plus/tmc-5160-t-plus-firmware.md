---
sidebar_position: 3
description: TMC5160T Plus 步进电机驱动模块的 Klipper 和 Marlin 配置
---

# TMC5160T Plus 固件配置

以下示例适用于 SKR 3 的 X 轴。接线前请断开主电源和 USB。使用其他主板时，按实际接线替换片选和 SPI 引脚。

:::warning

请将 MODE 设为 SPI。使用 $0.022 \Omega$ 采样电阻时，Klipper 的 `sense_resistor` 和 Marlin 的 `X_RSENSE` 都必须设为 `0.022`。请勿沿用 `0.075`。先接通 HVIN，再给主板上电。

:::

## SKR 3 引脚设置

断开电源和 USB。在 SKR 3 上，每个使用 SPI 的插座需要 4 个跳线帽。按图示方向，每排横向安装 1 个。图中从左到右依次对应下表的插座。

<ImageView src={require('@site/docs/board-docs/skr-series/skr-3/img/skr-3-spi.webp').default} width="85%"/>

各轴共用 SCK（PE14）和两根数据线 MOSI（PE13）与 MISO（PE15）。片选引脚按下表设置。

| 插座 | X | Y | Z | E0 | E1 |
| --- | --- | --- | --- | --- | --- |
| `cs_pin` | PD5 | PD0 | PE1 | PC6 | PD12 |

## Klipper SPI 配置 {/* #klipper-配置文件参考 */}

在 `printer.cfg` 中添加或更新 X 轴的驱动配置段。使用 Y 轴时，将 `stepper_x` 改为 `stepper_y`，并将 `cs_pin` 改为 `PD0`。

```klipper_cfg title="printer.cfg"
[tmc5160 stepper_x]
cs_pin: PD5
spi_software_sclk_pin: PE14
spi_software_mosi_pin: PE13
spi_software_miso_pin: PE15
run_current: 0.80
sense_resistor: 0.022
interpolate: False
stealthchop_threshold: 0
```

`run_current` 使用电流有效值，示例中的 0.80 A 等于 800 mA。请根据电机和驱动的额定值以及插座限制调整，切勿填入峰值电流。`sense_resistor` 对应模块的采样电阻，单位为欧姆。

TMC5160T Plus 的最大电流有效值为 10.6 A，但 Klipper 的 `[tmc5160]` 配置段只接受不超过 10 A 的 `run_current`。超过此值时，Klipper 会报配置错误。

`interpolate: False` 关闭内部插值。`stealthchop_threshold: 0` 关闭 stealthChop，使用 spreadCycle。

保存配置，确认供电正常后重启 Klipper。在控制台发送 `DUMP_TMC STEPPER=stepper_x`。如果输出包含 `DRV_STATUS` 等寄存器的值，说明 Klipper 能读取驱动状态。

## Marlin 配置

TMC5160 的 SPI 模式需要 Marlin 2.0 或更高版本。以下以 Marlin 2.1.x 为例。

1. 在 `Configuration.h` 中确认 `MOTHERBOARD` 与主板型号匹配，将 `X_DRIVER_TYPE` 设为 `TMC5160`。
2. 在主板引脚文件中核对 `X_CS_PIN` 为 `PD5`，`TMC_SPI_SCK` 为 `PE14`，`TMC_SPI_MOSI` 为 `PE13`，`TMC_SPI_MISO` 为 `PE15`。
3. 在 `Configuration_adv.h` 中启用 `TMC_USE_SW_SPI`。将 `X_RSENSE` 设为 `0.022`，设置 `X_CURRENT`（单位为 mA，使用有效值）和 `X_MICROSTEPS`。
4. 若修改细分，请同步更新 `Configuration.h` 中 `DEFAULT_AXIS_STEPS_PER_UNIT` 对应轴的值。例如，细分从 16 改为 32，原来的 80 步/mm 应改为 160 步/mm。
5. 在 `Configuration_adv.h` 中启用 `TMC_DEBUG`。编译并刷入固件后，发送 `M122`。出现 `Testing X connection... OK` 表示 X 轴通信正常。

## 通信故障排查

如果 Klipper 报 `Unable to write tmc spi` 或 Marlin 显示 `All HIGH` 或 `All LOW`，请先确认电机电源已接通。断电后检查模块方向和接线，核对片选引脚与实际插座是否一致，再检查时钟线和数据线。

[查看接口和供电接线图](./tmc-5160-t-plus-hardware.md)
