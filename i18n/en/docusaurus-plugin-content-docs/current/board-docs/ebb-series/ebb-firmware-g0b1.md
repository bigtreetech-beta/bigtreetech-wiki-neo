---
sidebar_position: 12
description: Build and flash Klipper on STM32G0B1 toolboards
---

# EBB Series Firmware (STM32G0B1)

This guide covers EBB36 CAN V1.1/V1.2, EBB42 CAN V1.1/V1.2, EBB SB2240/2209 CAN (STM32G0B1). Verify the board model and MCU before selecting an interface.

:::danger[EBB36 / EBB42 V1.1]

On V1.1, entering DFU drives the heater output `PA2` high. Switch off the printer, disconnect VIN from the toolboard and make sure the heater cannot receive power. Power only the MCU over USB. Exit DFU and verify the board configuration before reconnecting the wiring with power off.

:::

## Build Firmware

Connect to the Klipper host over SSH. Configure firmware in the Klipper directory used by the printer. Recheck all options when changing boards.

```bash
cd "$HOME/klipper"
make clean
make menuconfig
```

Enable `Enable extra low-level configuration options`. The screenshot shows a direct CAN firmware build.

<ImageView src={require('@site/docs/board-docs/ebb-series/img/ebb-g0b1-make-can.png').default} width="75%"/>

| Option | Setting |
| --- | --- |
| Micro-controller Architecture | STMicroelectronics STM32 |
| Processor model | STM32G0B1 |
| Clock Reference | 8 MHz crystal |
| CAN | CAN bus (on PB0/PB1) |
| USB | USB (on PA11/PA12) |
| CAN bus speed | `1000000` |

Choose one `Communication interface`. Flashing over a USB cable does not prevent using CAN at runtime. For CAN, match the existing bus speed.

The `PB0/PB1` selection does not apply to EBB36 GEN2 or EBB42 GEN2. Those boards use `PB12/PB13`.

For direct flashing, select `No bootloader` under `Bootloader offset`. To keep Katapult, match its `Application start offset`, for example `8KiB bootloader`. Verify the installed offset before proceeding to avoid overwriting the bootloader.

Press `Q` to exit, press `Y` to save and run `make`.

## Flash Firmware

To keep an installed Katapult bootloader, skip the direct USB procedure below and follow [Update firmware over CAN](./ebb-can.mdx#katapult).

1. Turn off the printer and disconnect toolboard VIN. Fit the `VUSB` or `USB_5V` jumper as marked on the board and connect a USB data cable to the host to power only the MCU.
2. Hold BOOT, press and release RESET, then release BOOT to enter DFU mode. Run `lsusb` and verify that only the target board reports `0483:df11`.
3. Run the following command in the Klipper directory.

```bash
make flash FLASH_DEVICE=0483:df11
```

After flashing, unplug USB, remove the USB power jumper and check the wiring before restoring normal power.

## Verify the connection

- For CAN, follow [CAN setup](./ebb-can.mdx) to find the UUID.
- For USB, reconnect the data cable and run `ls /dev/serial/by-id/`. In the toolboard MCU section, replace `canbus_uuid:` with `serial:` and the actual device path.

If the board is missing, check the data cable, jumper and power supply. Then verify the MCU, bootloader offset and interface used for the build.
