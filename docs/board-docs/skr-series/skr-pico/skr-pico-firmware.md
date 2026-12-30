---
sidebar_position: 3
description: SKR Pico 固件配置
---

# SKR Pico 固件配置

## 写入 Klipper 固件

按 [RP2040 固件教程](../skr-firmware-rp2040.md) 编译并复制 `klipper.uf2`。

## Klipper 配置文件参考

以下为引脚示例。只合并实际接线所需的配置段，不要重复添加已有配置段。按打印机实际结构核对运动范围，电机方向和电流，温度传感器型号，PID 参数及温度限制。

- 示例使用 USB 和机械限位开关。在上位机执行 `ls -1 /dev/serial/by-id/*`，将目标主板对应的完整路径填入 `[mcu]` 的 `serial`。改用 UART 时，仅保留上位机实际使用的硬件串口，并关闭该串口的登录控制台。
- 使用无感归零时，按硬件页设置跳线，移除对应轴的 TMC2209 配置中的 `hold_current`。用该轴的 `virtual_endstop` 替换机械限位引脚，启用 `homing_retract_dist: 0` 和对应的 `diag_pin`，再调试 `driver_SGTHRS`。
- `[bltouch]` 示例仅列出引脚。使用 BLTouch 时，请填写 `z_offset`。已校准的探针请保留原值。若用探针归零 Z 轴，用 `probe:z_virtual_endstop` 替换 `^gpio25`，删除 `position_endstop` 并配置安全归零位置。首次归零前，用 `QUERY_PROBE` 检查探针触发前后的状态。测试 BLTouch 时，先依次执行 `BLTOUCH_DEBUG COMMAND=pin_down` 和 `BLTOUCH_DEBUG COMMAND=touch_mode`，测试后执行 `BLTOUCH_DEBUG COMMAND=pin_up`。首次安装时，确认归零正常后再执行 `PROBE_CALIBRATE` 校准偏移量。
- 两种耗材传感器共用 `GPIO16`，只能启用一种。示例默认使用断料开关。使用智能耗材传感器时，注释掉整个 `[filament_switch_sensor runout_sensor]` 配置段，再取消 `[filament_motion_sensor smart_sensor]` 配置段的注释。

```klipper_cfg title="printer.cfg"
[stepper_x]
step_pin: gpio11
dir_pin: !gpio10
enable_pin: !gpio12
microsteps: 16
rotation_distance: 40
endstop_pin: ^gpio4
; endstop_pin: tmc2209_stepper_x:virtual_endstop
; homing_retract_dist: 0
position_endstop: 0
position_max: 235
homing_speed: 50

[tmc2209 stepper_x]
uart_pin: gpio9
tx_pin: gpio8
uart_address: 0
run_current: 0.8
hold_current: 0.6
stealthchop_threshold: 999999
; diag_pin: ^gpio4
; driver_SGTHRS: 100

[stepper_y]
step_pin: gpio6
dir_pin: !gpio5
enable_pin: !gpio7
microsteps: 16
rotation_distance: 40
endstop_pin: ^gpio3
; endstop_pin: tmc2209_stepper_y:virtual_endstop
; homing_retract_dist: 0
position_endstop: 0
position_max: 235
homing_speed: 50

[tmc2209 stepper_y]
uart_pin: gpio9
tx_pin: gpio8
uart_address: 2
run_current: 0.8
hold_current: 0.6
stealthchop_threshold: 999999
; diag_pin: ^gpio3
; driver_SGTHRS: 100

[stepper_z]
step_pin: gpio19
dir_pin: gpio28
enable_pin: !gpio2
microsteps: 16
rotation_distance: 8
endstop_pin: ^gpio25
position_endstop: 0
; endstop_pin: probe:z_virtual_endstop
; position_min: -2.0
position_max: 250
homing_speed: 12

[tmc2209 stepper_z]
uart_pin: gpio9
tx_pin: gpio8
uart_address: 1
run_current: 0.580
hold_current: 0.500
stealthchop_threshold: 999999

[extruder]
step_pin: gpio14
dir_pin: !gpio13
enable_pin: !gpio15
microsteps: 16
rotation_distance: 33.500
nozzle_diameter: 0.4
filament_diameter: 1.75
heater_pin: gpio23
sensor_type: EPCOS 100K B57560G104F
sensor_pin: gpio27
control: pid
pid_Kp: 22.2
pid_Ki: 1.08
pid_Kd: 114
min_temp: 0
max_temp: 250

[tmc2209 extruder]
uart_pin: gpio9
tx_pin: gpio8
uart_address: 3
run_current: 0.650
hold_current: 0.500
stealthchop_threshold: 999999

[filament_switch_sensor runout_sensor]
switch_pin: ^gpio16
pause_on_runout: True

; [filament_motion_sensor smart_sensor]
; switch_pin: ^gpio16
; extruder: extruder
; detection_length: 2.5

[heater_bed]
heater_pin: gpio21
sensor_type: EPCOS 100K B57560G104F
sensor_pin: gpio26
control: pid
pid_Kp: 54.027
pid_Ki: 0.770
pid_Kd: 948.182
min_temp: 0
max_temp: 130

[fan]
pin: gpio17

[heater_fan hotend_fan]
pin: gpio18
heater: extruder
heater_temp: 50.0

[heater_fan controller_fan]
pin: gpio20
heater: heater_bed
heater_temp: 45.0

[mcu]
serial: /dev/serial/by-id/usb-Klipper_rp2040_E66094A027854422-if00
; serial: /dev/ttyAMA0
restart_method: command

[printer]
kinematics: cartesian
max_velocity: 500
max_accel: 3000
max_z_velocity: 25
max_z_accel: 30

;[bltouch]
;sensor_pin: gpio22
;control_pin: gpio29

[neopixel board_rgb]
pin: gpio24
chain_count: 1
color_order: GRB
initial_RED: 0.3
initial_GREEN: 0.3
initial_BLUE: 0.3
```

## 首次通电检查

1. 先核对温度传感器类型和加热引脚。保持加热负载断开，确认喷嘴和热床的读数接近室温。
2. 执行 `QUERY_ENDSTOPS`，逐个触发限位开关并检查状态变化。用 `STEPPER_BUZZ STEPPER=stepper_x` 测试 X 轴，再逐轴检查其他电机。确认方向和限位正确后再归零。
3. 断电后接回加热负载。分别测试喷嘴和热床，确认只有对应的温度上升。若未下达加热指令就开始升温，立即断电。
