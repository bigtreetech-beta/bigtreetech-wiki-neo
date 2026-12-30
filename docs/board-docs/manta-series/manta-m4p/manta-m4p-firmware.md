---
sidebar_position: 3
description: Manta M4P 固件配置
---

# Manta M4P 固件配置

## 准备工作

1. 断电安装核心板。使用 CM4 时，按 [CM4 系统写入与外设配置](../manta-core-image-rpi.md) 写入系统并启用 SSH。使用 CB1 时，按 [CB1 系统写入与网络配置](../../iot-series/iot-cb1/iot-cb1-firmware.md) 操作。
2. 通过 SSH 登录上位机。若系统未预装所需组件，可参考 [Klipper 安装指南](https://www.klipper3d.org/Installation.html)，用 [KIAUH](https://github.com/dw-0/kiauh) 的 `Install` 菜单依次安装 Klipper，Moonraker 和一个网页界面（Mainsail 或 Fluidd）。单台打印机只需一个 Klipper 实例和一个 Moonraker 实例。跳过已安装的组件。
3. 查看主板上的 MCU 丝印，按芯片型号选择固件。

    - **STM32G0B1**：按 [Manta M4P 烧录指南](../manta-m4p-firmware-g0b1.md) 编译并写入固件。
    - **STM32G0B0**：在 `make menuconfig` 中将 `Processor model` 设为 `STM32G0B0`。烧录前请核对该硬件版本的引导程序偏移和晶振频率，切勿刷入 STM32G0B1 固件。

## 配置主板连接

### USB

在上位机运行以下命令，将主板的完整设备路径填入 `printer.cfg` 中 `[mcu]` 的 `serial:`。

```bash
ls /dev/serial/by-id/*
```

若未找到主板，请检查 MCU 是否已启动，编译时是否选择了 USB 通信。

## Klipper 配置参考

1. 在浏览器中打开上位机的 Mainsail 或 Fluidd 界面，进入配置文件列表。已有 `printer.cfg` 时，先下载备份。
2. 首次配置时，下载[通用配置](https://github.com/bigtreetech/Manta-M4P/blob/master/Firmware/Klipper/generic-bigtreetech-manta-m4p.cfg)或 [Voron 0 配置](https://github.com/bigtreetech/Manta-M4P/blob/master/Firmware/Klipper/generic-bigtreetech-manta-m4p-voron0.cfg)，上传到配置目录并命名为 `printer.cfg`。已有可用配置时，只合并所需设置。

    如果原配置中有 `[include mainsail.cfg]` 或 `[include fluidd.cfg]`，请在新配置中保留对应的引用，并确认引用的文件仍在配置目录中。
3. 将上一步查到的 USB 路径填入 `[mcu]` 的 `serial:`。按实际接线核对引脚，设置各轴行程和温度传感器类型。
4. 使用 Voron 0 配置时，还需补齐下表中的四项。删除所用参数行开头的 `#`。每个电机只启用一行 `run_current`，按电机型号设置运行电流有效值（A RMS）。

    | 配置段 | 参数 | 对应硬件 |
    | --- | --- | --- |
    | `[tmc2209 stepper_z]` | `run_current` | Z 轴电机 |
    | `[tmc2209 extruder]` | `run_current` | 挤出机电机 |
    | `[extruder]` | `sensor_type` | 热端温度传感器型号 |
    | `[heater_bed]` | `sensor_type` | 热床温度传感器型号 |

    按挤出机电机的步距角检查 `[extruder]` 中的 `full_steps_per_rotation`。1.8 度电机使用默认值 `200`，可保留注释。0.9 度电机需删除该行开头的 `#`，并改为 `full_steps_per_rotation: 400`。

5. 保存后执行 `RESTART`。确认 Klipper 就绪且喷嘴和热床读数接近室温，再测试加热和运动。

### 首次归零前检查

1. 使用机械限位时，执行 `QUERY_ENDSTOPS`，逐个按下并松开开关，每次都重新查询。确认只有对应限位从 `open` 变为 `TRIGGERED`，松开后恢复。使用无感归零的轴需单独配置虚拟限位并调试灵敏度。
2. 将各轴移到有活动余量的位置。执行 `STEPPER_BUZZ STEPPER=stepper_x`，确认该电机先按预期方向转动再返回。CoreXY 机型单独测试一台 XY 电机时，工具头会沿对角线移动。替换电机名称，逐个检查其余运动轴电机。双 Z 机型还需确认两侧升降方向一致。确认限位和方向正确后再归零。

### ADXL345

按[接线图](./manta-m4p-hardware.md#adxl345)将传感器接到 M4P 的 SPI 接口。在 `printer.cfg` 中添加或更新以下配置。

```klipper_cfg title="printer.cfg"
[adxl345]
cs_pin: PD9
spi_bus: spi1
```

保存后执行 `RESTART`，再执行 `ACCELEROMETER_QUERY`。正常时会返回三个轴的加速度值。
