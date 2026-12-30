---
sidebar_position: 3
description: TMC5160T Plus stepper motor driver Klipper and Marlin configuration
---

# TMC5160T Plus Firmware Configuration

These examples use the X axis on an SKR 3. Disconnect the main supply and USB before wiring. For other boards, replace the chip select and SPI pins to match your wiring.

:::warning

Select SPI on MODE. With the $0.022 \Omega$ sense resistors, set both `sense_resistor` in Klipper and `X_RSENSE` in Marlin to `0.022`. Do not leave either at `0.075`. Apply HVIN power before switching on the mainboard.

:::

## SKR 3 Pin Assignments

Disconnect power and USB. Each SPI socket on the SKR 3 needs four jumpers. Fit one horizontally per row as shown. The table lists the sockets from left to right.

<ImageView src={require('@site/docs/board-docs/skr-series/skr-3/img/skr-3-spi.webp').default} width="85%"/>

All axes share SCK (PE14), MOSI (PE13) and MISO (PE15). Set the chip select pin for each socket as follows.

| Socket | X | Y | Z | E0 | E1 |
| --- | --- | --- | --- | --- | --- |
| `cs_pin` | PD5 | PD0 | PE1 | PC6 | PD12 |

## <span id="klipper-配置文件参考" style={{scrollMarginTop: "inherit"}} />Klipper SPI Configuration

Add or update the X driver section in `printer.cfg`. For the Y axis, change `stepper_x` to `stepper_y` and set `cs_pin` to `PD0`.

```klipper_cfg title="printer.cfg"
[tmc5160 stepper_x]
cs_pin: PD5
spi_software_sclk_pin: PE14
spi_software_mosi_pin: PE13
spi_software_miso_pin: PE15
run_current: 0.80
sense_resistor: 0.022
interpolate: False
stealthchop_threshold: 0
```

`run_current` is the RMS current. The example uses 0.80 A, equivalent to 800 mA. Adjust it within the motor, driver and connector ratings. Never enter peak current. `sense_resistor` is the resistance of the sense resistor in ohms.

The TMC5160T Plus supports up to 10.6 A RMS, but Klipper limits `run_current` to 10 A in the `[tmc5160]` section. Higher values cause a configuration error.

`interpolate: False` disables internal interpolation. `stealthchop_threshold: 0` disables stealthChop and selects spreadCycle.

Save the configuration, verify power and restart Klipper. Send `DUMP_TMC STEPPER=stepper_x` in the console. Register values such as `DRV_STATUS` confirm that Klipper can read the driver status.

## <span id="marlin-配置" style={{scrollMarginTop: "inherit"}} />Marlin Configuration

SPI operation with the TMC5160 requires Marlin 2.0 or later. The steps below use Marlin 2.1.x.

1. In `Configuration.h`, check that `MOTHERBOARD` matches the board and set `X_DRIVER_TYPE` to `TMC5160`.
2. In the board pins file, verify `X_CS_PIN` is `PD5`, `TMC_SPI_SCK` is `PE14`, `TMC_SPI_MOSI` is `PE13` and `TMC_SPI_MISO` is `PE15`.
3. Enable `TMC_USE_SW_SPI` in `Configuration_adv.h`. Set `X_RSENSE` to `0.022` and configure `X_CURRENT` (mA RMS) and `X_MICROSTEPS`.
4. If you change microstepping, update the corresponding value in `DEFAULT_AXIS_STEPS_PER_UNIT` in `Configuration.h`. For example, increasing from 16 to 32 microsteps changes 80 steps/mm to 160 steps/mm.
5. Enable `TMC_DEBUG` in `Configuration_adv.h`. Compile and flash the firmware, then send `M122`. The message `Testing X connection... OK` confirms communication with the X driver.

## Troubleshooting SPI Communication

If Klipper reports `Unable to write tmc spi` or Marlin reports `All HIGH` or `All LOW`, check motor power first. Disconnect power before inspecting the module orientation and wiring. Verify the chip select pin for the socket, then check the clock and data lines.

[View the connector and power diagrams](./tmc-5160-t-plus-hardware.md)
