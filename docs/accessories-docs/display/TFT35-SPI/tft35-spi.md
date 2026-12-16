---
sidebar_position: 1
description: TFT35 SPI V2.1 接口与 CB1 系统配置
---

# TFT35 SPI

## 产品简介

TFT35 SPI V2.1 是一款 3.5 英寸的 3D 打印机触摸显示屏。

## 功能亮点

- 通过 SPI 传输显示数据，通过 I²C 传输触摸数据。
- 可通过 FPC 排线或 XH2.54 端子连接主板。

## 规格

| 参数 | TFT35 SPI |
| --- | --- |
| 外形尺寸 | $98 \times 56$ mm |
| 安装尺寸 | $98 \times 56$ mm，详见[尺寸图](#尺寸) |
| 输入电压 | 5 V DC |
| 逻辑电压 | 3.3 V DC |
| 屏幕尺寸 | 3.5 英寸 |
| 分辨率 | $480 \times 320$ |
| SPI 显示驱动芯片 | ILI9488 |
| 触摸驱动芯片 | NS2009 |

## 尺寸

<ImageView src={require('./img/tft35-spi-dimensions.webp').default} width="50%"/>

## 接口示意图

<ImageView src={require('./img/tft35-spi-interface.webp').default} width="50%"/>

## 引脚定义 {/* #pinout */}

<ImageView src={require('./img/tft35-spi-pinout.webp').default} width="50%"/>

## 软件安装

以下以 CB1 为例说明如何启用 TFT35 SPI。CB1 系统镜像 V2.2.0 及更早版本不支持该显示屏，请使用 V2.2.1 或更新版本。

从 [CB1 发布页](https://github.com/bigtreetech/CB1/releases) 下载系统镜像并写入 SD 卡。

<ImageView src={require('./img/tft35-spi-cb1-release.webp').default} width="80%"/>

打开 SD 卡上名为 `BOOT` 的 FAT32 分区，用 VS Code 等文本编辑器打开根目录中的 `BoardEnv.txt`。

<ImageView src={require('./img/tft35-spi-boot-partition.webp').default} width="80%"/>

找到 `#overlays=tft35_spi`，删除行首的 `#`。根据镜像版本，保留下面对应的一行并保存文件。

| CB1 系统镜像 | 配置 | SPI 时钟频率 |
| --- | --- | --- |
| V2.2.1 | `overlays=tft35_spi25` | 使用 25 MHz，避免默认的 50 MHz 导致显示异常 |
| V2.2.1 之后的版本 | `overlays=tft35_spi` | 系统默认使用更低且更稳定的频率 |

下图所示为 V2.2.1 之后版本的配置。

<ImageView src={require('./img/tft35-spi-boardenv.webp').default} width="80%"/>
