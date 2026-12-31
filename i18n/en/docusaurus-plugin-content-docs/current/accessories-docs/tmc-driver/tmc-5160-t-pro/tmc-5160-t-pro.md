---
sidebar_position: 1
description: TMC5160T Pro stepper motor driver specifications and installation
---

# TMC5160T Pro

<PurchaseCard
    product="TMC5160T Pro"
    store="biqu"
    href="https://biqu.equipment/products/tmc5160-pro-v1-0"
/>

<div class="div-table">

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-pro/img/tmc-5160-t-pro-title.webp').default} width="35%" class="right-image"/>

## Product Overview

The TMC5160T Pro uses external power MOSFETs. STEP and DIR control motion, while SPI sets the motor current and microstep resolution. The installation instructions below cover the TMC5160T Pro V1.0.

</div>

## Specifications

| Parameter | TMC5160T Pro V1.0 |
| --- | --- |
| Driver IC | TMC5160-TA |
| Motor supply voltage | VM 8–56 V DC |
| RMS current | 3.1 A |
| Peak current | 4.4 A |
| Sense resistance | $0.075 \Omega$ |
| Maximum microsteps per full step | 256 |
| Operating mode | SPI |
| Dimensions | $20.4 \times 15.3 \times 23.2\,\mathrm{mm}$ |
| MOSFET model | JMSL0615AUD |

:::warning

Check the model printed on the module. The VM input range is 8–56 V DC for the TMC5160T Pro V1.0 and 8–24 V DC for the standard TMC5160T. Stay within the mainboard voltage limits. The driver socket is rated for a maximum of 3 A. Observe both the socket and motor ratings when setting current.

:::

## <span id="尺寸" style={{scrollMarginTop: "inherit"}} />Dimensions

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-pro/img/tmc-5160-t-pro-dimensions.webp').default} width="50%"/>

## <span id="接口示意图" style={{scrollMarginTop: "inherit"}} />Pinout

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-pro/img/tmc-5160-t-pro-pinout.webp').default} width="60%"/>

The two columns start at EN and VM respectively. For SPI, connect mainboard MOSI to SDI, MISO to SDO and SCK to SCK. Connect CSN to the chip select pin for the corresponding axis.

| Pin | J1 control signals | J2 power and motor |
| --- | --- | --- |
| 1 | EN Enable | VM Motor supply |
| 2 | SDI / CFG1 (MOSI) | GND |
| 3 | SCK / CFG2 | A2 |
| 4 | CSN / CFG3 | A1 |
| 5 | SDO / CFG0 (MISO) | B2 |
| 6 | CLK External clock | B1 |
| 7 | STEP Step pulse | VIO Logic supply |
| 8 | DIR Direction | GND |

DIAG0 and DIAG1 at the top are diagnostic pins. ENCA and ENCB are the encoder A and B inputs. ENCN is the index input.

## Installation Precautions

:::warning

Disconnect the main supply and USB before installing or removing the driver. Never connect or disconnect a driver or motor while powered.

:::

The red box marks the square EN pad. Align EN with EN on the mainboard socket and check VM and GND before inserting the driver. The heatsink alone does not identify the correct orientation.

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-pro/img/tmc-5160-t-pro-orientation.webp').default} width="40%"/>

## Sense Resistors

:::warning

The red boxes mark the factory $0.075 \Omega$ sense resistors. Keep the original resistors in place. The module size limits the minimum resistance to $0.066 \Omega$.

:::

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-pro/img/tmc-5160-t-pro-sense-resistors.webp').default} width="40%"/>

## Software Configuration

### SKR 3 Pin Assignments

Disconnect power and USB. Each SPI socket on the SKR 3 needs four jumpers. Fit one horizontally per row as shown. The table lists the sockets from left to right.

<ImageView src={require('@site/docs/board-docs/skr-series/skr-3/img/skr-3-spi.webp').default} width="85%"/>

All axes share SCK (PE14), MOSI (PE13) and MISO (PE15). Set the chip select pin for each socket as follows.

| Socket | X | Y | Z | E0 | E1 |
| --- | --- | --- | --- | --- | --- |
| `cs_pin` | PD5 | PD0 | PE1 | PC6 | PD12 |

### <span id="klipper-spi-配置" style={{scrollMarginTop: "inherit"}} />Klipper SPI Configuration

Add or update the X driver section in `printer.cfg`. For the Y axis, change `stepper_x` to `stepper_y` and set `cs_pin` to `PD0`.

```klipper_cfg title="printer.cfg"
[tmc5160 stepper_x]
cs_pin: PD5
spi_software_sclk_pin: PE14
spi_software_mosi_pin: PE13
spi_software_miso_pin: PE15
run_current: 0.80
sense_resistor: 0.075
interpolate: False
stealthchop_threshold: 0
```

`run_current` is the RMS current. The example uses 0.80 A, equivalent to 800 mA. Adjust it within the motor, driver and connector ratings. Never enter peak current. `sense_resistor` is the resistance of the sense resistor in ohms.

`interpolate: False` disables internal interpolation. `stealthchop_threshold: 0` disables stealthChop and selects spreadCycle.

Save the configuration, verify power and restart Klipper. Send `DUMP_TMC STEPPER=stepper_x` in the console. Register values such as `DRV_STATUS` confirm that Klipper can read the driver status.

### Marlin Configuration

SPI operation with the TMC5160 requires Marlin 2.0 or later. The steps below use Marlin 2.1.x.

1. In `Configuration.h`, check that `MOTHERBOARD` matches the board and set `X_DRIVER_TYPE` to `TMC5160`.
2. In the board pins file, verify `X_CS_PIN` is `PD5`, `TMC_SPI_SCK` is `PE14`, `TMC_SPI_MOSI` is `PE13` and `TMC_SPI_MISO` is `PE15`.
3. Enable `TMC_USE_SW_SPI` in `Configuration_adv.h`. Set `X_RSENSE` to `0.075` and configure `X_CURRENT` (mA RMS) and `X_MICROSTEPS`.
4. If you change microstepping, update the corresponding value in `DEFAULT_AXIS_STEPS_PER_UNIT` in `Configuration.h`. For example, increasing from 16 to 32 microsteps changes 80 steps/mm to 160 steps/mm.
5. Enable `TMC_DEBUG` in `Configuration_adv.h`. Compile and flash the firmware, then send `M122`. The message `Testing X connection... OK` confirms communication with the X driver.

### Troubleshooting SPI Communication

If Klipper reports `Unable to write tmc spi` or Marlin reports `All HIGH` or `All LOW`, check motor power first. Disconnect power before inspecting the module orientation and wiring. Verify the chip select pin for the socket, then check the clock and data lines.

## Downloads and References

<ResourceCard
    title="TMC5160T Pro V1.0 user manual"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160(T)%20Pro%20V1.1/TMC5160T%20Pro%20V1.0%20User%20Manual.pdf"
    fileName="TMC5160T Pro V1.0 User Manual.pdf"
/>

<ResourceCard
    title="TMC5160T Pro schematic"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160(T)%20Pro%20V1.1/Hardware/BIGTREETECH%20TMC5160T_Pro-SCH.pdf"
    fileName="BIGTREETECH TMC5160T_Pro-SCH.pdf"
/>

<ResourceCard
    title="TMC5160 Pro V1.1 3D model (V1.1 mechanical reference only)"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160(T)%20Pro%20V1.1/3D/TMC5160_Pro%20V1.1.step"
    fileName="TMC5160_Pro V1.1.step"
/>
