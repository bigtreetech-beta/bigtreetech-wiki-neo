---
sidebar_position: 2
description: H2 V2X 安装尺寸，耗材调节和电机规格
---

# H2 V2X 硬件

## 模型下载

- [3D 参考模型](https://github.com/bigtreetech/H2-V2X/tree/master/3D%20Model/Reference%20Cad%20Model)
- [StealthBurner 适配件](https://github.com/bigtreetech/H2-V2X/tree/master/3D%20Model/Stealthburner)
- [EVA3 适配件](https://github.com/bigtreetech/H2-V2X/tree/master/3D%20Model/EVA3)

## 外观尺寸

外形尺寸（X / Y / Z）为 $53.9 \times 37.88 \times 51.52$ mm。

<ImageView src={require('./img/H2V2X_Dimension1.png').default} width="60%"/>

<ImageView src={require('./img/H2V2X_Dimension2.png').default} width="60%"/>

## 挤出机调节

### 调整夹紧力

逆时针旋转调节螺钉可提高夹紧力，顺时针旋转可降低夹紧力。

:::warning

螺钉转到限位后，请勿继续用力，以免损坏挤出机。

:::

<ImageView src={require('./img/H2V2X_Filament1.png').default} width="45%"/>

### 松开和锁紧耗材

将拨杆拨到图中位置 2，松开耗材。装入耗材后，将拨杆拨回位置 1，锁紧耗材。

<ImageView src={require('./img/h2-v2x-release.webp').default} width="45%"/>

## 挤出机元件耐温

以下是单个部件的耐温上限，不能用作整机工作温度或腔温设定值。

| 部件 | 最高温度 |
| --- | --- |
| 电机 | $130\,^\circ\mathrm{C}$ |
| 轴承 | $100\,^\circ\mathrm{C}$ |

## 电机规格

H2 V2X 不兼容标准 NEMA 14 电机。

<ImageView src={require('./img/H2V2X_motor1.png').default} width="60%"/>

| 参数 | 规格 |
| --- | --- |
| 额定电压 | 3.45 V DC |
| 每相额定电流 | 1.5 A |
| 相数 | 2 |
| 绕组直流电阻 | $2.3\,\Omega \pm 10\%$（$25\,^\circ\mathrm{C}$） |
| 绕组电感 | $2.0\,\mathrm{mH} \pm 20\%$ |
| 保持转矩 | $\geq 110\,\mathrm{mN\cdot m}$ |
| 定位转矩（参考值） | $7\,\mathrm{mN\cdot m}$ |
| 绝缘电阻 | $\geq 100\,\mathrm{M\Omega}$（500 V DC） |
| 绝缘等级 | Class B |

## H2 V2X 结构图

<ImageView src={require('./img/h2-v2x-component-light.png').default} width="100%" style={{backgroundColor: 'white'}}/>

| 编号 | 部件名称 | 编号 | 部件名称 |
| --- | --- | --- | --- |
| 1 | 挤出机电机 | 11 | PTFE 管 |
| 2 | 主齿轮 | 12 | 销钉 |
| 3 | 齿轮箱 | 13 | 滚子轴承 |
| 4 | 682XZZ 轴承 | 14 | 调节螺钉 |
| 5 | 673ZZ 轴承 | 15 | M2.5 螺母 |
| 6 | M3x4 杯头内六角螺丝 | 16 | 弹簧 |
| 7 | 从动齿轮 | 17 | 惰轮 |
| 8 | 输出齿轮 | 18 | 前盖 |
| 9 | 挤出齿轮 | 19 | M3x35 固定螺丝 |
| 10 | 拨杆 | | |
