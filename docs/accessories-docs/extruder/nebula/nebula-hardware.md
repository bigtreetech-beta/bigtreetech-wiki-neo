---
sidebar_position: 2
---

# Nebula 硬件

## 模型下载

:::info[3D 参考文件]

Nebula 3D 建模参考文件 [bigtreetech/Nebula/3D Model/Reference Cad Model](https://github.com/bigtreetech/Nebula/tree/master/3D%20Model/Reference%20Cad%20Model)

:::

:::info[挤出机适配件下载]

Stealthburner 适配件 [bigtreetech/Nebula/3D Model/Stealthburner](https://github.com/bigtreetech/Nebula/tree/master/3D%20Model/Stealthburner)

EVA3 适配件 [bigtreetech/Nebula/3D Model/EVA3](https://github.com/bigtreetech/Nebula/tree/master/3D%20Model/EVA3)

:::

## 外观尺寸

外形尺寸（X / Y / Z）为 $52.73\,\mathrm{mm} \times 36.5\,\mathrm{mm} \times 54.82\,\mathrm{mm}$。

<ImageView
    src={require('./img/nebula_dimensions.png').default}
    alt="nebula" width="60%"
/>

## 挤出机调节

:::warning

调节螺钉转到限位后，请勿继续用力，以免损坏挤出机。

:::

<div class="div-table">

<ImageView
    src={require('./img/nebula_adjusting.png').default}
    alt="nebula" width="35%" class="right-image"
/>

使用较硬的耗材时，逆时针向 `–` 方向旋转调节螺钉，减小齿轮间距，增大夹紧力。使用柔性耗材时，顺时针向 `+` 方向旋转，增大间距，减小夹紧力。

</div>

## Nebula Pin

:::warning[接线前请断电]

五针接口的 `5V` 引脚只能接 5 V 直流电源。电机线应接到步进电机驱动器的输出端。严禁将 24 V 电源直接接到 `5V` 引脚或电机绕组。

:::

<div class="div-table">

<ImageView
    src={require('./img/nebula_pin.png').default}
    alt="nebula" width="60%" class="right-image"
/>

| 引脚 | 功能 |
| --- | --- |
| 5V | 5 V 直流电源输入 |
| GND | 电源地 |
| FS | 挤出机耗材传感器 |
| GB | Nebula 顶部按钮 |
| RGB | NeoPixel 信号输入 |

</div>

## Nebula 电机规格

<div class="div-table">

<ImageView
    src={require('./img/nebula_motor.png').default}
    alt="nebula" width="60%" class="right-image"
/>

| 参数 | 规格 |
| --- | --- |
| 相数 | 2 |
| 步距角 | $1.8^\circ$ |
| 绕组额定电压 | 2.4 V DC |
| 额定电流 | 1.0 A DC |
| 保持转矩 | $\geq 110\,\mathrm{mN\cdot m}$ |
| 相电阻 | $2.4\,\Omega \pm 10\%$（$20\,^\circ\mathrm{C}$） |
| 相电感 | $1.7\,\mathrm{mH} \pm 20\%$（1 kHz） |
| 转向（轴伸向看） | A-AB-B-CW |
| 转动惯量 | $15\,\mathrm{g\cdot cm^2}$ |
| 电机重量 | 0.1 kg |
| 绝缘等级 | Class F |

</div>

## Nebula 结构

<ImageView src={require('./img/nebula_view.png').default} width="100%"/>

| 编号 | 部件名称 | 编号 | 部件名称 |
| --- | --- | --- | --- |
| 1 | 电机 | 15 | 惰轮 |
| 2 | 齿圈盘 | 16 | 3-5-6 PEEK 轴承 |
| 3 | 行星小齿轮 | 17 | 扳手 |
| 4 | MR85ZZ 轴承 | 18 | 挤出齿轮 |
| 5 | 行星架 | 19 | 耗材传感器模块 |
| 6 | 14 齿齿轮 | 20 | 滚花销钉（3x11） |
| 7 | MF128ZZ 轴承 | 21 | 3-5-10 PEEK 轴承 |
| 8 | 后壳 | 22 | 右透镜 |
| 9 | 配电板 | 23 | 前壳 |
| 10 | 卡扣 | 24 | 左透镜 |
| 11 | 卡爪 | 25 | M3x25 沉头内六角螺丝 |
| 12 | M2x4 螺丝 | 26 | 透盖 |
| 13 | 调节螺钉 | 27 | 磁吸盖框 |
| 14 | 弹簧 |  |  |
