---
sidebar_position: 3
description: Octopus Max EZ 固件配置
---

# Octopus Max EZ 固件配置

## Klipper

### 写入 Klipper 固件

按 [STM32H723 固件教程](../octopus-firmware-h723.md) 编译和刷写。出厂引导程序偏移量为 128 KiB，晶振为 25 MHz。

### Klipper 配置文件参考

USB 串口连接时，删除 `canbus_uuid` 行，取消 `serial` 行的注释并填入实际路径。使用 CAN 时，将示例 UUID 替换为主板的 UUID。

以下为引脚示例。只合并实际接线所需的配置段，不要重复添加已有配置段。按打印机实际结构核对运动范围，电机方向和电流，温度传感器型号，PID 参数及温度限制。

使用 PT1000 时，先按硬件页设置对应跳线，再将该通道设为 `sensor_type: PT1000` 和 `pullup_resistor: 2200`。

示例中的 `[bltouch]` 和 `[probe]` 仅列出引脚。按探针类型选择其中一段，填写 `z_offset`。已校准的探针请保留原值。若用探针归零 Z 轴，请将 `[stepper_z]` 中的 `endstop_pin` 改为 `probe:z_virtual_endstop`，删除 `position_endstop`，并确保归零时探针位于热床上方。首次归零前，用 `QUERY_PROBE` 检查探针触发前后的状态。测试 BLTouch 时，先依次执行 `BLTOUCH_DEBUG COMMAND=pin_down` 和 `BLTOUCH_DEBUG COMMAND=touch_mode`，测试后执行 `BLTOUCH_DEBUG COMMAND=pin_up`。首次安装时，确认归零正常后再执行 `PROBE_CALIBRATE` 校准偏移量。

若两台 Z 轴电机分别使用 MOTOR3 和 MOTOR4 驱动并共用一个限位开关，请取消 `[stepper_z1]` 段的注释，按驱动型号启用对应的 TMC 配置段。首次归零前，确认两侧升降方向一致。若两台电机共用 MOTOR3 的两个接口，或 MOTOR4 用于其他用途，请保留 `stepper_z1` 相关配置的注释。

双 Z 示例使用两台相同的电机，两路 `run_current` 均设为 `0.650`（0.650 A 有效值）。请根据实际电机的额定电流和驱动器的限制调整。

```klipper_cfg title="printer.cfg"
[mcu]
canbus_uuid: 11aa22bb33cc
; serial: /dev/serial/by-id/usb-Klipper_Klipper_firmware_12345-if00

[printer]
kinematics: cartesian
max_velocity: 300
max_accel: 3000
max_z_velocity: 5
max_z_accel: 100

; Motor-1
[stepper_x]
step_pin: PC13
dir_pin: PC14
enable_pin: !PE6
microsteps: 16
rotation_distance: 40
endstop_pin: PF0
position_endstop: 0
position_max: 200
homing_speed: 50

; Motor-2
[stepper_y]
step_pin: PE4
dir_pin: PE5
enable_pin: !PE3
microsteps: 16
rotation_distance: 40
endstop_pin: PF2
position_endstop: 0
position_max: 200
homing_speed: 50

; Motor-3
[stepper_z]
step_pin: PE1
dir_pin: PE0
enable_pin: !PE2
microsteps: 16
rotation_distance: 8
endstop_pin: PF4
position_endstop: 0.5
position_max: 200

; Motor-4 (optional second Z motor, shared Z endstop)
; Other uses include a dual carriage, a second extruder motor or an MMU.
; [stepper_z1]
; step_pin: PB8
; dir_pin: PB9
; enable_pin: !PB7
; microsteps: 16
; rotation_distance: 8

; Motor-5
[extruder]
step_pin: PB5
dir_pin: PB4
enable_pin: !PB6
microsteps: 16
rotation_distance: 33.500
nozzle_diameter: 0.400
filament_diameter: 1.750
heater_pin: PF6 # HE0
sensor_pin:  PB0 # T0
sensor_type: EPCOS 100K B57560G104F
control: pid
pid_Kp: 22.2
pid_Ki: 1.08
pid_Kd: 114
min_temp: 0
max_temp: 250

; [filament_switch_sensor material_0]
; switch_pin: PF1

; Motor-6
; [extruder1]
; step_pin: PG15
; dir_pin: PB3
; enable_pin: !PD5
; heater_pin: PA0 # HE1
; sensor_pin: PC5 # T1

; [filament_switch_sensor material_1]
; switch_pin: PC15

; Motor-7
; [extruder2]
; step_pin: PD3
; dir_pin: PD2
; enable_pin: !PD4
; heater_pin: PF9 # HE2
; sensor_pin: PC4 # T2

; Motor-8
; [extruder3]
; step_pin: PA10
; dir_pin: PA9
; enable_pin: !PA15
; heater_pin: PF7 # HE3
; sensor_pin: PA7 # T3

; Motor-9
; [extruder4]
; step_pin: PA8
; dir_pin: PC7
; enable_pin: !PC9

; Motor-10
; [extruder5]
; step_pin: PG6
; dir_pin: PC6
; enable_pin: !PC8

[heater_bed]
heater_pin: PF5
sensor_pin: PB1 # TB
sensor_type: ATC Semitec 104GT-2
control: watermark
min_temp: 0
max_temp: 130

[fan]
pin: PA6

; [heater_fan fan1]
; pin: PA5

; [heater_fan fan2]
; pin: PA4

; [heater_fan fan3]
; pin: PA3

; [heater_fan fan4]
; pin: PA1
; tachometer_pin: PC3

; [heater_fan fan5]
; pin: PF8
; tachometer_pin: PC1

; [heater_fan fan6]
; pin: PA2
; tachometer_pin: PC2

;#######################################
; TMC2209 configuration
;#######################################

; [tmc2209 stepper_x]
; uart_pin: PG14
; diag_pin: PF0
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 stepper_y]
; uart_pin: PG13
; diag_pin: PF2
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 stepper_z]
; uart_pin: PG12
; diag_pin: PF4
; run_current: 0.650
; stealthchop_threshold: 999999

; [tmc2209 stepper_z1]
; uart_pin: PG11
; # diag_pin: PF3
; run_current: 0.650
; stealthchop_threshold: 999999

; [tmc2209 extruder]
; uart_pin: PG10
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder1]
; uart_pin: PG9
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder2]
; uart_pin: PD7
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder3]
; uart_pin: PD6
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder4]
; uart_pin: PG8
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2209 extruder5]
; uart_pin: PG7
; run_current: 0.800
; stealthchop_threshold: 999999

;#######################################
; TMC2130 configuration
;#######################################

; [tmc2130 stepper_x]
; cs_pin: PG14
; spi_bus: spi4
; diag1_pin: PF0
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 stepper_y]
; cs_pin: PG13
; spi_bus: spi4
; diag1_pin: PF2
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 stepper_z]
; cs_pin: PG12
; spi_bus: spi4
; diag1_pin: PF4
; run_current: 0.650
; stealthchop_threshold: 999999

; [tmc2130 stepper_z1]
; cs_pin: PG11
; spi_bus: spi4
; # diag1_pin: PF3
; run_current: 0.650
; stealthchop_threshold: 999999

; [tmc2130 extruder]
; cs_pin: PG10
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 extruder1]
; cs_pin: PG9
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 extruder2]
; cs_pin: PD7
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 extruder3]
; cs_pin: PD6
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

; [tmc2130 extruder4]
; cs_pin: PG8
; spi_bus: spi4
; run_current: 0.800
; stealthchop_threshold: 999999

;[tmc2130 extruder5]
;cs_pin: PG7
;spi_bus: spi4
;run_current: 0.800
;stealthchop_threshold: 999999

[board_pins]
aliases:
    ; FPC header, Aliases EXP1 & EXP2 for mini12864
    EXP1_1=PG2, EXP1_2=PD15,
    EXP1_3=PD14, EXP1_4=PD13,
    EXP1_5=PD12, EXP1_6=PD11,
    EXP1_7=PD10, EXP1_8=PE15,
    EXP1_9=<GND>, EXP1_10=<5V>,

    ; EXP2 header
    EXP2_1=PE13, EXP2_2=PE12,
    EXP2_3=PG5, EXP2_4=PE11,
    EXP2_5=PG4, EXP2_6=PE14,
    EXP2_7=PG3, EXP2_8=<RST>,
    EXP2_9=<GND>, EXP2_10=<NC>

; See the sample-lcd.cfg file for definitions of common LCD displays.

; [bltouch]
; sensor_pin: ^PB15
; control_pin: PB14

; Proximity switch
; [probe]
; pin: PF11

; [output_pin ps_on_pin]
; pin: PF13

; [output_pin pf12_pin]
; pin: PF12

; [neopixel my_neopixel_1]
; pin: PE10

; [neopixel my_neopixel_2]
; pin: PE9

; [hall_filament_width_sensor]
; adc1: PC0
; adc2: PF10

; [adxl345]
; cs_pin: PF14
; spi_bus: spi4
```

### 首次通电检查

1. 先核对温度传感器类型和加热引脚。保持加热负载断开，确认喷嘴和热床的读数接近室温。
2. 执行 `QUERY_ENDSTOPS`，逐个触发限位开关并检查状态变化。用 `STEPPER_BUZZ STEPPER=stepper_x` 测试 X 轴，再逐轴检查其他电机。确认方向和限位正确后再归零。
3. 断电后接回加热负载。分别测试喷嘴和热床，确认只有对应的温度上升。若未下达加热指令就开始升温，立即断电。

## Marlin

### 配置 Marlin

1. 下载 [Marlin 固件](https://github.com/MarlinFirmware/Marlin)，在 VS Code 中使用 PlatformIO 打开固件根目录。
2. 在 `Marlin/src/core/boards.h` 查找 Octopus Max EZ V1.0 的主板标识，在 `Configuration.h` 中设置 `MOTHERBOARD`。例如 Marlin 2.1.x 使用 `BOARD_BTT_OCTOPUS_MAX_EZ_V1_0`。
3. 按接线设置各轴驱动型号，限位开关和热敏电阻。使用 BLTouch 时，启用 `BLTOUCH` 并设置探针偏移。使用无感归零时，先核对 DIAG 跳线，再在 `Configuration_adv.h` 启用 `SENSORLESS_HOMING` 并调整灵敏度。
4. 使用 Auto Build Marlin 选择与 STM32H723ZE 和引导程序匹配的环境并编译。使用出厂引导程序时，将生成的 `firmware.bin` 复制到 FAT32 格式的 microSD 卡根目录。断电插卡，重新上电，等待更新完成后断电取卡。

### Marlin 可选功能

按实际接线启用所需功能。以下引脚适用于 Octopus Max EZ V1.0。

| 功能 | 接口和配置 |
| --- | --- |
| 热端测温 | TH0 使用 `PB0`。`TEMP_SENSOR_0` 必须同时匹配传感器型号和上拉电阻。 |
| Relay V1.2 | PS-ON 使用 `PF13`。启用 `PSU_CONTROL`，将 `PSU_ACTIVE_STATE` 设为 `HIGH`。 |
| 断电续打 | PWRDET 使用 `PF12`。启用 `POWER_LOSS_RECOVERY`，根据检测模块设置 `POWER_LOSS_STATE`。 |
| NeoPixel | 启用 `NEOPIXEL_LED`，按灯带设置 `NEOPIXEL_TYPE` 和 `NEOPIXEL_PIXELS`。两路信号为 `PE10` 和 `PE9`。 |
| 断料检测 | M5-DET 和 M6-DET 分别使用 `PF1` 和 `PC15`。启用 `FILAMENT_RUNOUT_SENSOR`，按传感器输出设置 `FIL_RUNOUT_STATE`。 |
| SFS V1.0 | 启用 `FILAMENT_MOTION_SENSOR`。`FILAMENT_RUNOUT_DISTANCE_MM` 建议从 7 mm 开始调试。 |
| ESP3D | 使用板载 Wi-Fi 扩展接口时，为模块分配串口 7，确保波特率与模块一致。 |
