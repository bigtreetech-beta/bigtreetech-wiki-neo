---
sidebar_position: 3
description: Set the H2 V2X gear ratio and calibrate extrusion in Klipper
---

# H2 V2X Firmware Configuration

## Klipper Configuration

Update these two settings in the existing `[extruder]` section of `printer.cfg`. Keep the pin and temperature settings for your printer.

```klipper_cfg title="printer.cfg"
[extruder]
rotation_distance: 24.1
gear_ratio: 7:1
```

The manual lists `3.433` as a starting value when the gear ratio is omitted. Combining it with `gear_ratio: 7:1` applies the reduction twice. The two starting values differ slightly, so calibrate using your measurements.

For firmware that uses steps per millimeter, the manual gives a starting value of 932 steps/mm at 16 microsteps.

## Calibrate Extrusion

1. Save the configuration and run `RESTART`. Load filament, heat the nozzle to the normal printing temperature for the material and check that it flows freely.
2. Mark the filament about 70 mm from the extruder inlet. Measure and record the exact distance from the mark to the inlet.
3. With the printer idle, run these commands to extrude 50 mm slowly.

    ```gcode
    SAVE_GCODE_STATE NAME=extruder_test
    M221 S100
    M83
    G1 E50 F60
    M400
    RESTORE_GCODE_STATE NAME=extruder_test
    ```

4. Measure the distance again. Subtract the remaining distance from the initial distance to find the actual feed length. If the filament slips or the nozzle clogs, fix the problem and repeat the test.
5. Multiply the old `rotation_distance` by the actual feed length in mm and divide by 50. Leave `gear_ratio` unchanged, save, run `RESTART` and repeat the test.

[Klipper extruder calibration](https://www.klipper3d.org/Rotation_Distance.html#calibrating-rotation_distance-on-extruders)
