---
sidebar_position: 3
description: 在 Klipper 中配置 MicroProbe，检查触发状态并校准 Z 偏移
---

# MicroProbe 固件配置

## 配置探针

以下示例对应 [SKR 3 接线图](./microprobe-hardware.md)，控制线接 SERVOS，检测线接 Z-STOP。其他主板请按实际接线替换两个引脚。若原来使用 BLTouch，先移除原有的 `[bltouch]` 配置。

| 探针版本 | 检测信号 | `[probe]` 中的 `pin` |
| --- | --- | --- |
| V1 | 高电平触发 | `^PC0` |
| V2 | 低电平触发 | `^!PC0` |

在 `printer.cfg` 中添加或更新以下配置。示例使用 V2。按探针相对喷嘴的实际位置填写 `x_offset` 和 `y_offset`。`z_offset: 0` 仅用于首次校准，已校准的机器请保留实测值。

```klipper_cfg title="printer.cfg"
[output_pin probe_enable]
pin: PE5
value: 0

[gcode_macro Probe_Deploy]
gcode:
    SET_PIN PIN=probe_enable VALUE=1

[gcode_macro Probe_Stow]
gcode:
    SET_PIN PIN=probe_enable VALUE=0

[probe]
pin: ^!PC0
deactivate_on_each_sample: False
x_offset: 0.0
y_offset: 0.0
z_offset: 0.0
speed: 5.0
activate_gcode:
    Probe_Deploy
    G4 P500
deactivate_gcode:
    Probe_Stow
```

## 用探针归零 Z 轴

按上述方式接线时，`PC0` 已由探针占用。在现有的 `[stepper_z]` 中替换 `endstop_pin`，删除或注释掉 `position_endstop`，保留其他电机参数。

```klipper_cfg title="printer.cfg"
[stepper_z]
endstop_pin: probe:z_virtual_endstop
```

在 `[safe_z_home]` 中将 `home_xy_position` 设为探针位于热床上方时的喷嘴坐标。已有 `[homing_override]` 时，在原归零流程中确保探针落在热床内，不要同时启用 `[safe_z_home]`。

## 首次归零前检查

1. 确保喷嘴和探针远离热床。保存配置并执行 `RESTART`。
2. 执行 `PROBE_DEPLOY`，确认探针伸出。执行 `QUERY_PROBE`，应返回 `open`。
3. 轻推探针使其触发，保持触发状态并再次执行 `QUERY_PROBE`，应返回 `TRIGGERED`。
4. 松开探针，执行 `PROBE_STOW`，确认探针收回。

:::warning

若探针动作异常或检测状态不符，请先检查接线，探针版本和引脚反相设置。检查通过前不要归零。

:::

## 校准 Z 偏移

1. 清洁喷嘴和热床，待两者冷却到室温。执行 `G28`，观察 Z 轴归零。探针触发后若喷嘴仍持续向热床靠近，立即停机。
2. 确认探针有足够的伸出空间，将打印头移到热床中心附近，执行 `PROBE_CALIBRATE`。自动探测后，喷嘴应移到刚才的探测点正上方。若位置不符，执行 `ABORT`，核对 `x_offset` 和 `y_offset` 后重新校准。
3. 在喷嘴与热床之间放一张纸。用 `TESTZ Z=-0.1` 降低喷嘴，用 `TESTZ Z=0.1` 抬高喷嘴。靠近纸面时减小步长，直到抽动纸张时感到轻微阻力。
4. 依次执行 `ACCEPT` 和 `SAVE_CONFIG`。更换喷嘴或调整探针安装位置后，请重新校准。

若用 `TESTZ` 降低喷嘴时提示 `Move out of range`，Klipper 会自动结束本次校准。检查 `[stepper_z]` 中的 `position_min`。首次校准可能需要少量负向行程。只在确认机械行程允许时调整下限，重启后重新归零并校准。
