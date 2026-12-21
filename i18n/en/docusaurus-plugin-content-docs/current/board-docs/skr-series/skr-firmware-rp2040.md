---
sidebar_position: 10
description: SKR Series Firmware (RP2040)
---

# SKR Series Firmware (RP2040)

## Building the Firmware

Connect to the Klipper host over SSH and run the following commands.

```bash
cd ~/klipper
make clean
make menuconfig
```

For SKR Pico V1.0, select `RP2040` and `No bootloader`. Choose `USBSERIAL` for USB or `UART0 on GPIO0/GPIO1` for UART.

<ImageView src={require('@site/docs/board-docs/skr-series/img/skr-rp2040-make-usb.webp').default} width="80%"/>

Press `Q` to exit, press `Y` to save, then run `make`. Check that `out/klipper.uf2` was created.

## Flashing the Firmware {/* #flash-firmware */}

If you use a different computer for flashing, use SFTP to download `~/klipper/out/klipper.uf2` from the Klipper host to that computer first.

1. Disconnect board power and USB. Fit the BOOT jumper. Fit the VUSB jumper if powering the board from USB alone.
2. Connect the board to the computer with a USB data cable and press RESET. Look for the `RPI-RP2` drive.
3. Copy `klipper.uf2` to the drive. Wait for the transfer to finish and the drive to disconnect.
4. Disconnect USB, remove the BOOT jumper and set VUSB for your power source. Reconnect the host and power on the board.

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-boot.webp').default} width="60%"/>

For USB firmware, run `ls -1 /dev/serial/by-id/*` on the Klipper host. Set `serial` in `[mcu]` to the full path for your board. UART firmware uses the host hardware serial port and does not create a USB serial device.
