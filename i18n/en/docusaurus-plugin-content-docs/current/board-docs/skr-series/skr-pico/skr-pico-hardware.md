---
sidebar_position: 2
description: SKR Pico Hardware
---

# SKR Pico Hardware

:::warning[Disconnect power before wiring]

Disconnect all power sources and USB before changing motors, drivers or jumpers. Check polarity and port voltages before powering on.

:::

## Dimensions {/* #appearance-dimensions */}

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-size.webp').default} width="80%"/>

## Pinout

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-pinout.webp').default} width="100%"/>

## Status LEDs

| LED | Function |
| --- | --- |
| LED6 | Power |
| LED4 / LED5 | Bed / hotend heater output |
| LED1 - LED3 | Fan outputs |
| LED7 | Programmable RGB LED |

## Hardware configuration {/* #hardware-feature-configuration */}

### TMC2209 sensorless homing {/* #tmc-2209-sensorless */}

For sensorless homing, fit the jumper and disconnect the mechanical endstop for that axis. To restore a mechanical endstop, remove the jumper and update the firmware configuration.

Active fan cooling is recommended at driver currents of 0.8 A or higher. When refitting the heatsink, check that the thermal pad sits flush and no components are shorted.

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-sensorless-homing.webp').default} width="65%"/>

### NeoPixel

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-neopixel.webp').default} width="65%"/>

### BLTouch

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-bltouch.webp').default} width="65%"/>

### Proximity switch

Set the NPN or PNP jumper to match the sensor output.

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-proximity-sensor.webp').default} width="65%"/>

### USB connection

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-raspberry-pi-usb.webp').default} width="65%"/>

### UART connection

Cross TX and RX and connect the grounds.

<ImageView src={require('@site/docs/board-docs/skr-series/skr-pico/img/skr-pico-raspberry-pi-uart.webp').default} width="65%"/>
