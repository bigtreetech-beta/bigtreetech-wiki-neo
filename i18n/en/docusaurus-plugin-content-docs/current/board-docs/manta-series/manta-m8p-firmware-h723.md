---
sidebar_position: 10
---

# Manta M8P V2 Firmware Flashing (STM32H723)

These settings apply to M8P V2.0. Do not use M8P V1 firmware.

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
| Processor model | STM32H723 |
| Bootloader offset | 128KiB bootloader |
| Clock Reference | 25 MHz crystal |
| Communication interface | USB (on PA11/PA12) |

For CAN bridging, change `Communication interface` to `USB to CAN bus bridge (USB on PA11/PA12)` and set `CAN bus interface` to `CAN bus (on PD0/PD1)`. Use the same CAN speed on all nodes, for example `1000000` bit/s.

Press `Q` to exit and `Y` to save. Then build the firmware.

```bash
make
```

## Update via microSD

This method requires the factory bootloader. If it was overwritten, first restore the factory bootloader for your model and hardware revision.

1. Copy `~/klipper/out/klipper.bin` to the root of a microSD card and rename it `firmware.bin`.
2. Shut down the host and disconnect power. Insert the card into `MCU-Card`. Leave the system card in `SOC-Card`.
3. Power on and wait for the update to finish. Shut down and disconnect power before removing the firmware card. Check that the file was renamed to `FIRMWARE.CUR`. If unchanged, check the slot, filename and bootloader.

## Direct DFU flashing (optional)

:::warning

This procedure overwrites the factory bootloader. MCU-Card updates will require restoring the factory bootloader for your board revision. Use the microSD procedure above to keep that capability.

:::

1. Run `make clean` and `make menuconfig` again. Set `Bootloader offset` to `No bootloader`, save and run `make`. The example below uses USB communication.

   <ImageView src={require('@site/docs/board-docs/manta-series/img/manta-h723-make-usb.png').default} width="80%"/>

2. With the board powered, hold `BOOT`, press and release `RESET`, then release `BOOT`.
3. Run `lsusb` on the host. Verify that the target board is the only device listed as `0483:df11`, then run the following command in `~/klipper`.

   ```bash
   make flash FLASH_DEVICE=0483:df11
   ```

4. Once flashing finishes, press `RESET` to restart the MCU.

## Verify the connection

Start the host and follow the [Manta M8P V2 configuration guide](./manta-m8p-v2/manta-m8p-v2-firmware.md) for the selected interface.
