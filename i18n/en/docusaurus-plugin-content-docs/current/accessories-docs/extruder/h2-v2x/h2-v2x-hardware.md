---
sidebar_position: 2
description: H2 V2X mounting dimensions, filament tension and motor specifications
---

# H2 V2X Hardware

## Model Downloads

- [3D reference model](https://github.com/bigtreetech/H2-V2X/tree/master/3D%20Model/Reference%20Cad%20Model)
- [StealthBurner adapters](https://github.com/bigtreetech/H2-V2X/tree/master/3D%20Model/Stealthburner)
- [EVA3 adapter](https://github.com/bigtreetech/H2-V2X/tree/master/3D%20Model/EVA3)

## Dimensions

Overall dimensions (X / Y / Z) are $53.9 \times 37.88 \times 51.52$ mm.

<ImageView src={require('@site/docs/accessories-docs/extruder/h2-v2x/img/H2V2X_Dimension1.png').default} width="60%"/>

<ImageView src={require('@site/docs/accessories-docs/extruder/h2-v2x/img/H2V2X_Dimension2.png').default} width="60%"/>

## Adjust the Extruder

### Adjust Filament Tension

Turn the adjustment screw counterclockwise to increase grip or clockwise to reduce it.

:::warning

Stop when the screw reaches its limit. Forcing it can damage the extruder.

:::

<ImageView src={require('@site/docs/accessories-docs/extruder/h2-v2x/img/H2V2X_Filament1.png').default} width="45%"/>

### Release and Lock the Filament

Move the lever to position 2 to release the filament. After inserting filament, return the lever to position 1 to lock it.

<ImageView src={require('@site/docs/accessories-docs/extruder/h2-v2x/img/h2-v2x-release.webp').default} width="45%"/>

## Component Temperature Limits

These limits apply only to individual components. Do not use them as operating temperatures for the assembly or as chamber setpoints.

| Component | Maximum temperature |
| --- | --- |
| Motor | $130\,^\circ\mathrm{C}$ |
| Bearings | $100\,^\circ\mathrm{C}$ |

## Motor Specifications

The H2 V2X is incompatible with standard NEMA 14 motors.

<ImageView src={require('@site/docs/accessories-docs/extruder/h2-v2x/img/H2V2X_motor1.png').default} width="60%"/>

| Parameter | Specification |
| --- | --- |
| Rated voltage | 3.45 V DC |
| Rated current per phase | 1.5 A |
| Phases | 2 |
| Winding DC resistance | $2.3\,\Omega \pm 10\%$ at $25\,^\circ\mathrm{C}$ |
| Winding inductance | $2.0\,\mathrm{mH} \pm 20\%$ |
| Holding torque | $\geq 110\,\mathrm{mN\cdot m}$ |
| Detent torque (reference) | $7\,\mathrm{mN\cdot m}$ |
| Insulation resistance | $\geq 100\,\mathrm{M\Omega}$ at 500 V DC |
| Insulation class | Class B |

## H2 V2X Exploded View

<ImageView src={require('@site/docs/accessories-docs/extruder/h2-v2x/img/h2-v2x-component-light.png').default} width="100%" style={{backgroundColor: 'white'}}/>

| No. | Part | No. | Part |
| --- | --- | --- | --- |
| 1 | Motor | 11 | PTFE tube |
| 2 | Pinion gear | 12 | Pin |
| 3 | Gearbox | 13 | Roller bearing |
| 4 | 682XZZ bearing | 14 | Adjustment screw |
| 5 | 673ZZ bearing | 15 | M2.5 nut |
| 6 | M3x4 socket head cap screw | 16 | Spring |
| 7 | Spur gear | 17 | Idler gear |
| 8 | Output gear | 18 | Front cover |
| 9 | Drive gear | 19 | M3x35 mounting screw |
| 10 | Release lever | | |
