---
sidebar_position: 3
description: Build and flash LIS2DW firmware and configure the USB serial port and resonance test settings
---

# LIS2DW Firmware Configuration

## Build Klipper Firmware

Connect to the host over SSH. If you also use this directory to build mainboard firmware, back up your existing `.config` file first.

```bash
cd ~/klipper
make clean
make menuconfig
```

Select `Enable extra low-level configuration options`, then choose RP2040, `No bootloader`, `GENERIC_03H with CLKDIV 4` and `USBSERIAL`.

<ImageView src={require('@site/docs/accessories-docs/sensor/lis2dw/img/lis2dw-firmware-config.png').default} width="80%"/>

Press `Q` to exit and `Y` to save, then run `make`.

## Flash the Firmware

1. Disconnect the USB cable from the module. Hold BOOT while connecting the module to the host, then release BOOT.
2. Run `lsusb` and confirm that only the target module appears as `2e8a:0003`.
3. Run the following command in the Klipper directory to flash the firmware.

```bash
make flash FLASH_DEVICE=2e8a:0003
```

Wait for the module to restart. Run the following command and record the full path of the new serial device.

```bash
ls -1 /dev/serial/by-id/*
```

## Configure Klipper

Merge the following settings into `printer.cfg`. Update any existing sections with the same names in place.

```klipper_cfg title="printer.cfg"
[mcu btt_lis2dw]
serial: /dev/serial/by-id/usb-Klipper_rp2040_btt_acc-if00

[lis2dw]
cs_pin: btt_lis2dw:gpio9
spi_software_sclk_pin: btt_lis2dw:gpio10
spi_software_mosi_pin: btt_lis2dw:gpio11
spi_software_miso_pin: btt_lis2dw:gpio8
axes_map: -y,x,-z

[resonance_tester]
probe_points: 100, 100, 20
accel_chip: lis2dw
```

Check these settings before saving.

- Replace `serial` with the full device path you recorded in the previous step.
- For `axes_map`, list the sensor axes corresponding to the positive X, Y and Z directions of the printer, in that order. Prefix an axis with `-` if its direction is reversed. Check the mapping again whenever you remount the module.
- Set `probe_points` to reachable nozzle coordinates (X, Y, Z) in mm. Choose a point near the center of the print area with enough clearance between the nozzle and the bed.

Save the configuration and run `RESTART`. Keep the module still and run `ACCELEROMETER_QUERY` in the Klipper console. Confirm that you get acceleration readings for all three axes before measuring resonances.
