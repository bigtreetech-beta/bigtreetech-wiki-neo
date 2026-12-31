---
sidebar_position: 3
description: Klipper pin assignments and startup checks for EBB SB2209 CAN (RP2040)
---

# EBB SB2209 CAN (RP2040) Firmware

## Flash Klipper firmware

Follow the [RP2040 firmware guide](../ebb-firmware-rp2040.md). CAN uses RX `gpio4` and TX `gpio5`. Do not use firmware or configurations for STM32G0B1 or SB2209 USB boards.

## Connect the toolboard

Configure `[mcu EBBCan]` in `printer.cfg`. Choose either CAN or USB and replace the example UUID or serial path with the actual value.

- CAN: Follow [CAN setup](../ebb-can.mdx) to configure `can0` and find the toolboard UUID.
- USB: Run `ls /dev/serial/by-id/` and replace the `canbus_uuid:` line below with `serial: /dev/serial/by-id/...`.

```klipper_cfg
[mcu EBBCan]
canbus_uuid: 11aa22bb33cc
```

## Klipper configuration reference

The examples below show pin assignments. Merge settings into existing sections without duplicating section names. Keep your printer's extruder gearing, nozzle diameter, temperature control and temperature limits. Set `run_current` for your motor and verify its direction.

The thermistor example is for an EPCOS 100K B57560G104F only. For another sensor, follow the hardware page and the instructions below before starting Klipper.

```klipper_cfg
[temperature_sensor EBB_NTC]
sensor_type: Generic 3950
sensor_pin: EBBCan:gpio28

[adxl345]
cs_pin: EBBCan:gpio1
spi_software_sclk_pin: EBBCan:gpio2
spi_software_mosi_pin: EBBCan:gpio0
spi_software_miso_pin: EBBCan:gpio3
axes_map: z,-y,x

[extruder]
step_pin: EBBCan:gpio18
dir_pin: !EBBCan:gpio19
enable_pin: !EBBCan:gpio17
heater_pin: EBBCan:gpio7
sensor_type: EPCOS 100K B57560G104F
sensor_pin: EBBCan:gpio27
pullup_resistor: 4700

[fan]
pin: EBBCan:gpio13

[heater_fan hotend_fan]
pin: EBBCan:gpio14
heater: extruder
heater_temp: 50.0

[tmc2209 extruder]
uart_pin: EBBCan:gpio20
run_current: 0.650
```

<ResourceCard
    title="EBB SB2209 CAN (RP2040) V1.0 Klipper configuration example"
    fileUrl="https://github.com/bigtreetech/EBB/blob/master/EBB%20SB2209%20CAN%20%28RP2040%29/sample-bigtreetech-ebb-sb-rp2040-canbus-v1.0.cfg"
    fileName="sample-bigtreetech-ebb-sb-rp2040-canbus-v1.0.cfg"
/>

### Temperature sensor

For a direct connection to TH0, use `gpio27` and `pullup_resistor: 4700`. Do not reuse the SB2209 USB pin or pull-up settings. Set `sensor_type` to match your sensor. For a PT1000, use `sensor_type: PT1000`.

For MAX31865, remove the TH0 `sensor_type`, `sensor_pin` and `pullup_resistor` settings. Use the following parameters in `[extruder]` for a two-wire PT100. For other probes, change all three `rtd_` settings according to the [switch table](./ebb-2209-rp2040-hardware.md#max31865).

```klipper_cfg
sensor_type: MAX31865
sensor_pin: EBBCan:gpio9
spi_software_sclk_pin: EBBCan:gpio10
spi_software_mosi_pin: EBBCan:gpio8
spi_software_miso_pin: EBBCan:gpio11
rtd_nominal_r: 100
rtd_reference_r: 430
rtd_num_of_wires: 2
```

### Optional peripherals

Enable only installed peripherals. For BLTouch, set `sensor_pin` and `control_pin` in `[bltouch]`. Set and calibrate `z_offset` for the installation. Verify probe triggering before use.

| Function | Pin |
| --- | --- |
| BLTouch `sensor_pin` | `^EBBCan:gpio21` |
| BLTouch `control_pin` | `EBBCan:gpio22` |
| NeoPixel | `EBBCan:gpio16` |
| Proximity switch | `^EBBCan:gpio6` |
| 4-wire fan PWM | `EBBCan:gpio15` |
| Tachometer | `EBBCan:gpio12` |

To measure resonance, set `accel_chip: adxl345` and a safe `probe_points` location within the build area in `[resonance_tester]`. If other accelerometers are installed, give them distinct names and select the sensor to use.

## First power-up checks

1. Save the configuration and run `FIRMWARE_RESTART`. Check that the board connects and the temperature is stable near room temperature. Do not heat if the reading is abnormal.
2. Check the fans and sensors individually. Run `ACCELEROMETER_QUERY` to check the ADXL345 and adjust `axes_map` for the mounting orientation.
3. Verify the heater pin and thermal limits, then supervise the first heat-up. Cut power immediately if the hotend heats without a command.
