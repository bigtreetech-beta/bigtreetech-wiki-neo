---
sidebar_position: 13
description: Build and flash Klipper on RP2040 toolboards
---

# EBB Series Firmware (RP2040)

This guide covers EBB SB2209 CAN V1.0 (RP2040). Verify the board model and MCU before selecting an interface.

## Build Firmware

Connect to the Klipper host over SSH. Configure firmware in the Klipper directory used by the printer. Recheck all options when changing boards.

```bash
cd "$HOME/klipper"
make clean
make menuconfig
```

Enable `Enable extra low-level configuration options`. The screenshot shows a direct CAN firmware build.

<ImageView src={require('@site/docs/board-docs/ebb-series/img/ebb-rp2040-make-can.webp').default} width="75%"/>

| Option | Setting |
| --- | --- |
| Micro-controller Architecture | Raspberry Pi RP2040/RP235x |
| Processor model | rp2040 |
| Flash chip (No bootloader) | W25Q080 with CLKDIV 2 |
| CAN | CAN bus, RX `4`, TX `5` |
| USB | USBSERIAL |
| CAN bus speed | `1000000` |

Choose one `Communication interface`. Flashing over a USB cable does not prevent using CAN at runtime. For CAN, match the existing bus speed.

Set `Bootloader offset` to `No bootloader` when flashing Klipper directly or `16KiB bootloader` when using Katapult. Katapult on RP2040 uses a fixed 16 KiB application offset. The STM32 `Application start offset` setting does not apply.

Press `Q` to exit, press `Y` to save and run `make`.

## Flash Firmware

To keep an installed Katapult bootloader, skip the direct USB procedure below and follow [Update firmware over CAN](./ebb-can.mdx#katapult).

1. Turn off the printer and disconnect toolboard VIN. Fit the `USB_5V` jumper for USB power and connect a USB data cable to the host.
2. Hold BOOT, press and release RESET, then release BOOT to enter BOOTSEL mode. Run `lsusb` and make sure only the intended board has ID `2e8a:0003`.
3. Run the command below from the Klipper directory. Alternatively, copy `out/klipper.uf2` to the `RPI-RP2` drive. Use only one method.

```bash
make flash FLASH_DEVICE=2e8a:0003
```

After flashing, unplug USB, remove the USB power jumper and check the wiring before restoring normal power.

## Verify the connection

- For CAN, follow [CAN setup](./ebb-can.mdx) to find the UUID.
- For USB, reconnect the data cable and run `ls /dev/serial/by-id/`. In the toolboard MCU section, replace `canbus_uuid:` with `serial:` and the actual device path.

If the board is missing, check the data cable, jumper and power supply. Then verify the MCU, bootloader offset and interface used for the build.
