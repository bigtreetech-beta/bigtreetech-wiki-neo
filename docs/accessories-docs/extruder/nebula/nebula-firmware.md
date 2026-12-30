---
sidebar_position: 3
description: 配置 Nebula 挤出机的减速比和灯光，测试耗材检测与自动进退料
---

# Nebula 固件配置

## Nebula Klipper 配置文件参考

### 挤出机配置

更新 `printer.cfg` 中已有的 `[extruder]`，保留原有引脚和温控设置。以下示例使用独立的减速比，$51.75 / 11.25 = 4.6$。如果同时设置 `gear_ratio`，请勿再将 `rotation_distance` 设为 `4.6`。

```klipper_cfg title="printer.cfg"
[extruder]
rotation_distance: 51.75
gear_ratio: 11.25:1
max_extrude_only_distance: 200.0
```

`max_extrude_only_distance` 必须允许下方退料宏中单次 120 mm 的移动。校准挤出量后再启用自动进退料。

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

## 灯光与进退料控制

断电后按[硬件接线图](./nebula-hardware.md)连接。以下引脚来自 [BIGTREETECH 的 Nebula 示例](https://github.com/bigtreetech/Nebula/blob/master/Firmware/Klipper/nebula.cfg)。请按实际接线替换 `EBBCan` 和引脚号。接到主控 MCU 时去掉 `EBBCan:`，保留引脚前的 `^` 和 `!`。

| 接口 | 示例引脚 | 功能 |
| --- | --- | --- |
| RGB | `EBBCan:PD3` | 灯光数据输入 |
| GB | `^!EBBCan:PB4` | 按下按钮时为低电平 |
| FS | `^EBBCan:PB3` | 有料时为低电平，无料时为高电平 |

如果 EBB36 V1.2 或 EBB42 V1.2 已通过 `i2c3_PB3_PB4` 连接 Eddy Coil，`PB3` 和 `PB4` 就不能再用于 FS 和 GB。请断电后将这两根信号线改接到其他可用的输入引脚，并同步修改下方两个 `[gcode_button]` 配置段中的 `pin`。

### NeoPixel 灯光

将以下配置添加到 `printer.cfg`。执行 `RESTART` 后，两颗灯应亮白光。

```klipper_cfg title="printer.cfg"
[neopixel nebula_neopixel]
pin: EBBCan:PD3
chain_count: 2
color_order: GRB
initial_RED: 1.0
initial_GREEN: 1.0
initial_BLUE: 1.0
```

### 自动进料和一键退料

:::info[版本要求]

以下配置适用于 Klipper v0.13.0 及以上版本。使用旧版本时，请先更新 Klipper。

:::

此示例适用于通过 `[virtual_sdcard]` 打印的单挤出机，使用 `print_stats` 判断打印状态。先确认已配置 `[pause_resume]`。将下方内容保存为 `nebula.cfg`，在 `printer.cfg` 中添加 `[include nebula.cfg]`。已有 `[respond]` 时仅保留一份。

:::warning

本例在自动触发前检查喷嘴温度。暂停打印时也可能触发进退料，请先移开打印头并留出排料空间。根据实际耗材路径调整进退料距离和速度。

:::

```klipper_cfg title="nebula.cfg"
[gcode_macro _NEBULA_VARIABLE]

variable_unload_purge_distance: 35   # (mm) purge a distance before unload to clean filament
variable_unload_purge_speed:    300  # (mm/min) purge speed
variable_unload_distance:       120  # (mm) unload distance
variable_unload_speed:          3000 # (mm/min) unload speed

variable_load_distance:         40   # (mm) load distance
variable_load_speed:            1500 # (mm/min) load speed
variable_load_purge_distance:   70   # (mm) purge a distance after load
variable_load_purge_speed:      300  # (mm/min) purge speed
gcode:

[respond]
default_type: echo

[gcode_macro NEBULA_UNLOAD_FILAMENT]
gcode:
  {% set nebula = printer['gcode_macro _NEBULA_VARIABLE'] %}
  {% set unload_purge_distance = nebula.unload_purge_distance %}
  {% set unload_purge_speed = nebula.unload_purge_speed %}
  {% set unload_distance = nebula.unload_distance %}
  {% set unload_speed = nebula.unload_speed %}

  SAVE_GCODE_STATE NAME=tmp_unload_state
  M83
  M118 Nebula unload purging
  G1 E{unload_purge_distance} F{unload_purge_speed}
  M400
  M118 Nebula unloading
  G1 E-{unload_distance} F{unload_speed}
  M400
  RESTORE_GCODE_STATE NAME=tmp_unload_state

[gcode_macro NEBULA_LOAD_FILAMENT]
gcode:
  {% set nebula = printer['gcode_macro _NEBULA_VARIABLE'] %}
  {% set load_purge_distance = nebula.load_purge_distance %}
  {% set load_purge_speed = nebula.load_purge_speed %}
  {% set load_distance = nebula.load_distance %}
  {% set load_speed = nebula.load_speed %}

  SAVE_GCODE_STATE NAME=tmp_unload_state
  M83
  M118 Nebula loading
  G1 E{load_distance} F{load_speed}
  M400
  M118 Nebula load purging
  G1 E{load_purge_distance} F{load_purge_speed}
  M400
  RESTORE_GCODE_STATE NAME=tmp_unload_state

[gcode_button nebula_unload_button]
pin: ^!EBBCan:PB4
debounce_delay: 0.02
press_gcode:
release_gcode:
  {% if printer.print_stats.state != "printing" and printer.extruder.can_extrude %}
    {% set fs = printer['gcode_button filament_sensor'] %}
    {% if fs.state == "RELEASED" %}
      NEBULA_UNLOAD_FILAMENT
    {% endif %}
  {% endif %}

[gcode_button filament_sensor]
pin: ^EBBCan:PB3
debounce_delay: 0.5
press_gcode:
  {% if printer.print_stats.state == "printing" %}
    PAUSE # [pause_resume] is required in printer.cfg
  {% endif %}
release_gcode:
  {% if printer.print_stats.state != "printing" and printer.extruder.can_extrude %}
    NEBULA_LOAD_FILAMENT
  {% endif %}
```

### 验证传感器和按钮

1. 保存并执行 `RESTART`。在喷嘴冷却时执行 `QUERY_BUTTON BUTTON=filament_sensor`。无料时应返回 `PRESSED`，插入耗材后应返回 `RELEASED`。
2. 按住顶部按钮并执行 `QUERY_BUTTON BUTTON=nebula_unload_button`，应返回 `PRESSED`。若状态不符，请检查接线和引脚反相设置。
3. 在打印机空闲时将喷嘴加热至打印温度。插入耗材应触发进料，有料时按下并松开按钮应触发退料。打印中检测到断料时，宏会执行 `PAUSE`。
