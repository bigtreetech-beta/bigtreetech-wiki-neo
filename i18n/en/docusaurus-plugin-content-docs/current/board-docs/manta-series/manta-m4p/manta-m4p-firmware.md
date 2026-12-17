---
sidebar_position: 3
description: Manta M4P firmware configuration
---

# Manta M4P Firmware Configuration

## Preparation

1. Install the compute module and write its operating system. For a Raspberry Pi CM4 or CM5, see [Compute module imaging](../manta-core-image-rpi.md).
2. Install Klipper on the host and check the MCU marking on the board.

- **STM32G0B1**: Follow the [Manta M4P flashing guide](../manta-m4p-firmware-g0b1.md) to build and flash the firmware.
- **STM32G0B0**: In `make menuconfig`, set `Processor model` to `STM32G0B0`. Verify the bootloader offset and crystal frequency for your board revision before flashing. Do not flash STM32G0B1 firmware.

## Configure the mainboard connection

### USB

Run this command on the host. Set `serial:` in the `[mcu]` section of `printer.cfg` to the full device path for the mainboard.

```bash
ls /dev/serial/by-id/*
```

If the board is missing, check that the MCU has started and the firmware was built for USB communication.

## Klipper configuration examples

Back up `printer.cfg`. Check pin assignments against your board revision and wiring. Adjust the MCU connection, axis travel and temperature sensor types in the example. Save and run `RESTART`. Verify that Klipper is ready and the sensors read room temperature before testing heaters or motion.

[generic-bigtreetech-manta-m4p.cfg](https://github.com/bigtreetech/Manta-M4P/blob/master/Firmware/Klipper/generic-bigtreetech-manta-m4p.cfg)

[generic-bigtreetech-manta-m4p-voron0.cfg](https://github.com/bigtreetech/Manta-M4P/blob/master/Firmware/Klipper/generic-bigtreetech-manta-m4p-voron0.cfg)
