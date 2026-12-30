---
sidebar_position: 3
description: Manta M4P firmware configuration
---

# Manta M4P Firmware Configuration

## Preparation

1. Turn off the power before installing the compute module. For a CM4, follow [CM4 imaging and peripheral setup](../manta-core-image-rpi.md) to write the image and enable SSH. For a CB1, follow [CB1 imaging and network setup](../../iot-series/iot-cb1/iot-cb1-firmware.md).
2. Connect to the host over SSH. If any components are missing, see the [Klipper installation guide](https://www.klipper3d.org/Installation.html). In the [KIAUH](https://github.com/dw-0/kiauh) `Install` menu, install Klipper, then Moonraker, then one web interface (Mainsail or Fluidd). For one printer, install one instance each of Klipper and Moonraker. Skip any components already installed.
3. Check the marking on the mainboard MCU and select the firmware for that chip.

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

1. Open Mainsail or Fluidd in a browser and go to the configuration files. If you already have a `printer.cfg`, download a backup first.
2. For a new installation, download the [generic configuration](https://github.com/bigtreetech/Manta-M4P/blob/master/Firmware/Klipper/generic-bigtreetech-manta-m4p.cfg) or the [Voron 0 configuration](https://github.com/bigtreetech/Manta-M4P/blob/master/Firmware/Klipper/generic-bigtreetech-manta-m4p-voron0.cfg). Upload it to the configuration directory and name it `printer.cfg`. If you already have a working configuration, merge only the settings you need.

    If the original configuration includes `[include mainsail.cfg]` or `[include fluidd.cfg]`, keep that line in the new configuration and check that the referenced file is still in the configuration directory.
3. Set `serial:` in `[mcu]` to the USB path you found above. Check the pins against your wiring and set the axis travel limits and temperature sensor types for your printer.
4. If you use the Voron 0 configuration, complete the four settings below. Remove the leading `#` from each line you use. Enable only one `run_current` line per motor and set the RMS current in amps for that motor model.

    | Section | Setting | Hardware |
    | --- | --- | --- |
    | `[tmc2209 stepper_z]` | `run_current` | Z-axis motor |
    | `[tmc2209 extruder]` | `run_current` | Extruder motor |
    | `[extruder]` | `sensor_type` | Hotend temperature sensor model |
    | `[heater_bed]` | `sensor_type` | Bed temperature sensor model |

    Check `full_steps_per_rotation` in `[extruder]` against the step angle of the extruder motor. For a 1.8-degree motor, you can leave the line commented out to use the default of `200`. For a 0.9-degree motor, remove the leading `#` and change the line to `full_steps_per_rotation: 400`.

5. Save and run `RESTART`. Before testing heating or motion, check that Klipper is ready and that the nozzle and bed temperatures are close to room temperature.

### Checks before the first homing move

1. For mechanical endstops, run `QUERY_ENDSTOPS`. Press and release each switch in turn, repeating the query while the switch is pressed and again after releasing it. Only the corresponding endstop should change from `open` to `TRIGGERED` and back. For axes that use sensorless homing, configure the virtual endstop and tune the sensitivity separately.
2. Leave room for each axis to move in both directions. Run `STEPPER_BUZZ STEPPER=stepper_x`. Check that the motor turns in the expected direction first and then returns. On a CoreXY printer, testing one XY motor at a time moves the toolhead diagonally. Repeat for the other motion motors using their respective names. On dual Z printers, check that both sides move in the same direction. Home the printer only after verifying the endstops and motor directions.

### ADXL345

Connect the sensor to the SPI port on the M4P as shown in the [wiring diagram](./manta-m4p-hardware.md#adxl345). Add or update the following section in `printer.cfg`.

```klipper_cfg title="printer.cfg"
[adxl345]
cs_pin: PD9
spi_bus: spi1
```

Save the file and run `RESTART`, then run `ACCELEROMETER_QUERY`. The command should return acceleration readings for all three axes.
