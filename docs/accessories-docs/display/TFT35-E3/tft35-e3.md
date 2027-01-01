---
sidebar_position: 1
description: TFT35 E3 V3.0 双模式接线与固件升级
---

# TFT35 E3

<PurchaseCard
    product="TFT35 E3 V3.0.1"
    store="biqu"
    href="https://biqu.equipment/products/btt-tft35-e3-v3-0-display-touch-screen-two-working-modes"
/>

<div class="div-table">

<ImageView src={require('./img/tft35-e3-title.webp').default} width="45%" class="right-image"/>

## 产品简介

TFT35 E3 V3.0 是一款双模式 3D 打印机显示屏，可直接替换 Ender-3 的原装 LCD 屏。

</div>

## 功能亮点

- 支持 UART 串口触摸模式和 12864 模式。
- 串口触摸模式支持从 SD 卡或 U 盘打印。
- 可通过 SD 卡升级显示屏固件。
- 可连接外置 Wi-Fi 模块，另有 UART3 和 UART4 两个扩展串口。
- 预留断料检测接口（FIL-DET）和打印完成后自动关机接口（PS-ON）。

## 规格

| 参数 | TFT35 E3 |
| --- | --- |
| 外形尺寸 | $93 \times 87$ mm |
| 安装尺寸 | 适配 Ender-3 原装 LCD 屏安装位，详见[尺寸图](#尺寸) |
| 微控制器（STM32 版） | STM32F207VCT6 (Arm Cortex-M3, 120 MHz) |
| 输入电压 | 5 V DC |
| SD 卡逻辑电压 | 3.3 V 或 5 V，兼容 MEGA2560 主板 |

:::note[指示灯]

通电后，红色电源指示灯 D6 亮起。插入 SD 卡时，绿色指示灯 D3 亮起，拔出后熄灭。

:::

## 尺寸

<ImageView src={require('./img/tft35-e3-dimensions.webp').default} width="50%"/>

## 接口示意图

<ImageView src={require('./img/tft35-e3-interface.webp').default} width="50%"/>

### 注意事项

:::warning

连接或拔下排线前，请先断电。通电前，请对照显示屏和主板的引脚定义，确认线序和插头方向正确，各接头均已插紧。

:::

### 接线与模式选择

1. **12864 模式**不支持触摸。主板有 EXP1 和 EXP2 时，将显示屏的 EXP1 和 EXP2 分别连接到主板同名接口。如果 E3 主板只有一个 EXP 接口（如 SKR MINI E3 或 SKR E3 DIP），请将该接口连接到显示屏的 EXP3。
2. **串口触摸模式**支持触摸。将显示屏的 RS232 接口连接到主板的 TFT 接口。如果主板的 AUX-1 接口支持串口屏且引脚匹配，也可使用该接口。
3. **切换模式**时，按住旋转编码器约 3 秒，直到出现模式选择界面。旋转编码器选择模式，再按下编码器确认。

## 软件配置

显示屏已预装固件，可直接使用。如需升级，请按以下步骤操作。

1. 从 [BIGTREETECH-TouchScreenFirmware](https://github.com/bigtreetech/BIGTREETECH-TouchScreenFirmware#firmware-update) 下载与显示屏型号和硬件版本匹配的固件及资源文件。请选择文件名包含 `TFT35_V3.0_E3` 的版本。请勿使用 TFT35 标准版或 B1 版的固件。
2. 核对显示屏上的芯片型号。STM32 版选择以 `BIGTREE_TFT` 开头的 `.bin` 文件，GD 版选择以 `BIGTREE_GD_TFT` 开头的 `.bin` 文件。请保留原文件名及大小写。
3. 准备一张容量不超过 8 GB 的 FAT32 空白 SD 卡。将选中的 `.bin` 文件，包含字体和图标的 `TFT35` 文件夹以及 `config.ini` 复制到卡的根目录。如需其他语言，可同时复制相应的 `language_*.ini` 文件。
4. 断电后，将 SD 卡插入显示屏的卡槽。重新上电即可开始升级。如需重新启动升级，请复位显示屏。
5. 等待屏幕提示升级完成。若出现校准提示，请按屏幕指引完成触摸校准。如有报错，请按提示补齐或更新相关文件后再使用。
