---
sidebar_position: 10
---

# Manta M5P Firmware Flashing (STM32G0B1)

Choose USB for the mainboard alone. Use USB to CAN bridge mode to connect a CAN toolboard through the mainboard.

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

   <ImageView src={require('@site/docs/board-docs/manta-series/img/manta-m5p-make-usb.png').default} width="80%"/>

2. With the board powered, hold `BOOT`, press and release `RESET`, then release `BOOT`.
3. Run `lsusb` on the host. Verify that the target board is the only device listed as `0483:df11`, then run the following command in `~/klipper`.

   ```bash
   make flash FLASH_DEVICE=0483:df11
   ```

4. Once flashing finishes, press `RESET` to restart the MCU.

## Verify the connection

Start the host and follow the [Manta M5P configuration guide](./manta-m5p/manta-m5p-firmware.md) for the selected interface.
