---
sidebar_position: 10
description: Write an operating system to a Raspberry Pi compute module on a Manta board
---

# Imaging a Raspberry Pi CM4 / CM5 on a Manta Board

## Before you start

Check that your board revision supports the compute module. Use a microSD card for a Lite module or write directly to onboard storage for an eMMC module. This installs the host operating system. Flash the mainboard MCU separately.

Install [Raspberry Pi Imager](https://www.raspberrypi.com/software/) on your computer and choose a compatible [operating system image](https://www.raspberrypi.com/software/operating-systems/). For eMMC on Windows, also install [rpiboot](https://github.com/raspberrypi/usbboot/tree/master/win32).

:::warning

Writing an image erases the target drive. Back up your data and check the drive name and capacity before writing.

:::

## Connect the storage device

### Lite module (microSD)

Connect the microSD card to your computer with a card reader.

### eMMC module

1. With power disconnected, set switches 3 (`BOOT` or `RPIBOOT`) and 4 (`USBOTG`) to `ON`.
2. Connect the board to your computer with a USB Type-C data cable and power it according to its specifications.
3. Run `rpiboot` and wait for the eMMC drive to appear on your computer.

## Write the operating system

1. Open Raspberry Pi Imager and choose the operating system.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/cm-flash-1.png').default} width="65%"/>

2. If you downloaded an image, select `Use custom` and open the local image file.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/cm-flash-2.png').default} width="65%"/>

3. Select the microSD card or eMMC drive you connected, confirm the target and start writing.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/cm-flash-3.png').default} width="65%"/>

4. Wait for writing and verification to finish, then safely eject the drive.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/cm-flash-4.png').default} width="65%"/>

## Start the compute module

- **Lite**: With power disconnected, insert the system card into `SOC-Card`. The `MCU-Card` slot is for mainboard MCU updates only.
- **eMMC**: Disconnect board power and USB, then return switches 3 and 4 to `OFF`.

Power on the board and wait for the operating system to start.
