---
sidebar_position: 2
description: TMC5160T Plus stepper motor driver wiring and installation precautions
---

# TMC5160T Plus Hardware

## Dimensions

The diagram shows the driver without its case.

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-plus/img/tmc-5160-t-plus-dimensions.webp').default} width="50%"/>

## <span id="接口和功能" style={{scrollMarginTop: "inherit"}} />Pinout and Functions

:::warning

Disconnect the driver supply, mainboard supply and USB before wiring. Never connect or disconnect a motor or adapter while powered. Reversing HVIN polarity or supplying more than 24 V from the mainboard can destroy the driver.

:::

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-plus/img/tmc-5160-t-plus-pinout.webp').default} width="80%"/>

Orient the driver as shown, with the motor and power terminals at the top.

- **MOTOR** is on the left. Connect one motor coil to 1A and 1B and the other to 2A and 2B, following the terminal labels.
- **HVIN** is on the right. Connect the negative lead of the 8–60 V DC supply to GND on the left and the positive lead to the terminal on the right.
- **FAN** powers an always-on 24 V fan. Leave the factory heatsink in place and use active cooling above 3 A.
- **MODE** selects the communication mode. For the SPI firmware examples, remove both MODE jumpers as shown in the SPI diagram.

## <span id="接口介绍" style={{scrollMarginTop: "inherit"}} />Connecting the Mainboard

Choose the adapter that matches your mainboard socket. Both setups require a separate HVIN connection.

### <span id="使用标准驱动接口" style={{scrollMarginTop: "inherit"}} />Standard Driver Socket

On an SKR 3, align EN on the TMC Driver Adaptor with EN on the socket. Insert the adapter and use the supplied cable to connect it to the standard connector on the driver. Check the GND and 24 V positions against the diagram.

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-plus/img/tmc-5160-t-plus-skr-3.webp').default} width="85%"/>

### <span id="使用-ez-驱动接口" style={{scrollMarginTop: "inherit"}} />EZ Driver Socket

On an Octopus MAX EZ, align the EZ Driver Adaptor with the EZ socket and insert it as shown. Use the supplied ribbon cable to connect the EZ connector on the driver. Check the GND and DIAG1 orientation and verify that the socket supplies no more than 24 V.

<ImageView src={require('@site/docs/accessories-docs/tmc-driver/tmc-5160-t-plus/img/tmc-5160-t-plus-octopus-max-ez.webp').default} width="85%"/>

## Before Powering On

Check HVIN polarity and adapter orientation. Secure the motor wires. Switch on the HVIN supply first, then power on the mainboard.

[Configure Klipper or Marlin](./tmc-5160-t-plus-firmware.md)

## <span id="模型下载" style={{scrollMarginTop: "inherit"}} />Downloads and References

### User manual

<ResourceCard
    title="TMC5160T Plus V1.0 user manual"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/BIGTREETECH%20TMC5160T%20Plus%20User%20Manual.pdf"
    fileName="BIGTREETECH TMC5160T Plus User Manual.pdf"
/>

### STEP models

<ResourceCard
    title="TMC5160T Plus V1.0 3D model"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/3D/BIGTREETECH%20TMC5160T%20Plus%20V1.0-3D.step"
    fileName="BIGTREETECH TMC5160T Plus V1.0-3D.step"
/>

<ResourceCard
    title="EZ Driver Adaptor 3D model"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/3D/EZ%20Driver%20Adaptor.step"
    fileName="EZ Driver Adaptor.step"
/>

<ResourceCard
    title="TMC Driver Adaptor 3D model"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/3D/TMC%20Driver%20Adaptor.step"
    fileName="TMC Driver Adaptor.step"
/>

### Schematic

<ResourceCard
    title="TMC5160T Plus V1.0 schematic"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/Hardware/BIGTREETECH%20TMC5160T%20Plus%20V1.0-SCH.pdf"
    fileName="BIGTREETECH TMC5160T Plus V1.0-SCH.pdf"
/>
