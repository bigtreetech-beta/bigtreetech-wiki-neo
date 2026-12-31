# Panda Revo X1 Hotend

<PurchaseCard
    product="Panda Revo X1 Hotend"
    store="biqu"
    href="https://biqu.equipment/products/biqu-panda-hotend?variant=40464525492322"
/>

<div class="div-table">

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_Title.webp').default} width="40%" class="right-image"/>

## 产品简介

与 E3D 共同开发的 Panda Revo 支持 30 秒免工具更换喷嘴，配备 Revo™ HF 喷嘴和 60W 加热器核心，最大体积流量可达 40mm³/s。与 Bambu Lab 的 X1 打印机完全兼容。提升您的打印体验！

## 功能亮点

- 与 E3D 共同开发，集成 E3D RapidChange Revo™ 生态系统，与除 Revo™ 皮带喷嘴外的所有 Revo™ 喷嘴兼容。
- 采用 E3D 定制的 NTC100k 热敏电阻的 60W 加热器芯，满足高速高流量打印的功率要求。
- 配有 0.4mm Revo™ 高流量喷嘴，超高流量。
- 徒手快速更换喷嘴 30 秒。
- 可单独更换喷嘴，无需更换整个热端。
- 与 Bambu Lab 的 X1 系列打印机兼容。

</div>

:::warning

在使用和冷却过程中，有可能烫伤你的手。

您的 HotEnd 和打印机由您负责。我们不对因使用，误用或滥用我们的产品而造成的损害负责。

Revo 喷嘴应在不使用工具的情况下用手固定，在开始打印之前，确保喷嘴完全拧紧。

Revo 喷嘴必须在室温下固定，以避免烧伤。

:::

## 规格

| 长度           | 47.3mm              |
| -------------- | ------------------- |
| **包装尺寸**   | **95x66x28mm**      |
| **最高温度**   | **$300\,^\circ\mathrm{C}$**            |
| **最大流量**   | **40mm³/s**         |
| **喷嘴材料**   | **黄铜**            |
| **喷嘴直径**   | **0.4mm**           |
| **喷嘴型号**   | **E3D Revo™ 高流量** |
| **加热器电压** | **24V**             |
| **加热器功率** | **60W**             |
| **热敏电阻**   | **NTC100k**         |
| **兼容性**     | **Bambu Lab X1C**   |

| 包装清单                             | 数量  |
| ------------------------------------ | ----- |
| **散热器**                           | **1** |
| **X1 的加热器芯组件（带弹簧和套筒）** | **1** |
| **0.4mm Revo™ 高流量喷嘴**            | **1** |
| **BIQU X E3D 贴纸**                   | **1** |

:::info[3D 模型]

https://github.com/bigtreetech/Panda_Revo/tree/master/3D

:::

## 安装指南

### X1的安装视频教程

[在 YouTube 上观看安装视频](https://www.youtube.com/watch?v=OCwElVVaNM4)

### 完整的热端组件

（不包括冷却风扇）用于 X1 系列打印机。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In1.webp').default} width="80%"/>

该图像显示 X1 系列打印机的"完整热端部件"，不包括冷却风扇以供后续部件参考。

### 安全警示

:::warning

在对打印机或其电子设备进行任何维护之前，请始终关闭电源并断开打印机的连接，以防止短路和潜在损坏。在拆卸热端等零件时，这一点尤为重要，因为如果打印机打开，裸露的电线和组件可能会造成电气损坏。如有任何问题或疑问，请联系我们的支持团队寻求帮助。

:::

### 所需的工具和零件

- H2.0 六角扳手
- 常用的热端冷却风扇
- 常用的安装螺钉（用于散热器和冷却风扇）

### 准备工作

用切割杆手动切割灯丝，确保喷嘴温度已冷却至 $50\,^\circ\mathrm{C}$ 以下，并关闭打印机电源。

### 拆卸

**步骤 1：拆卸前壳体**

从前盖灯板上拔下工具头 LED 电缆，然后取下前盖。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In2.webp').default} width="80%"/>

**步骤 2：断开电缆**

:::note

在尝试断开 X1/X1C 上的热敏电阻连接器之前，请确保按下卡扣/闩锁将其打开。热敏电阻插头配备了一个卡扣/栓锁，这与风扇和加热棒连接器不同。在断开热敏电阻连接器之前，如果忽略打开锁扣/闩锁，可能会损坏热敏电阻插头和/或 PCB 连接器。

:::

断开热端风扇和加热棒连接器与板的连接，然后将电线从下图所示的夹子中滑出（用红色箭头指示），将其拆下。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In3.webp').default} width="80%"/>

**步骤 3：拆除热端组件**

用 H2.0 六角扳手拆下 2 个螺钉，然后轻轻向下拉，取下热端组件。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In4.webp').default} width="80%"/>

**步骤 4：转移散热器风扇**

拧松固定风扇的两个螺钉以卸下散热器风扇。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In5.webp').default} width="80%"/>

并将其安装到您的全新 Panda Revo 上。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In6.webp').default} width="80%"/>

确保根据图片将电缆放置在电缆导槽中，使 HeaterCore 套管的平面与散热器的侧面平行。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In7.webp').default} width="80%"/>

下图显示了"完整的热端组件"，供您参考。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In8.webp').default} width="80%"/>

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In9.webp').default} width="80%"/>

### 装配

**步骤 1：安装 Panda Revo Hotend**

将 Panda Revo hotend 组件插入挤出机，然后拧紧 2 个螺钉。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In10.webp').default} width="80%"/>

:::warning

确保使用 H2.0 六角扳手牢固地拧紧 hotend 螺钉，避免过度拧紧。

:::

**步骤 2：连接热端电缆**

将加热棒电缆重新插入夹子。

连接非常小的 2 针热敏电阻插头，4 针 hotend 冷却风扇插头，最后连接较大的 2 针陶瓷加热器插头。

把电线塞回夹子里。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In11.webp').default} width="80%"/>

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In12.webp').default} width="80%"/>

**步骤 3：安装前壳体**

将工具头 LED 电缆接回前盖灯板，然后装回前盖。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In13.webp').default} width="80%"/>

## 如何验证

打开打印机电源并运行设备的**校准**过程。如果流程通过，则表示操作已成功。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In14.webp').default} width="80%"/>

## 切片器设置

**喷嘴尺寸参数**

[E3D Revo 体积流量参考](https://e3d-online.com/pages/revo-support-volumetric-flow-rates)

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_Nozzle.webp').default} width="80%"/>

单击编辑图标，打开耗材设置。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In15.webp').default} width="80%"/>

将 **耗材** 下的 **最大体积速度**更改为 35-40 左右，具体取决于您使用的耗材。

如果观察到挤出不足的迹象，请降低此数字，直到恢复打印质量。

<ImageView src={require('./img/Panda_Revo_X1_Hotend/Panda_Revo_X1_Hotend_In16.webp').default} width="80%"/>
