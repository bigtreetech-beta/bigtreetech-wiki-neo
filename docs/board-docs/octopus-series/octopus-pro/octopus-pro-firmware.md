---
sidebar_position: 3
description: Octopus Pro 固件配置
---

# Octopus Pro 固件配置

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

:::danger[先确认 PCB 版本]

V1.0 / V1.0.1 与 V1.1 的加热引脚不同。混用配置可能导致热端意外加热。请先核对板上版本号，再按 MCU 丝印选择固件。

:::

## Klipper

### 写入 Klipper 固件

<Tabs groupId="octopus-pro-board" queryString="board">
    <TabItem value="v1-0" label="V1.0 / V1.0.1" default>

        - [STM32F446 / STM32F429](../octopus-firmware-f446.md)：出厂引导程序偏移量为 32 KiB。F446 选 12 MHz，F429 选 8 MHz。
        - [STM32H723](../octopus-firmware-h723.md)：出厂偏移量为 128 KiB，晶振为 25 MHz。进入 DFU 模式前断开加热负载，避免持续加热。

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        [STM32H723](../octopus-firmware-h723.md)：出厂偏移量为 128 KiB，晶振为 25 MHz。

    </TabItem>
</Tabs>

### Klipper 配置文件参考

在 `[mcu]` 中按通信方式填写实际的 `serial` 或 `canbus_uuid`，并按机型配置 `[printer]`。

以下为引脚示例。只合并实际接线所需的配置段，不要重复添加已有配置段。按打印机实际结构核对运动范围，电机方向和电流，温度传感器型号，PID 参数及温度限制。

若两台 Z 轴电机分别接在 MOTOR2 和 MOTOR3 且共用限位开关，请取消 `[stepper_z1]` 段的注释，按驱动型号启用对应的 TMC 配置段。若两台电机共用一个驱动，请保留 `stepper_z1` 相关配置的注释。

示例中两台电机型号相同，两路 `run_current` 均设为 `0.650`（0.650 A 有效值）。请按实际电机的额定电流和驱动器的限制调整。首次归零前，确认两侧升降方向一致。

`[extruder1]` 至 `[extruder3]` 仅列出引脚。使用额外的挤出机时，请按实际硬件补齐电机参数，喷嘴和耗材直径，温度传感器类型，温控参数及温度限制。

#### 基本配置

<Tabs groupId="octopus-pro-board" queryString="board">
    <TabItem value="v1-0" label="V1.0 / V1.0.1" default>

        ```klipper_cfg title="printer.cfg"
        ; Driver0
        [stepper_x]
        step_pin: PF13
        dir_pin: PF12
        enable_pin: !PF14
        microsteps: 16
        rotation_distance: 40
        endstop_pin: PG6
        position_endstop: 0
        position_max: 200
        homing_speed: 50

        ; Driver1
        [stepper_y]
        step_pin: PG0
        dir_pin: PG1
        enable_pin: !PF15
        microsteps: 16
        rotation_distance: 40
        endstop_pin: PG9
        position_endstop: 0
        position_max: 200
        homing_speed: 50

        ; Driver2
        [stepper_z]
        step_pin: PF11
        dir_pin: PG3
        enable_pin: !PG5
        microsteps: 16
        rotation_distance: 8
        endstop_pin: PG10
        position_endstop: 0.5
        position_max: 200

        ; Driver3 (optional second Z motor, shared Z endstop)
        ; Other uses include a dual carriage, a second extruder motor or an MMU.
        ;[stepper_z1]
        ;step_pin: PG4
        ;dir_pin: PC1
        ;enable_pin: !PA0
        ;microsteps: 16
        ;rotation_distance: 8

        ; Driver4
        [extruder]
        step_pin: PF9
        dir_pin: PF10
        enable_pin: !PG2
        microsteps: 16
        rotation_distance: 33.500
        nozzle_diameter: 0.400
        filament_diameter: 1.750
        heater_pin: PA2 # HE0
        sensor_pin:  PF4 # T0
        sensor_type: EPCOS 100K B57560G104F
        control: pid
        pid_Kp: 22.2
        pid_Ki: 1.08
        pid_Kd: 114
        min_temp: 0
        max_temp: 250

        ; Driver5
        ;[extruder1]
        ;step_pin: PC13
        ;dir_pin: PF0
        ;enable_pin: !PF1
        ;heater_pin: PA3 # HE1
        ;sensor_pin: PF5 # T1

        ; Driver6
        ;[extruder2]
        ;step_pin: PE2
        ;dir_pin: PE3
        ;enable_pin: !PD4
        ;heater_pin: PB10 # HE2
        ;sensor_pin: PF6 # T2

        ; Driver7
        ;[extruder3]
        ;step_pin: PE6
        ;dir_pin: PA14
        ;enable_pin: !PE0
        ;heater_pin: PB11 # HE3
        ;sensor_pin: PF7 # T3

        ;[neopixel my_neopixel]
        ;pin: PB0
        ```

    </TabItem>
    <TabItem value="v1-1" label="V1.1">

        ```klipper_cfg title="printer.cfg"
        ; Driver0
        [stepper_x]
        step_pin: PF13
        dir_pin: PF12
        enable_pin: !PF14
        microsteps: 16
        rotation_distance: 40
        endstop_pin: PG6
        position_endstop: 0
        position_max: 200
        homing_speed: 50

        ; Driver1
        [stepper_y]
        step_pin: PG0
        dir_pin: PG1
        enable_pin: !PF15
        microsteps: 16
        rotation_distance: 40
        endstop_pin: PG9
        position_endstop: 0
        position_max: 200
        homing_speed: 50

        ; Driver2
        [stepper_z]
        step_pin: PF11
        dir_pin: PG3
        enable_pin: !PG5
        microsteps: 16
        rotation_distance: 8
        endstop_pin: PG10
        position_endstop: 0.5
        position_max: 200

        ; Driver3 (optional second Z motor, shared Z endstop)
        ; Other uses include a dual carriage, a second extruder motor or an MMU.
        ;[stepper_z1]
        ;step_pin: PG4
        ;dir_pin: PC1
        ;enable_pin: !PA2
        ;microsteps: 16
        ;rotation_distance: 8

        ; Driver4
        [extruder]
        step_pin: PF9
        dir_pin: PF10
        enable_pin: !PG2
        microsteps: 16
        rotation_distance: 33.500
        nozzle_diameter: 0.400
        filament_diameter: 1.750
        heater_pin: PA0 # HE0
        sensor_pin:  PF4 # T0
        sensor_type: EPCOS 100K B57560G104F
        control: pid
        pid_Kp: 22.2
        pid_Ki: 1.08
        pid_Kd: 114
        min_temp: 0
        max_temp: 250

        ; Driver5
        ;[extruder1]
        ;step_pin: PC13
        ;dir_pin: PF0
        ;enable_pin: !PF1
        ;heater_pin: PA3 # HE1
        ;sensor_pin: PF5 # T1

        ; Driver6
        ;[extruder2]
        ;step_pin: PE2
        ;dir_pin: PE3
        ;enable_pin: !PD4
        ;heater_pin: PB0 # HE2
        ;sensor_pin: PF6 # T2

        ; Driver7
        ;[extruder3]
        ;step_pin: PE6
        ;dir_pin: PA14
        ;enable_pin: !PE0
        ;heater_pin: PB11 # HE3
        ;sensor_pin: PF7 # T3

        ;[neopixel my_neopixel]
        ;pin: PB10
        ```

    </TabItem>
</Tabs>

#### MAX31865

使用板载 MAX31865 时，先断电，按[拨码表](./octopus-pro-hardware.md#max-31865)设置开关并接好探头。在 `[extruder]` 中用以下配置替换原有的 `sensor_type` 和 `sensor_pin`。若已设置 `pullup_resistor`，请删除该项。保留对应板号的 `heater_pin`。

以下示例适用于两线 PT100。

```klipper_cfg title="printer.cfg"
sensor_type: MAX31865
sensor_pin: PF8
spi_bus: spi1
rtd_nominal_r: 100
rtd_reference_r: 430
rtd_num_of_wires: 2
```

- 使用 PT1000 时，将 `rtd_nominal_r` 改为 `1000`，将 `rtd_reference_r` 改为 `4300`。
- 使用四线 PT100 或 PT1000 时，将 `rtd_num_of_wires` 改为 `4`。

#### 耗材传感器

```klipper_cfg title="printer.cfg"
[filament_switch_sensor material_0]
switch_pin: PG12

[filament_switch_sensor material_1]
switch_pin: PG13

[filament_switch_sensor material_2]
switch_pin: PG14

[filament_switch_sensor material_3]
switch_pin: PG15
```

#### 热床

```klipper_cfg title="printer.cfg"
[heater_bed]
heater_pin: PA1
sensor_pin: PF3 # TB
sensor_type: ATC Semitec 104GT-2
control: watermark
min_temp: 0
max_temp: 130
```

#### 风扇

```klipper_cfg title="printer.cfg"
[fan]
pin: PA8

;[heater_fan fan1]
;pin: PE5

;[heater_fan fan2]
;pin: PD12

;[heater_fan fan3]
;pin: PD13

;[heater_fan fan4]
;pin: PD14

;[controller_fan fan5]
;pin: PD15
```

#### 驱动配置

```klipper_cfg title="printer.cfg"
;[tmc2209 stepper_x]
;uart_pin: PC4
;#diag_pin: PG6
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 stepper_y]
;uart_pin: PD11
;#diag_pin: PG9
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 stepper_z]
;uart_pin: PC6
;#diag_pin: PG10
;run_current: 0.650
;stealthchop_threshold: 999999

;[tmc2209 stepper_z1]
;uart_pin: PC7
;#diag_pin: PG11
;run_current: 0.650
;stealthchop_threshold: 999999

;[tmc2209 extruder]
;uart_pin: PF2
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 extruder1]
;uart_pin: PE4
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 extruder2]
;uart_pin: PE1
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2209 extruder3]
;uart_pin: PD3
;run_current: 0.800
;stealthchop_threshold: 999999

;#######################################
; TMC2130 configuration
;#######################################

;[tmc2130 stepper_x]
;cs_pin: PC4
;spi_bus: spi1
;#diag1_pin: PG6
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 stepper_y]
;cs_pin: PD11
;spi_bus: spi1
;#diag1_pin: PG9
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 stepper_z]
;cs_pin: PC6
;spi_bus: spi1
;#diag1_pin: PG10
;run_current: 0.650
;stealthchop_threshold: 999999

;[tmc2130 stepper_z1]
;cs_pin: PC7
;spi_bus: spi1
;#diag1_pin: PG11
;run_current: 0.650
;stealthchop_threshold: 999999

;[tmc2130 extruder]
;cs_pin: PF2
;spi_bus: spi1
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 extruder1]
;cs_pin: PE4
;spi_bus: spi1
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 extruder2]
;cs_pin: PE1
;spi_bus: spi1
;run_current: 0.800
;stealthchop_threshold: 999999

;[tmc2130 extruder3]
;cs_pin: PD3
;spi_bus: spi1
;run_current: 0.800
;stealthchop_threshold: 999999
```


### 首次通电检查

1. 先核对温度传感器类型和加热引脚。保持加热负载断开，确认喷嘴和热床的读数接近室温。
2. 执行 `QUERY_ENDSTOPS`，逐个触发限位开关并检查状态变化。用 `STEPPER_BUZZ STEPPER=stepper_x` 测试 X 轴，再逐轴检查其他电机。确认方向和限位正确后再归零。
3. 断电后接回加热负载。分别测试喷嘴和热床，确认只有对应的温度上升。若未下达加热指令就开始升温，立即断电。
