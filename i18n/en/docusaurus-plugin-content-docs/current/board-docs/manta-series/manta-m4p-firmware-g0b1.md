---
sidebar_position: 10
description: Build Klipper firmware for the STM32G0B1 on the Manta M4P and update it over USB or with a microSD card.
---

# Manta M4P Firmware Flashing (STM32G0B1)

Check the MCU marking first. These settings apply only to the STM32G0B1. If the chip is marked STM32G0B0, see the [M4P firmware configuration guide](./manta-m4p/manta-m4p-firmware.md) for that model.

## Build Klipper firmware

Connect to the Klipper host over SSH and run the following commands.

```bash
cd ~/klipper
make clean
make menuconfig
```

Use the following settings to keep the factory bootloader.

| Option | Setting |
| --- | --- |
| Enable extra low-level configuration options | Enabled |
| Micro-controller Architecture | STMicroelectronics STM32 |
| Processor model | STM32G0B1 |
| Bootloader offset | 8KiB bootloader |
| Clock Reference | 8 MHz crystal |
| Communication interface | USB (on PA11/PA12) |

<ImageView src={require('@site/docs/board-docs/manta-series/img/manta-m4p-make-usb.png').default} width="80%"/>

Press `Q` to exit and `Y` to save. Then build the firmware.

```bash
make
```

## Update via microSD

This method requires the factory bootloader. If it was overwritten, first restore the factory bootloader for your model and hardware revision.

1. Copy `~/klipper/out/klipper.bin` to the root of a FAT32-formatted microSD card and rename it to `firmware.bin`.
2. Shut down the host and disconnect power. Insert the card into `MCU-Card`. Leave the system card in `SOC-Card`.
3. Power on and wait for the update to finish. Shut down and disconnect power before removing the firmware card. Check that the file was renamed to `FIRMWARE.CUR`. If unchanged, check the slot, filename and bootloader.

## Update over USB (DFU)

This method requires an STM32G0B1 board that already runs Klipper and appears as a USB device. For the first flash or if the host cannot detect the board, use the microSD card method above. You only need one of the two methods.

1. Make sure printing has stopped and the heaters are off. List the USB devices on the host and identify the full path of the target board.

    ```bash
    ls /dev/serial/by-id/*
    ```

2. Open the Klipper source directory. Replace the example device path with the actual path. This example uses the single-instance service `klipper`. If the host controls several printers, stop only the service for the target board.

    ```bash
    cd ~/klipper
    sudo systemctl stop klipper
    make flash FLASH_DEVICE=/dev/serial/by-id/usb-Klipper_stm32g0b1xx_190028000D50415833323520-if00
    ```

3. Wait for the update to finish. Run `ls /dev/serial/by-id/*` again. Once the board reappears, start the service you stopped.

    ```bash
    sudo systemctl start klipper
    ```

If `dfu-util` reports an error, check the write progress and whether the device reappears. If you cannot confirm that the update succeeded, flash the board using a microSD card and check the connection.

## Verify the connection

Start the host and follow the [Manta M4P configuration guide](./manta-m4p/manta-m4p-firmware.md) for the selected interface.
