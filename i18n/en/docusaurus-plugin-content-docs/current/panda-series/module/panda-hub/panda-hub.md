# Panda Hub

<PurchaseCard
    product="Panda Hub"
    store="biqu"
    href="https://biqu.equipment/products/bigtreetech-panda-hub-dual-usb?variant=42173373317218"
/>

<div class="div-table">

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Title.webp').default} width="40%" class="right-image"/>

## Product Profile

The BIGTREETECH Panda Hub is a compact device that turns one USB port into two, boosting USB connectivity. Designed for Bambu Lab P1P, P1S, it includes a printable mounting case that uses provided mounting hardware to secure and protect the original USB port, ensuring durability.

## Feature Highlights

- The compact size of the Panda Hub enables seamless integration into various locations.
- Features a one-to-two port, effectively doubling your USB access.
- The included printable mounting case is designed for the P1P and P1S; it secures the Panda Hub with the provided mounting hardware, shielding the USB port from vibrations and wear to enhance durability.

## Specifications

| Dimensions    | 33mm x 20mm                                                 |
| ------------- | ----------------------------------------------------------- |
| Mounting Size | For details, please refer to [BIGTREETECH Panda Hub V1.0-SIZE.pdf](https://github.com/bigtreetech/Panda-Hub/blob/master/Hardware/BIGTREETECH%20Panda%20Hub%20V1.0-SIZE.pdf) |
| Input Voltage | DC 5V                                                       |
| Logic Voltage | DC 5V                                                       |

</div>

## Dimensions

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Dimensions.webp').default} width="80%"/>

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Dimensions1.webp').default} width="80%"/>

## Interface Introduction

### Interface Diagram

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Interface.webp').default} width="80%"/>

## Important Notes

Total current must not exceed `5V 1.5A` as per **P1P** and **P1S** port specifications.

The Panda Hub has been designed specifically for power supply and does not have standard USB communication functionality.

When using the **Panda Touch** with the **P1P** / **P1S**, ensure that any device connected to the other USB port of the **Panda Hub** draws a current below `0.2A`.

## Installation Guide

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Installation.webp').default} width="80%"/>

### Preparation

1. Download and print the case: [GitHub](https://github.com/bigtreetech/Panda-Hub/tree/master/3D/STL) or [MakerWorld](https://makerworld.com/en/models/502942-bigtreetech-panda-hub-mounting-case)

2. Tools and materials:

    Included in the Accessory Pack:

    - M2.5x8 heat-set inserts x2
    - M2.5x8 screws x2

    Not Included (Self-Provided):

    - Hex key (2.0 mm)
    - Soldering iron

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation.webp').default} width="80%"/>

### Installation Steps

1. Embed Heat-Set Inserts

    Insert the two M2.5x8 heat-set inserts into the pre-drilled holes on both sides of the case.

    Using a soldering iron, embed the inserts into the case making sure that they are flush with the mounting surface. (For instructions on how to embed heat-set inserts using a soldering iron, refer to the end of this guide.)

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation1.webp').default} width="60%"/>

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation2.webp').default} width="60%"/>

2. Install the Panda Hub

    Place the Panda Hub inside the case.

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation3.webp').default} width="60%"/>

    Place on the top cover and secure it using the M2.5x8 screw and a 2.0mm screwdriver.

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation4.webp').default} width="60%"/>

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation5.webp').default} width="60%"/>

    Connect the Assembled Panda Hub to the Printer.

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation6.webp').default} width="60%"/>

    Remove the screen and unscrew the screws located below the screen using a 2.0mm hex screwdriver.

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation7.webp').default} width="60%"/>

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation8.webp').default} width="60%"/>

    Align the threaded hole of the Panda Hub's heat-set insert with the hole on the printer.

    Secure the Panda Hub to the printer using M2.5x8 screw and a 2.0mm hex screwdriver.

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation9.webp').default} width="60%"/>

    Reattach the screen to complete the installation.

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation10.webp').default} width="60%"/>

    Connect the Panda Touch USB Cable or USB Light Strip to the Panda Hub.

    <ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation11.webp').default} width="60%"/>

### How to Embed Heat-Set Inserts Using a Soldering Iron

Prepare the 3D printed part that needs to have the heat-set insert embedded.

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation12.webp').default} width="80%"/>

Place the heat-set insert on top of the 3D printed part, aligned with the cavity designed for it.

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation13.webp').default} width="80%"/>

Heat the soldering iron and apply gentle pressure. Ensure you push in a direction perpendicular to the surface where the insert will go.

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation14.webp').default} width="80%"/>

Allow the heat-set insert to slowly melt into the part. Be patient; the slower the insert melts in, the stronger the bond between the metal and plastic will be.

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation15.webp').default} width="80%"/>

Once the top of the insert is flush with the part, pull the iron back out and let it cool down.

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation16.webp').default} width="80%"/>

Finished!

<ImageView src={require('@site/docs/panda-series/module/panda-hub/img/Panda_Hub_Preparation17.webp').default} width="80%"/>

:::warning

Use caution when handling a heated soldering iron to avoid burns. Perform the melting process slowly for optimal results.

:::
