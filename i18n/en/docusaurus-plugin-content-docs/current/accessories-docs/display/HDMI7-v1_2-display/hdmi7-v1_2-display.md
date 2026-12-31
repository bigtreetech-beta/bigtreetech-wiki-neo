---
sidebar_position: 1
description: HDMI7 V1.2 connections, touch controls and Raspberry Pi display and audio setup
---

# HDMI7 V1.2

<PurchaseCard
    product="HDMI7 V1.2"
    store="biqu"
    href="https://biqu.equipment/products/bigtreetech-hdmi5-v1-0-hdmi7-v1-0?variant=39984058138722"
/>

<div class="div-table">

<ImageView src={require('@site/docs/accessories-docs/display/HDMI7-v1_2-display/img/hdmi7-v1-2-title.webp').default} width="50%" class="right-image"/>

## Product Profile

HDMI7 V1.2 is a 7-inch IPS display with a capacitive touchscreen and a resolution of $1024 \times 600$. It works with a Raspberry Pi or a computer with HDMI output.

</div>

## Features

- Supports up to five simultaneous touch points.
- Decodes HDMI audio and outputs it through a 3.5 mm audio jack.
- Onboard buttons adjust brightness and display orientation.

## <span id="产品规格" style={{scrollMarginTop: "inherit"}} />Specifications

| Parameter | HDMI7 V1.2 |
| --- | --- |
| Overall dimensions | $100 \times 165$ mm |
| Mounting dimensions | $100 \times 165$ mm (see the [drawing](#dimensions) for mounting hole locations) |
| Input voltage | 5 V DC |
| Logic voltage | 3.3 V DC |
| Screen size | 7-inch IPS display |
| Resolution | $1024 \times 600$ |
| Viewing angle | $160^\circ$ |

## <span id="尺寸" style={{scrollMarginTop: "inherit"}} />Dimensions

<ImageView src={require('@site/docs/accessories-docs/display/HDMI7-v1_2-display/img/hdmi7-v1-2-dimensions.webp').default} width="80%"/>

## <span id="接口示意图" style={{scrollMarginTop: "inherit"}} />Interface Diagram

<ImageView src={require('@site/docs/accessories-docs/display/HDMI7-v1_2-display/img/hdmi7-v1-2-interface.webp').default} width="80%"/>

## <span id="硬件配置" style={{scrollMarginTop: "inherit"}} />Hardware Configuration

### <span id="连接到显示输出设备" style={{scrollMarginTop: "inherit"}} /><span id="连接到显示输出设备-1" style={{scrollMarginTop: "inherit"}} />Connecting the Display

1. Connect the display to your Raspberry Pi or computer with a USB Type-C data cable. This cable supplies power and carries touch data. The computer normally loads the driver and detects the touchscreen automatically.
2. Connect the HDMI output on your device to the HDMI input on the display. The HDMI cable carries video and audio. The picture usually appears within 5 seconds.

### <span id="音频输出" style={{scrollMarginTop: "inherit"}} />Audio Output

Plug headphones or speakers with a 3.5 mm plug into the AUDIO OUT jack on the display. Select HDMI as the audio output on your Raspberry Pi or computer.

<ImageView src={require('@site/docs/accessories-docs/display/HDMI7-v1_2-display/img/hdmi7-v1-2-audio.webp').default} width="80%"/>

### <span id="屏幕亮度调整" style={{scrollMarginTop: "inherit"}} />Screen Brightness

Press `KS1` to increase brightness or `KS3` to decrease it.

<ImageView src={require('@site/docs/accessories-docs/display/HDMI7-v1_2-display/img/hdmi7-v1-2-brightness.webp').default} width="80%"/>

### <span id="显示方向调整" style={{scrollMarginTop: "inherit"}} />Display Orientation

Press `KS2` on the HDMI7 V1.2 to adjust the horizontal orientation of the image.

<ImageView src={require('@site/docs/accessories-docs/display/HDMI7-v1_2-display/img/hdmi7-v1-2-direction.webp').default} width="80%"/>

### <span id="指示灯" style={{scrollMarginTop: "inherit"}} />Status LEDs

- The red power LED (D11, Power) stays on when the display receives power.
- The green status LED (D12, Status) flashes during normal operation.

## <span id="软件配置" style={{scrollMarginTop: "inherit"}} />Software Configuration

### <span id="hdmi显示输出-树莓派" style={{scrollMarginTop: "inherit"}} />HDMI Display Output

If your Raspberry Pi detects the display and uses $1024 \times 600$, you can skip manual resolution setup.

#### Bookworm and Later

Raspberry Pi OS Bookworm and later use KMS. Skip the legacy `config.txt` settings below on these releases.

- On a desktop system, select $1024 \times 600$ in the display settings.
- On a system without a desktop, you can set the resolution manually. Append a space followed by `video=HDMI-A-1:1024x600M@60` to the existing line in `/boot/firmware/cmdline.txt`. This example uses the first HDMI output. Adjust `HDMI-A-1` to match the port in use. Keep all existing parameters on the same line, save the file and restart the Raspberry Pi.

#### Legacy Display Driver

Use the following settings in `/boot/config.txt` only if your system uses the legacy firmware display driver. These settings do not apply to KMS.

```ini
hdmi_group=2
hdmi_mode=87
hdmi_cvt=1024 600 60 6 0 0 0
hdmi_drive=2
```

Save the file and restart the Raspberry Pi. The setting `hdmi_drive=2` selects HDMI mode with audio support. The setting `hdmi_drive=1` selects DVI mode, which carries no audio.

### <span id="hdmi音频输出-树莓派" style={{scrollMarginTop: "inherit"}} />HDMI Audio Output

Open the audio output menu on the Raspberry Pi desktop and select the HDMI port connected to the display. Choose HDMI even when headphones or speakers are plugged into the display.

The screenshot shows the Raspberry Pi OS Bullseye desktop. Right-click the volume icon in the upper-right corner and select HDMI. The menu location may vary on other releases.

<ImageView src={require('@site/docs/accessories-docs/display/HDMI7-v1_2-display/img/hdmi7-v1-2-desktop.webp').default} width="80%"/>
