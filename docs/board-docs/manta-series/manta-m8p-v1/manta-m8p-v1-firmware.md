---
sidebar_position: 3
description: Manta M8P V1 固件配置
---

# Manta M8P V1 固件配置

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## 准备工作

1. 安装核心板，按型号写入系统。请参阅 [Raspberry Pi CM4 / CM5 系统写入](../manta-core-image-rpi.md) 或 [CB1 系统写入与网络配置](../../iot-series/iot-cb1/iot-cb1-firmware.md)。
2. 在上位机安装 Klipper，然后按 [Manta M8P V1 烧录指南](../manta-m8p-firmware-g0b1.md) 编译并写入主板固件。

## 配置主板连接

### USB

在上位机运行以下命令，将主板的完整设备路径填入 `printer.cfg` 中 `[mcu]` 的 `serial:`。

```bash
ls /dev/serial/by-id/*
```

若未找到主板，请检查 MCU 是否已启动，编译时是否选择了 USB 通信。

### USB 转 CAN 桥接（仅 V1.1）

桥接模式下，主板不会出现在 `/dev/serial/by-id/` 中。总线上至少还需一个正常工作的 CAN 节点，并在总线两端各接一个 120 欧姆终端电阻。

按 [Klipper CAN 配置说明](https://www.klipper3d.org/CANBUS.html) 设置上位机的 `can0`。确认接口已启用，首次连接时查询未初始化的节点。

```bash
ip link show can0
~/klippy-env/bin/python ~/klipper/scripts/canbus_query.py can0
```

查询结果只列出未初始化的节点。若有多个 UUID，请对照已记录的工具板 UUID，逐一核对设备。请勿按显示顺序判断主板的 UUID。

在 `[mcu]` 中删除 `serial:`，将 `canbus_uuid:` 设为已确认的主板 UUID。

## Klipper 配置参考

先备份 `printer.cfg`。按主板版本和实际接线核对引脚，填入实际的 MCU 连接信息，并按打印机参数设置各轴行程和温度传感器类型。保存后执行 `RESTART`，确认 Klipper 就绪且喷嘴和热床读数接近室温，再测试加热和运动。

若两台 Z 轴电机分别接在 MOTOR3 和 MOTOR4 且共用限位开关，请取消 `[stepper_z1]` 段的注释，按驱动型号启用对应的 TMC 配置段。若两台电机共用一个驱动，请保留 `stepper_z1` 相关配置的注释。

示例中两台电机型号相同，两路 `run_current` 均设为 `0.650`（0.650 A 有效值）。请按实际电机的额定电流和驱动器的限制调整。首次归零前，确认两侧升降方向一致。

`[extruder1]` 至 `[extruder3]` 仅列出引脚。使用额外的挤出机时，请按实际硬件补齐电机参数，喷嘴和耗材直径，温度传感器类型，温控参数及温度限制。

示例中的 `[bltouch]` 和 `[probe]` 仅列出引脚。按探针类型选择其中一段，填写 `z_offset`。已校准的探针请保留原值。若用探针归零 Z 轴，请将 `[stepper_z]` 中的 `endstop_pin` 改为 `probe:z_virtual_endstop`，删除 `position_endstop`，并确保归零时探针位于热床上方。首次归零前，用 `QUERY_PROBE` 检查探针触发前后的状态。测试 BLTouch 时，先依次执行 `BLTOUCH_DEBUG COMMAND=pin_down` 和 `BLTOUCH_DEBUG COMMAND=touch_mode`，测试后执行 `BLTOUCH_DEBUG COMMAND=pin_up`。首次安装时，确认归零正常后再执行 `PROBE_CALIBRATE` 校准偏移量。

<Tabs groupId="m8p-v1-board" queryString="board">
    <TabItem value="v1-1" label="Manta M8P V1.1" default>

        <ResourceCard
            title="Manta M8P V1.1 官方配置示例"
            fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/Firmware/Klipper/generic-bigtreetech-manta-m8p-V1_1.cfg"
            fileName="generic-bigtreetech-manta-m8p-V1_1.cfg"
        />

        V1.1 的 `FAN4` 是两线接口。在下载的配置文件中启用 `[heater_fan fan4]` 时，使用 `pin: PE4`，不要启用 `tachometer_pin: PC13`。

        <details>
            <summary>查看完整的 printer.cfg 示例</summary>

        ```klipper_cfg title="printer.cfg"
        ; This file contains common pin mappings for the BIGTREETECH Manta M8P V1.1
        ; To use this config, the firmware should be compiled for the
        ; STM32G0B1 with a "8KiB bootloader" and USB communication.

        ; See docs/Config_Reference.md for a description of parameters.

        ; Motor1
        [stepper_x]
        step_pin: PE2
        dir_pin: PB4
        enable_pin: !PC11
        microsteps: 16
        rotation_distance: 40
        endstop_pin: ^PF3
        position_endstop: 0
        position_max: 235
        homing_speed: 50

        ; Motor2
        [stepper_y]
        step_pin: PF12
        dir_pin: PF11
        enable_pin: !PB3
        microsteps: 16
        rotation_distance: 40
        endstop_pin: ^PF4
        position_endstop: 0
        position_max: 235
        homing_speed: 50

        ; Motor3
        [stepper_z]
        step_pin: PD7
        dir_pin: !PD6
        enable_pin: !PF10
        microsteps: 16
        rotation_distance: 8
        endstop_pin: ^PF5
        position_endstop: 0
        position_max: 270
        position_min: -5.0
        homing_speed: 8
        second_homing_speed: 3
        homing_retract_dist: 3

        ; Motor4 (optional second Z motor, shared Z endstop)
        ; Other uses include a dual carriage, a second extruder motor or an MMU.
        ;[stepper_z1]
        ;step_pin: PD3
        ;dir_pin: PD2
        ;enable_pin: !PD5
        ;microsteps: 16
        ;rotation_distance: 8

        ; Motor5
        [extruder]
        step_pin: PC9
        dir_pin: PC8
        enable_pin: !PD1
        microsteps: 16
        rotation_distance: 33.500
        nozzle_diameter: 0.4
        filament_diameter: 1.75
        heater_pin: PE3 # HE0
        sensor_pin: PA1 # T0
        sensor_type: Generic 3950
        control: pid
        pid_Kp: 22.2
        pid_Ki: 1.08
        pid_Kd: 114
        min_temp: 0
        max_temp: 250

        ; End-Stop 5
        ;[filament_switch_sensor material_0]
        ;switch_pin: PC1

        ; Motor6
        ;[extruder1]
        ;step_pin: PA10
        ;dir_pin: PA14
        ;enable_pin: !PA15
        ;heater_pin: PB5 # HE1
        ;sensor_pin: PA2 # T1

        ; End-Stop 6
        ;[filament_switch_sensor material_1]
        ;switch_pin: PC2

        ; Motor7
        ;[extruder2]
        ;step_pin: PD11
        ;dir_pin: PD9
        ;enable_pin: !PD15
        ;heater_pin: PB6 # HE2
        ;sensor_pin: PA3 # T2

        ; Motor8
        ;[extruder3]
        ;step_pin: PD8
        ;dir_pin: PC6
        ;enable_pin: !PC7
        ;heater_pin: PE1 # HE3
        ;sensor_pin: PA4 # T3

        [heater_bed]
        heater_pin: PB7
        sensor_pin: PA0 # TB
        sensor_type: ATC Semitec 104GT-2
        control: watermark
        min_temp: 0
        max_temp: 130

        ; Fan0
        [fan]
        pin: PE6

        ; Fan1
        ;[heater_fan fan1]
        ;pin: PE0

        ; Fan2
        ;[heater_fan fan2]
        ;pin: PC12

        ; Fan3
        ;[heater_fan fan3]
        ;pin: PE5

        ; Fan4
        ;[heater_fan fan4]
        ;pin: PE4

        ; Fan5
        ;[heater_fan fan5]
        ;pin: PB8
        ;tachometer_pin: PC14

        ; Fan6
        ;[heater_fan fan6]
        ;pin: PB9
        ;tachometer_pin: PC15

        [mcu]
        serial: /dev/serial/by-id/usb-Klipper_Klipper_firmware_12345-if00

        [printer]
        kinematics: cartesian
        max_velocity: 300
        max_accel: 3000
        max_z_velocity: 5
        max_z_accel: 100

        ;#######################################
        ; TMC2209 configuration
        ;#######################################

        ; Motor1
        ;[tmc2209 stepper_x]
        ;uart_pin: PC10
        ;#diag_pin: PF3
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor2
        ;[tmc2209 stepper_y]
        ;uart_pin: PF13
        ;#diag_pin: PF4
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor3
        ;[tmc2209 stepper_z]
        ;uart_pin: PF9
        ;#diag_pin: PF5
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor4
        ;[tmc2209 stepper_z1]
        ;uart_pin: PD4
        ;#diag_pin: PC0
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor5
        ;[tmc2209 extruder]
        ;uart_pin: PD0
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor6
        ;[tmc2209 extruder1]
        ;uart_pin: PF8
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor7
        ;[tmc2209 extruder2]
        ;uart_pin: PD14
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor8
        ;[tmc2209 extruder3]
        ;uart_pin: PD10
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ;#######################################
        ; TMC2130 configuration
        ;#######################################

        ; Motor1
        ;[tmc2130 stepper_x]
        ;cs_pin: PC10
        ;spi_bus: spi1
        ;#diag1_pin: PF3
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor2
        ;[tmc2130 stepper_y]
        ;cs_pin: PF13
        ;spi_bus: spi1
        ;#diag1_pin: PF4
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor3
        ;[tmc2130 stepper_z]
        ;cs_pin: PF9
        ;spi_bus: spi1
        ;#diag1_pin: PF5
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor4
        ;[tmc2130 stepper_z1]
        ;cs_pin: PD4
        ;spi_bus: spi1
        ;#diag1_pin: PC0
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor5
        ;[tmc2130 extruder]
        ;cs_pin: PD0
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor6
        ;[tmc2130 extruder1]
        ;cs_pin: PF8
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor7
        ;[tmc2130 extruder2]
        ;cs_pin: PD14
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor8
        ;[tmc2130 extruder3]
        ;cs_pin: PD10
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        [board_pins]
        aliases:
            ; EXP1 header
            EXP1_1=PE9, EXP1_2=PE10,
            EXP1_3=PE11, EXP1_4=PE12,
            EXP1_5=PE13, EXP1_6=PE14,    # Slot in the socket on this side
            EXP1_7=PE15, EXP1_8=PB10,
            EXP1_9=<GND>, EXP1_10=<5V>,

            ; EXP2 header
            EXP2_1=PB14, EXP2_2=PB13,
            EXP2_3=PF7, EXP2_4=PB12,
            EXP2_5=PE7, EXP2_6=PB11,      # Slot in the socket on this side
            EXP2_7=PE8, EXP2_8=<RST>,
            EXP2_9=<GND>, EXP2_10=<NC>

        ; See the sample-lcd.cfg file for definitions of common LCD displays.

        ;[bltouch]
        ;sensor_pin: PB2
        ;control_pin: PB1

        ; Proximity switch
        ;[probe]
        ;pin: PF6

        ;[output_pin ps_on_pin]
        ;pin: PC3

        ;[neopixel my_neopixel_1]
        ;pin: PA9

        ;[neopixel my_neopixel_2]
        ;pin: PB15

        ; [hall_filament_width_sensor]
        ; adc1: PC5
        ; adc2: PB0
        ```

        </details>
    </TabItem>
    <TabItem value="v1-0" label="Manta M8P V1.0">

        <ResourceCard
            title="Manta M8P V1.0 官方配置示例"
            fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V1.0_V1.1/Firmware/Klipper/generic-bigtreetech-manta-m8p-V1_0.cfg"
            fileName="generic-bigtreetech-manta-m8p-V1_0.cfg"
        />

        <details>
            <summary>查看完整的 printer.cfg 示例</summary>

        ```klipper_cfg title="printer.cfg"
        ; This file contains common pin mappings for the BIGTREETECH Manta M8P
        ; To use this config, the firmware should be compiled for the
        ; STM32G0B1 with a "8KiB bootloader" and USB communication.

        ; See docs/Config_Reference.md for a description of parameters.

        ; Motor1
        [stepper_x]
        step_pin: PE2
        dir_pin: PB4
        enable_pin: !PC11
        microsteps: 16
        rotation_distance: 40
        endstop_pin: ^PF3
        position_endstop: 0
        position_max: 235
        homing_speed: 50

        ; Motor2
        [stepper_y]
        step_pin: PF12
        dir_pin: PF11
        enable_pin: !PB3
        microsteps: 16
        rotation_distance: 40
        endstop_pin: ^PF4
        position_endstop: 0
        position_max: 235
        homing_speed: 50

        ; Motor3
        [stepper_z]
        step_pin: PD7
        dir_pin: !PD6
        enable_pin: !PF10
        microsteps: 16
        rotation_distance: 8
        endstop_pin: ^PF5
        position_endstop: 0
        position_max: 270
        position_min: -5.0
        homing_speed: 8
        second_homing_speed: 3
        homing_retract_dist: 3

        ; Motor4 (optional second Z motor, shared Z endstop)
        ; Other uses include a dual carriage, a second extruder motor or an MMU.
        ;[stepper_z1]
        ;step_pin: PD3
        ;dir_pin: PD2
        ;enable_pin: !PD5
        ;microsteps: 16
        ;rotation_distance: 8

        ; Motor5
        [extruder]
        step_pin: PC9
        dir_pin: PC8
        enable_pin: !PD1
        microsteps: 16
        rotation_distance: 33.500
        nozzle_diameter: 0.4
        filament_diameter: 1.75
        heater_pin: PE3 # HE0
        sensor_pin: PA1 # T0
        sensor_type: Generic 3950
        control: pid
        pid_Kp: 22.2
        pid_Ki: 1.08
        pid_Kd: 114
        min_temp: 0
        max_temp: 250

        ;[filament_switch_sensor material_0]
        ;switch_pin: PC1

        ; Motor6
        ;[extruder1]
        ;step_pin: PA10
        ;dir_pin: PD15
        ;enable_pin: !PA15
        ;heater_pin: PB5 # HE1
        ;sensor_pin: PA2 # T1

        ;[filament_switch_sensor material_1]
        ;switch_pin: PC2

        ; Motor7
        ;[extruder2]
        ;step_pin: PD12
        ;dir_pin: PD11
        ;enable_pin: !PD14
        ;heater_pin: PB6 # HE2
        ;sensor_pin: PA3 # T2

        ; Motor8
        ;[extruder3]
        ;step_pin: PD10
        ;dir_pin: PD8
        ;enable_pin: !PD9
        ;heater_pin: PE1 # HE3
        ;sensor_pin: PA4 # T3

        [heater_bed]
        heater_pin: PB7
        sensor_pin: PA0 # TB
        sensor_type: ATC Semitec 104GT-2
        control: watermark
        min_temp: 0
        max_temp: 130

        ; Fan0
        [fan]
        pin: PE6

        ; Fan1
        ;[heater_fan fan1]
        ;pin: PE0

        ; Fan2
        ;[heater_fan fan2]
        ;pin: PC12

        ; Fan3
        ;[heater_fan fan3]
        ;pin: PE5

        ; Fan4
        ;[heater_fan fan4]
        ;pin: PE4
        ;tachometer_pin: PC13

        ; Fan5
        ;[heater_fan fan5]
        ;pin: PB8
        ;tachometer_pin: PC14

        ; Fan6
        ;[heater_fan fan6]
        ;pin: PB9
        ;tachometer_pin: PC15

        [mcu]
        serial: /dev/serial/by-id/usb-Klipper_Klipper_firmware_12345-if00

        [printer]
        kinematics: cartesian
        max_velocity: 300
        max_accel: 3000
        max_z_velocity: 5
        max_z_accel: 100

        ;#######################################
        ; TMC2209 configuration
        ;#######################################

        ; Motor1
        ;[tmc2209 stepper_x]
        ;uart_pin: PC10
        ;#diag_pin: PF3
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor2
        ;[tmc2209 stepper_y]
        ;uart_pin: PF13
        ;#diag_pin: PF4
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor3
        ;[tmc2209 stepper_z]
        ;uart_pin: PF9
        ;#diag_pin: PF5
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor4
        ;[tmc2209 stepper_z1]
        ;uart_pin: PD4
        ;#diag_pin: PC0
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor5
        ;[tmc2209 extruder]
        ;uart_pin: PD0
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor6
        ;[tmc2209 extruder1]
        ;uart_pin: PF8
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor7
        ;[tmc2209 extruder2]
        ;uart_pin: PD13
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor8
        ;[tmc2209 extruder3]
        ;uart_pin: PC7
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ;#######################################
        ; TMC2130 configuration
        ;#######################################

        ; Motor1
        ;[tmc2130 stepper_x]
        ;cs_pin: PC10
        ;spi_bus: spi1
        ;#diag1_pin: PF3
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor2
        ;[tmc2130 stepper_y]
        ;cs_pin: PF13
        ;spi_bus: spi1
        ;#diag1_pin: PF4
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor3
        ;[tmc2130 stepper_z]
        ;cs_pin: PF9
        ;spi_bus: spi1
        ;#diag1_pin: PF5
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor4
        ;[tmc2130 stepper_z1]
        ;cs_pin: PD4
        ;spi_bus: spi1
        ;#diag1_pin: PC0
        ;run_current: 0.650
        ;stealthchop_threshold: 999999

        ; Motor5
        ;[tmc2130 extruder]
        ;cs_pin: PD0
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor6
        ;[tmc2130 extruder1]
        ;cs_pin: PF8
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor7
        ;[tmc2130 extruder2]
        ;cs_pin: PD13
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        ; Motor8
        ;[tmc2130 extruder3]
        ;cs_pin: PC7
        ;spi_bus: spi1
        ;run_current: 0.800
        ;stealthchop_threshold: 999999

        [board_pins]
        aliases:
            ; EXP1 header
            EXP1_1=PE9, EXP1_2=PE10,
            EXP1_3=PE11, EXP1_4=PE12,
            EXP1_5=PE13, EXP1_6=PE14,    # Slot in the socket on this side
            EXP1_7=PE15, EXP1_8=PB10,
            EXP1_9=<GND>, EXP1_10=<5V>,

            ; EXP2 header
            EXP2_1=PB14, EXP2_2=PB13,
            EXP2_3=PF7, EXP2_4=PB12,
            EXP2_5=PE7, EXP2_6=PB11,      # Slot in the socket on this side
            EXP2_7=PE8, EXP2_8=<RST>,
            EXP2_9=<GND>, EXP2_10=<NC>

        ; See the sample-lcd.cfg file for definitions of common LCD displays.

        ;[bltouch]
        ;sensor_pin: PB2
        ;control_pin: PB1

        ; Proximity switch
        ;[probe]
        ;pin: PF6

        ;[output_pin ps_on_pin]
        ;pin: PC3

        ;[neopixel my_neopixel_1]
        ;pin: PC6

        ;[neopixel my_neopixel_2]
        ;pin: PA9

        ; [hall_filament_width_sensor]
        ; adc1: PC5
        ; adc2: PB0
        ```

        </details>
    </TabItem>
</Tabs>

### ADXL345

以下示例适用于 V1.1。使用 V1.0 时，请将 `cs_pin` 改为 `PB15`。

```klipper_cfg title="printer.cfg"
[adxl345]
cs_pin: PC4
spi_bus: spi1
```

### 首次归零前检查

1. 使用机械限位时，执行 `QUERY_ENDSTOPS`，逐个按下并松开开关，每次都重新查询。确认只有对应限位从 `open` 变为 `TRIGGERED`，松开后恢复。使用无感归零的轴需单独配置虚拟限位并调试灵敏度。
2. 将各轴移到有活动余量的位置。执行 `STEPPER_BUZZ STEPPER=stepper_x`，确认该电机先按预期方向转动再返回。CoreXY 机型单独测试一台 XY 电机时，工具头会沿对角线移动。替换电机名称，逐个检查其余运动轴电机。确认限位和方向正确后再归零。
