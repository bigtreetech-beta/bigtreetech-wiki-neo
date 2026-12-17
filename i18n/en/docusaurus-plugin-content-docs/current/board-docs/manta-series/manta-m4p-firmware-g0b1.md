---
sidebar_position: 10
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

Use these settings for a microSD update with the factory bootloader.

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

1. Copy `~/klipper/out/klipper.bin` to the root of a microSD card and rename it `firmware.bin`.
2. Shut down the host and disconnect power. Insert the card into `MCU-Card`. Leave the system card in `SOC-Card`.
3. Power on and wait for the update to finish. Shut down and disconnect power before removing the firmware card. Check that the file was renamed to `FIRMWARE.CUR`. If unchanged, check the slot, filename and bootloader.

## Verify the connection

Start the host and follow the [Manta M4P configuration guide](./manta-m4p/manta-m4p-firmware.md) for the selected interface.
