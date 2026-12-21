---
sidebar_position: 10
description: Octopus Series Firmware (STM32F446 / STM32F429)
---

# Octopus Series Firmware (STM32F446 / STM32F429)

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## Building the Firmware

These steps preserve the factory bootloader. If you installed Katapult, use its configured offset and update method.

Connect to the Klipper host over SSH and run the following commands.

```bash
cd ~/klipper
make clean
make menuconfig
```

Enable `Enable extra low-level configuration options` and match the settings to the marking on the MCU.

These settings apply only to standard Octopus and Octopus Pro V1.0 / V1.0.1 boards with an STM32F446 or STM32F429.

| Option | STM32F446 | STM32F429 |
| --- | --- | --- |
| Micro-controller Architecture | STMicroelectronics STM32 | STMicroelectronics STM32 |
| Processor model | STM32F446 | STM32F429 |
| Bootloader offset | 32KiB bootloader | 32KiB bootloader |
| Clock Reference | 12 MHz crystal | 8 MHz crystal |

- For a USB serial connection, select `USB (on PA11/PA12)`.
- To bridge a CAN toolboard over USB, select `USB to CAN bus bridge` with USB on `PA11/PA12` and CAN on `PD0/PD1`. Set a new bus to `1000000` or match every node on an existing bus.

Press `Q` to exit, press `Y` to save, then run `make`.

## Flashing the Firmware {/* #flash-firmware */}

<Tabs groupId="octopus-f446-flash-method">
    <TabItem value="microsd" label="microSD card" default>

        If the card reader is connected to a different computer, use SFTP to download `~/klipper/out/klipper.bin` from the Klipper host to that computer first.

        1. Copy `klipper.bin` to the root of a FAT32 microSD card. Rename it to `firmware.bin` and check that the extension appears only once.
        2. Power off the board, insert the card and leave BOOT open or released. Power on and wait for the update to finish.
        3. Power off and remove the card. Check for `FIRMWARE.CUR`. If the name is unchanged, check the card format, file name and bootloader offset.

    </TabItem>
    <TabItem value="usb-dfu" label="USB DFU">

        For a USB update with the factory bootloader, keep the offset listed above. With power off, disconnect the heaters and set the USB power jumper as marked on the board. If the board has a BOOT jumper, fit it, connect USB and reset the board. For a BOOT button, connect USB, hold BOOT, press RESET and release BOOT.

        Run `lsusb`. Only proceed if the target board is the only device listed as `0483:df11`. In the same Klipper directory, run the following command.

        ```bash
        make flash FLASH_DEVICE=0483:df11
        ```

        After flashing, disconnect USB, remove the BOOT jumper if fitted and restore the power jumper. Verify the configuration before reconnecting loads.

    </TabItem>
</Tabs>

## Verify the connection

- USB serial firmware: Run `ls -1 /dev/serial/by-id/*` on the Klipper host. Set `serial` in `[mcu]` to the full path for your board.
- CAN bridge firmware: Connect and terminate the CAN bus. Follow [CAN setup](../ebb-series/ebb-can.mdx#can0) to configure `can0` and `txqueuelen 1024`. Find the mainboard UUID and set `canbus_uuid` in `[mcu]`. Omit `serial`.
