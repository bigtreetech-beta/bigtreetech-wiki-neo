---
sidebar_position: 1
description: HDMI7 V1.2 接线与树莓派音视频配置
---

# HDMI7 V1.2

<PurchaseCard
    product="HDMI7 V1.2"
    store="biqu"
    href="https://biqu.equipment/products/bigtreetech-hdmi5-v1-0-hdmi7-v1-0?variant=39984058138722"
/>

<div class="div-table">

<ImageView src={require('./img/hdmi7-v1-2-title.webp').default} width="50%" class="right-image"/>

## 产品简介

HDMI7 V1.2 是一款 7 英寸 IPS 电容式触摸显示屏，分辨率为 $1024 \times 600$，可连接树莓派或支持 HDMI 输出的电脑。

</div>

## 功能亮点

- 支持五点触控。
- 内置音频解码电路，可通过 3.5 mm 音频接口输出 HDMI 音频。
- 可通过板载按键调节亮度和显示方向。

## 产品规格

| 参数 | HDMI7 V1.2 |
| --- | --- |
| 外形尺寸 | $100 \times 165$ mm |
| 安装尺寸 | $100 \times 165$ mm，安装孔位置见[尺寸图](#尺寸) |
| 输入电压 | 5 V DC |
| 逻辑电压 | 3.3 V DC |
| 屏幕尺寸 | 7 英寸 IPS 显示屏 |
| 分辨率 | $1024 \times 600$ |
| 可视角度 | $160^\circ$ |

## 尺寸

<ImageView src={require('./img/hdmi7-v1-2-dimensions.webp').default} width="80%"/>

## 接口示意图

<ImageView src={require('./img/hdmi7-v1-2-interface.webp').default} width="80%"/>

## 硬件配置

### <span id="连接到显示输出设备-1" style={{scrollMarginTop: "inherit"}} />连接到显示输出设备

1. 使用支持数据传输的 USB Type-C 线将显示屏连接到树莓派或电脑。此连接为显示屏供电并传输触摸数据。电脑通常会自动加载驱动并识别触摸设备。
2. 使用 HDMI 线将设备的 HDMI 输出口连接到显示屏的 HDMI 输入口，传输视频和音频。接通后，屏幕通常会在 5 秒内显示画面。

### 音频输出

将带有 3.5 mm 插头的耳机或扬声器接入显示屏的 AUDIO OUT 接口。在树莓派或电脑上选择 HDMI 作为音频输出设备。

<ImageView src={require('./img/hdmi7-v1-2-audio.webp').default} width="80%"/>

### 屏幕亮度调整

按 `KS1` 提高亮度，按 `KS3` 降低亮度。

<ImageView src={require('./img/hdmi7-v1-2-brightness.webp').default} width="80%"/>

### 显示方向调整

按 HDMI7 V1.2 上的 `KS2` 调整画面的水平方向。

<ImageView src={require('./img/hdmi7-v1-2-direction.webp').default} width="80%"/>

### 指示灯

- 电源指示灯 D11（Power）红灯常亮，表示供电正常。
- 状态指示灯 D12（Status）绿灯闪烁，表示屏幕工作正常。

## 软件配置

### HDMI 显示输出（树莓派） {/* #hdmi显示输出-树莓派 */}

如果树莓派已正确识别显示屏并以 $1024 \times 600$ 显示，无需手动设置分辨率。

#### Bookworm 及更新版本

Raspberry Pi OS Bookworm 及更新版本使用 KMS。请勿套用下方旧版系统的 `config.txt` 配置。

- 桌面系统可在显示设置中选择 $1024 \times 600$ 分辨率。
- 无桌面环境时，如需手动指定分辨率，请在 `/boot/firmware/cmdline.txt` 原有行末添加一个空格和 `video=HDMI-A-1:1024x600M@60`。此示例使用第一个 HDMI 输出口，请根据实际接口调整 `HDMI-A-1`。保留原有参数，所有参数写在同一行。保存后重启树莓派。

#### 旧版显示驱动

仅当系统使用旧版固件显示驱动时，才在 `/boot/config.txt` 中设置以下参数。使用 KMS 的系统不适用此配置。

```ini
hdmi_group=2
hdmi_mode=87
hdmi_cvt=1024 600 60 6 0 0 0
hdmi_drive=2
```

保存后重启树莓派。`hdmi_drive=2` 使用支持音频的 HDMI 模式。`hdmi_drive=1` 使用 DVI 模式，无法传输音频。

### HDMI 音频输出（树莓派） {/* #hdmi音频输出-树莓派 */}

在树莓派桌面上打开音频输出菜单，选择连接到显示屏的 HDMI 接口。即使耳机或扬声器插在显示屏上，也应选择 HDMI。

下图以 Raspberry Pi OS Bullseye 桌面为例。右键单击右上角的音量图标，选择 HDMI。其他版本的菜单位置可能不同。

<ImageView src={require('./img/hdmi7-v1-2-desktop.webp').default} width="80%"/>
