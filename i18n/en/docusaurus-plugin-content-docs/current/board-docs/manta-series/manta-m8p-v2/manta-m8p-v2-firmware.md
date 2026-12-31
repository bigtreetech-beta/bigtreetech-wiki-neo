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

Back up `printer.cfg`. Check pin assignments against your board revision and wiring. Adjust the MCU connection, axis travel and temperature sensor types in the example. Save and run `RESTART`. Before testing heating or motion, check that Klipper is ready and that the nozzle and bed temperatures are close to room temperature.

<ResourceCard
    title="Manta M8P V2.0 Klipper configuration example"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V2.0/Firmware/generic-bigtreetech-manta-m8p-V2_0.cfg"
    fileName="generic-bigtreetech-manta-m8p-V2_0.cfg"
/>

### Checks before the first homing move

1. For mechanical endstops, run `QUERY_ENDSTOPS`. Press and release each switch in turn, repeating the query while the switch is pressed and again after releasing it. Only the corresponding endstop should change from `open` to `TRIGGERED` and back. For axes that use sensorless homing, configure the virtual endstop and tune the sensitivity separately.
2. Leave room for each axis to move in both directions. Run `STEPPER_BUZZ STEPPER=stepper_x`. Check that the motor turns in the expected direction first and then returns. On a CoreXY printer, testing one XY motor at a time moves the toolhead diagonally. Repeat for the other motion motors using their respective names. On dual Z printers, check that both sides move in the same direction. Home the printer only after verifying the endstops and motor directions.
