---
sidebar_position: 3
description: Manta M8P V2 firmware configuration
---

# Manta M8P V2 Firmware Configuration

## Preparation

1. Install the compute module and follow the imaging instructions for your model. See [Raspberry Pi CM4 / CM5 imaging](../manta-core-image-rpi.md) or [CB1 imaging and network setup](../../iot-series/iot-cb1/iot-cb1-firmware.md).
2. Install Klipper on the host, then follow the [Manta M8P V2 flashing guide](../manta-m8p-firmware-h723.md) to build and flash the MCU firmware.

## Configure the mainboard connection

### USB

Run this command on the host. Set `serial:` in the `[mcu]` section of `printer.cfg` to the full device path for the mainboard.

```bash
ls /dev/serial/by-id/*
```

If the board is missing, check that the MCU has started and the firmware was built for USB communication.

### USB to CAN bridge

In bridge mode the board does not appear in `/dev/serial/by-id/`. Connect at least one other working CAN node and fit a 120 ohm termination resistor at each end of the bus.

Follow the [Klipper CAN guide](https://www.klipper3d.org/CANBUS.html) to configure `can0` on the host. Check that it is up, then query uninitialized nodes on first connection.

```bash
ip link show can0
~/klippy-env/bin/python ~/klipper/scripts/canbus_query.py can0
```

The query lists only uninitialized nodes. If it returns multiple UUIDs, check each device against your records, including any known toolboard UUIDs. Do not identify the mainboard by its position in the list.

Remove `serial:` from `[mcu]` and set `canbus_uuid:` to the verified mainboard UUID.

## Klipper configuration examples

Back up `printer.cfg`. Check pin assignments against your board revision and wiring. Adjust the MCU connection, axis travel and temperature sensor types in the example. Save and run `RESTART`. Verify that Klipper is ready and the sensors read room temperature before testing heaters or motion.

[generic-bigtreetech-manta-m8p-V2_0.cfg](https://github.com/bigtreetech/Manta-M8P/blob/master/V2.0/Firmware/generic-bigtreetech-manta-m8p-V2_0.cfg)
