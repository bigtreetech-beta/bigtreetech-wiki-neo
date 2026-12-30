---
sidebar_position: 3
description: 在 Klipper 中设置 H2 V2X 减速比并校准挤出量
---

# H2 V2X 固件配置

## Klipper 配置文件参考

在 `printer.cfg` 现有的 `[extruder]` 中更新以下两项，保留原有引脚和温控设置。

```klipper_cfg title="printer.cfg"
[extruder]
rotation_distance: 24.1
gear_ratio: 7:1
```

手册中的 `3.433` 是未单独设置减速比时的参考值。不要将它与 `gear_ratio: 7:1` 同时使用，否则会重复计算减速比。两种写法的起始值略有差异，请以实测校准结果为准。

使用以步数配置挤出量的固件时，手册给出的起始值为 16 细分下每毫米 932 步。

## 校准挤出量

1. 保存配置并执行 `RESTART`。装入耗材，将喷嘴加热到该耗材的正常打印温度，确认出料顺畅。
2. 在距挤出机入口约 70 mm 处标记耗材，量出标记到入口的实际距离并记录。
3. 在空闲状态下执行以下命令，缓慢挤出 50 mm 耗材。

    ```gcode
    SAVE_GCODE_STATE NAME=extruder_test
    M221 S100
    M83
    G1 E50 F60
    M400
    RESTORE_GCODE_STATE NAME=extruder_test
    ```

4. 再次测量标记到入口的距离。用初始距离减去剩余距离，即为实际挤出量。若耗材打滑或喷嘴堵塞，请先排除故障再测量。
5. 用原来的 `rotation_distance` 乘以实际挤出量（mm），再除以 50，得到新的 `rotation_distance`。保持 `gear_ratio` 不变，保存后执行 `RESTART` 并复测。

[Klipper 挤出校准说明](https://www.klipper3d.org/Rotation_Distance.html#calibrating-rotation_distance-on-extruders)
