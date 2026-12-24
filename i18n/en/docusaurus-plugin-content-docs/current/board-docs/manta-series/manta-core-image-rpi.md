---
sidebar_position: 10
description: Write an operating system to a Raspberry Pi compute module on a Manta board
---

# Imaging a Raspberry Pi CM4 / CM5 on a Manta Board

## Before you start

Check that your board revision supports the compute module. Use a microSD card for a Lite module or write directly to onboard storage for an eMMC module. This installs the host operating system. Flash the mainboard MCU separately.

Install [Raspberry Pi Imager](https://www.raspberrypi.com/software/) on your computer and choose a compatible [operating system image](https://www.raspberrypi.com/software/operating-systems/).

:::warning

Writing an image erases the target drive. Back up your data and check the drive name and capacity before writing.

:::

## Connect the storage device

### Lite module (microSD)

Connect the microSD card to your computer with a card reader.

### eMMC module

Before connecting the board, choose one of the following methods to prepare your computer.

- **Built-in Imager support**: In Raspberry Pi Imager, press `Ctrl + Alt + S` on Windows or Linux, or `Cmd + Option + S` on macOS. Under `Advanced Features`, turn on `Enable Rpiboot/Fastboot Support` and click `Apply`.
- **Standalone tool**: If Imager does not offer this option, install [rpiboot](https://github.com/raspberrypi/usbboot/tree/master/win32) on Windows. On Linux or macOS, follow the [usbboot build instructions](https://github.com/raspberrypi/usbboot#building) to install `rpiboot`.

1. With power disconnected, set switches 3 (`BOOT` or `RPIBOOT`) and 4 (`USBOTG`) to `ON`.
2. Connect the board to your computer with a USB Type-C data cable and power it according to its specifications.
3. If you enabled built-in support, wait for Imager to detect the compute module. If you use the standalone tool, launch `rpiboot - Mass Storage Gadget` on Windows, run `sudo rpiboot` on Linux, or run `rpiboot -d mass-storage-gadget64` on macOS. Wait for the eMMC drive to appear on your computer.

## Write the operating system

1. Open Raspberry Pi Imager and choose the operating system.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/cm-flash-1.png').default} width="65%"/>

2. If you downloaded an image, select `Use custom` and open the local image file.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/cm-flash-2.png').default} width="65%"/>

3. Select the microSD card or eMMC you connected. For Raspberry Pi OS, set the hostname, username and password, enable SSH and select an authentication method before writing the image. For Wi-Fi, enter the network name and password. If a custom image lacks these options, follow its instructions to configure networking and SSH. Check the target drive before you start writing.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/cm-flash-3.png').default} width="65%"/>

4. Wait for writing and verification to finish, then safely eject the drive.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/cm-flash-4.png').default} width="65%"/>

## Start the compute module

- **Lite**: With power disconnected, insert the system card into `SOC-Card`. The `MCU-Card` slot is for mainboard MCU updates only.
- **eMMC**: Disconnect board power and USB, then return switches 3 and 4 to `OFF`.

Power on the board and wait for the system to start. For a wired connection, plug the Ethernet cable into the board.

### Connect over SSH

Find the compute module's IP address in your router's device list. Open a terminal on a computer on the same local network. Use the username you set when writing the image and the module's actual IP address. For example, if the username is `maker` and the address is `192.168.1.50`, run this command.

```bash
ssh maker@192.168.1.50
```

Verify the host fingerprint on the first connection, then sign in with your password or key. If the connection is refused, check that SSH is enabled.

## CM4 Peripheral Setup

These settings apply to a CM4 running Raspberry Pi OS on a Manta M4P, M5P or M8P. Configure only the devices you have connected.

Back up `/boot/firmware/config.txt` first. On older systems, the file may be at `/boot/config.txt`. Save your changes and reboot the CM4.

### USB 2.0 Hub

Run `lsusb` on the CM4. If it lists the USB devices connected to the board, no changes are needed.

If no USB devices appear, shut down the CM4, disconnect power and check that DIP switch 4 (`USBOTG`) is back in the `OFF` position. After restarting, check the `[cm4]` section of `config.txt`. Raspberry Pi OS enables USB host mode by default with these settings.

```ini title="config.txt"
[cm4]
otg_mode=1
```

If the CM4 already uses `dtoverlay=dwc2,dr_mode=host`, do not also enable `otg_mode=1` for the CM4. Leave the `[cm5]` section unchanged.

### DSI1 Display

With power disconnected, connect the display to the DSI port on the board. For the touchscreens listed below, comment out `display_auto_detect=1`, keep `dtoverlay=vc4-kms-v3d` enabled and add only the line for your display to the `[all]` section.

| Display model | Setting |
| --- | --- |
| Raspberry Pi Touch Display (first generation, 7-inch) | `dtoverlay=vc4-kms-dsi-7inch` |
| Raspberry Pi Touch Display 2 (5-inch) | `dtoverlay=vc4-kms-dsi-ili9881-5inch` |
| Raspberry Pi Touch Display 2 (7-inch) | `dtoverlay=vc4-kms-dsi-ili9881-7inch` |

### CSI1 Camera

With power disconnected, connect the camera to the CSI port on the board. Comment out `camera_auto_detect=1` and add the line for your camera to the `[all]` section.

| Camera model | Setting |
| --- | --- |
| Raspberry Pi Camera Module 2 | `dtoverlay=imx219` |
| Raspberry Pi Camera Module 3 | `dtoverlay=imx708` |

After rebooting, run `rpicam-hello --list-cameras` and check that the list includes your camera sensor model.
