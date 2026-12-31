---
sidebar_position: 3
description: Manta M8P V2 固件配置
---

# Manta M8P V2 固件配置

## 准备工作

1. 安装核心板，按型号写入系统。请参阅 [Raspberry Pi CM4 / CM5 系统写入](../manta-core-image-rpi.md) 或 [CB1 系统写入与网络配置](../../iot-series/iot-cb1/iot-cb1-firmware.md)。
2. 在上位机安装 Klipper，然后按 [Manta M8P V2 烧录指南](../manta-m8p-firmware-h723.md) 编译并写入主板固件。

## 配置主板连接

### USB

在上位机运行以下命令，将主板的完整设备路径填入 `printer.cfg` 中 `[mcu]` 的 `serial:`。

```bash
ls /dev/serial/by-id/*
```

若未找到主板，请检查 MCU 是否已启动，编译时是否选择了 USB 通信。

### USB 转 CAN 桥接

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

<ResourceCard
    title="Manta M8P V2.0 Klipper 配置示例"
    fileUrl="https://github.com/bigtreetech/Manta-M8P/blob/master/V2.0/Firmware/generic-bigtreetech-manta-m8p-V2_0.cfg"
    fileName="generic-bigtreetech-manta-m8p-V2_0.cfg"
/>

### 首次归零前检查

1. 使用机械限位时，执行 `QUERY_ENDSTOPS`，逐个按下并松开开关，每次都重新查询。确认只有对应限位从 `open` 变为 `TRIGGERED`，松开后恢复。使用无感归零的轴需单独配置虚拟限位并调试灵敏度。
2. 将各轴移到有活动余量的位置。执行 `STEPPER_BUZZ STEPPER=stepper_x`，确认该电机先按预期方向转动再返回。CoreXY 机型单独测试一台 XY 电机时，工具头会沿对角线移动。替换电机名称，逐个检查其余运动轴电机。双 Z 机型还需确认两侧升降方向一致。确认限位和方向正确后再归零。
