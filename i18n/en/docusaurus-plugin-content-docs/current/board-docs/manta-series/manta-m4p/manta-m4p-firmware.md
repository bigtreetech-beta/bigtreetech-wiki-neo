---
sidebar_position: 3
description: Manta M4P firmware configuration
---

# Manta M4P Firmware Configuration

## Preparation

1. Install the compute module and follow the imaging instructions for your model. See [Raspberry Pi CM4 / CM5 imaging](../manta-core-image-rpi.md) or [CB1 imaging and network setup](../../iot-series/iot-cb1/iot-cb1-firmware.md).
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

### ADXL345

Connect the sensor to the SPI port on the M4P as shown in the [wiring diagram](./manta-m4p-hardware.md#adxl345). Add or update the following section in `printer.cfg`.

```klipper_cfg title="printer.cfg"
[adxl345]
cs_pin: PD9
spi_bus: spi1
```

Save the file and run `RESTART`, then run `ACCELEROMETER_QUERY`. The command should return acceleration readings for all three axes.
