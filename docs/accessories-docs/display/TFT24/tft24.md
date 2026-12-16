---
sidebar_position: 1
description: TFT24 V1.1 接线与固件升级
---

# TFT24

<div class="div-table">

<ImageView src={require('./img/tft24-title.webp').default} width="45%" class="right-image"/>

## 产品简介

TFT24 V1.1 是一款小尺寸双模式 3D 打印机显示屏，可替换标准 12864 液晶屏。

</div>

## 功能亮点

- 支持 UART 串口触摸模式和 12864 模式。
- 串口触摸模式支持从 SD 卡或 U 盘打印。
- 可通过 SD 卡升级显示屏固件。

## 产品规格

| 参数 | TFT24 |
| --- | --- |
| 外形尺寸 | $105 \times 46$ mm |
| 安装尺寸 | 详见[尺寸图](#尺寸) |
| 微控制器（STM32 版） | STM32F105RCT6 (Arm Cortex-M3, 72 MHz) |
| 输入电压 | 5 V DC |

:::note[指示灯]

通电后，红色电源指示灯 D3 亮起。插入 SD 卡时，红色指示灯 D1 亮起，拔出后熄灭。

:::

## 尺寸

<ImageView src={require('./img/tft24-dimensions.webp').default} width="50%"/>

## 接口示意图

<ImageView src={require('./img/tft24-interface.webp').default} width="50%"/>

图中左侧为 U 盘接口，右侧为 SD 卡槽。上方的 Power 为独立 5 V 电源接口，RS232 用于串口触摸模式下连接主板，SWD 为固件烧录接口。下方的 EXP2 和 EXP1 用于 12864 模式。

### 注意事项

:::warning

连接或拔下排线前，请先断电。通电前，请对照显示屏和主板的引脚定义，确认线序和插头方向正确，各接头均已插紧。

:::

### 接线与模式选择

1. **12864 模式**不支持触摸。主板有 EXP1 和 EXP2 时，将显示屏的 EXP1 和 EXP2 分别连接到主板同名接口。TFT24 只有 EXP1 和 EXP2。连接只有一个 EXP 接口的 E3 主板时，需使用匹配的 Y 型分线。
2. **串口触摸模式**支持触摸。将显示屏的 RS232 接口连接到主板的 TFT 接口。如果主板的 AUX-2 接口支持串口屏且引脚匹配，也可使用该接口。

部分早期出厂固件将两种模式分为不同的固件版本。使用这类固件时，请按已刷入的模式接线。使用当前开源固件时，请按硬件版本选择固件，并按所用模式接线。

## 软件配置

显示屏已预装固件，可直接使用。如需升级，请按以下步骤操作。

1. 从 [BIGTREETECH-TouchScreenFirmware](https://github.com/bigtreetech/BIGTREETECH-TouchScreenFirmware#firmware-update) 下载与显示屏型号和硬件版本匹配的固件及资源文件。请选择文件名包含 `TFT24_V1.1` 的版本。
2. 核对显示屏上的芯片型号。STM32 版选择以 `BIGTREE_TFT` 开头的 `.bin` 文件，GD 版选择以 `BIGTREE_GD_TFT` 开头的 `.bin` 文件。请保留原文件名及大小写。
3. 准备一张容量不超过 8 GB 的 FAT32 空白 SD 卡。将选中的 `.bin` 文件，包含字体和图标的 `TFT24` 文件夹以及 `config.ini` 复制到卡的根目录。如需其他语言，可同时复制相应的 `language_*.ini` 文件。
4. 断电后，将 SD 卡插入显示屏的卡槽。重新上电即可开始升级。如需重新启动升级，请复位显示屏。
5. 等待屏幕提示升级完成。若出现校准提示，请按屏幕指引完成触摸校准。如有报错，请按提示补齐或更新相关文件后再使用。
