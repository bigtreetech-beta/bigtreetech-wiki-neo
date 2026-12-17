---
sidebar_position: 2
---

# Nebula Hardware

## Model Downloads

:::info[3D reference model]

Nebula CAD model [bigtreetech/Nebula/3D Model/Reference Cad Model](https://github.com/bigtreetech/Nebula/tree/master/3D%20Model/Reference%20Cad%20Model)

:::

:::info[Extruder adapters]

StealthBurner adapter [bigtreetech/Nebula/3D Model/Stealthburner](https://github.com/bigtreetech/Nebula/tree/master/3D%20Model/Stealthburner)

EVA3 adapter [bigtreetech/Nebula/3D Model/EVA3](https://github.com/bigtreetech/Nebula/tree/master/3D%20Model/EVA3)

:::

## Dimensions

Overall dimensions (X / Y / Z) $52.73\,\mathrm{mm} \times 36.5\,\mathrm{mm} \times 54.82\,\mathrm{mm}$.

<ImageView
    src={require('@site/docs/accessories-docs/extruder/nebula/img/nebula_dimensions.png').default}
    alt="nebula" width="60%"
/>

## Adjust the Drive Gear Gap

:::warning

Stop turning the adjustment screw when it reaches its limit. Forcing it can damage the extruder.

:::

<div class="div-table">

<ImageView
    src={require('@site/docs/accessories-docs/extruder/nebula/img/nebula_adjusting.png').default}
    alt="nebula" width="35%" class="right-image"
/>

For rigid filament, turn the adjustment screw counterclockwise toward `–` to narrow the gap and increase pressure. For flexible filament, turn it clockwise toward `+` to widen the gap and reduce pressure.

</div>

## Nebula Pinout

:::warning[Disconnect power before wiring]

Use only 5 V DC on the `5V` pin of the five-pin connector. Connect the motor leads to the stepper driver outputs. Never connect a 24 V supply directly to the `5V` pin or the motor windings.

:::

<div class="div-table">

<ImageView
    src={require('@site/docs/accessories-docs/extruder/nebula/img/nebula_pin.png').default}
    alt="nebula" width="60%" class="right-image"
/>

| Pin | Function |
| --- | --- |
| 5V | 5 V DC input |
| GND | Ground |
| FS | Filament sensor |
| GB | Button on top of Nebula |
| RGB | NeoPixel signal input |

</div>

## Nebula Motor Specifications

<div class="div-table">

<ImageView
    src={require('@site/docs/accessories-docs/extruder/nebula/img/nebula_motor.png').default}
    alt="nebula" width="60%" class="right-image"
/>

| Parameter | Specification |
| --- | --- |
| Phases | 2 |
| Step angle | $1.8^\circ$ |
| Rated winding voltage | 2.4 V DC |
| Rated current | 1.0 A DC |
| Holding torque | $\geq 110\,\mathrm{mN\cdot m}$ |
| Phase resistance | $2.4\,\Omega \pm 10\%$ (at $20\,^\circ\mathrm{C}$) |
| Phase inductance | $1.7\,\mathrm{mH} \pm 20\%$ (at 1 kHz) |
| Direction of rotation (viewed from the shaft end) | A-AB-B-CW |
| Rotor inertia | $15\,\mathrm{g\cdot cm^2}$ |
| Motor weight | 0.1 kg |
| Insulation class | Class F |

</div>

## Exploded View

<ImageView src={require('@site/docs/accessories-docs/extruder/nebula/img/nebula_view.png').default} width="100%"/>

| No. | Part | No. | Part |
| --- | --- | --- | --- |
| 1 | Motor | 15 | Idler gear |
| 2 | Ring gear housing | 16 | 3-5-6 PEEK bearing |
| 3 | Planetary gear | 17 | Idler arm |
| 4 | MR85ZZ bearing | 18 | Drive gear |
| 5 | Planetary gear carrier | 19 | Filament sensor module |
| 6 | 14-tooth pinion | 20 | Knurled pin (3x11) |
| 7 | MF128ZZ bearing | 21 | 3-5-10 PEEK bearing |
| 8 | Rear housing | 22 | Right lens |
| 9 | Distribution board | 23 | Front housing |
| 10 | Bowden clip | 24 | Left lens |
| 11 | Bowden fitting | 25 | M3x25 hex socket flat head screw |
| 12 | M2x4 screw | 26 | Transparent cover |
| 13 | Adjustment screw | 27 | Magnetic cover frame |
| 14 | Spring | | |
