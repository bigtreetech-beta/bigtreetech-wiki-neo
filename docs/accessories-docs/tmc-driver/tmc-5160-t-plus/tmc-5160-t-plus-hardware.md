---
sidebar_position: 2
description: TMC5160T Plus 步进电机驱动模块的接线和安装注意事项
---

# TMC5160T Plus 硬件

## 尺寸

下图为不带外壳的驱动模块。

<ImageView src={require('./img/tmc-5160-t-plus-dimensions.webp').default} width="50%"/>

## 接口和功能

:::warning

接线前请断开驱动电源和主板电源，并拔下 USB 线。请勿带电插拔电机或转接板。HVIN 接反或主板输出超过 24 V 都可能烧毁驱动。

:::

<ImageView src={require('./img/tmc-5160-t-plus-pinout.webp').default} width="80%"/>

将驱动按上图方向放置，电机和电源端子位于上方。

- **MOTOR** 位于左侧。按端子丝印将电机的两组线圈分别接到 1A 和 1B 以及 2A 和 2B。
- **HVIN** 位于右侧。左端为 GND，右端为正极，接 8–60 V DC 电源。
- **FAN** 用于连接 24 V 常开风扇。保留出厂散热片，电流超过 3 A 时必须主动散热。
- **MODE** 选择通信模式。使用本产品的 SPI 固件示例时，按图中 SPI 标记取下 MODE 的两个跳线帽。

## 接口介绍

根据主板插座选择一种转接板。两种接法都要单独连接 HVIN。

### 使用标准驱动接口

以 SKR 3 为例，将 TMC Driver Adaptor 的 EN 与插座的 EN 对齐。插入转接板，用配套线束连接驱动上的标准接口。按图核对 GND 和 24 V 的位置。

<ImageView src={require('./img/tmc-5160-t-plus-skr-3.webp').default} width="85%"/>

### 使用 EZ 驱动接口

以 Octopus MAX EZ 为例，按图将 EZ Driver Adaptor 对准 EZ 插座插入。用配套排线连接驱动上的 EZ 接口，核对图中 GND 和 DIAG1 的方向。确认该插座供电不超过 24 V。

<ImageView src={require('./img/tmc-5160-t-plus-octopus-max-ez.webp').default} width="85%"/>

## 上电前检查

核对 HVIN 极性和转接板方向，确认电机接线牢固。先接通驱动的 HVIN 电源，再接通主板电源。

[配置 Klipper 或 Marlin](./tmc-5160-t-plus-firmware.md)

## 模型下载与参考资料 {/* #模型下载 */}

### 用户手册

<ResourceCard
    title="TMC5160T Plus V1.0 用户手册"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/BIGTREETECH%20TMC5160T%20Plus%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C.pdf"
    fileName="BIGTREETECH TMC5160T Plus用户手册.pdf"
/>

### STEP 模型

<ResourceCard
    title="TMC5160T Plus V1.0 三维模型"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/3D/BIGTREETECH%20TMC5160T%20Plus%20V1.0-3D.step"
    fileName="BIGTREETECH TMC5160T Plus V1.0-3D.step"
/>

<ResourceCard
    title="EZ 驱动适配器三维模型"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/3D/EZ%20Driver%20Adaptor.step"
    fileName="EZ Driver Adaptor.step"
/>

<ResourceCard
    title="TMC 驱动适配器三维模型"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/3D/TMC%20Driver%20Adaptor.step"
    fileName="TMC Driver Adaptor.step"
/>

### 原理图

<ResourceCard
    title="TMC5160T Plus V1.0 原理图"
    fileUrl="https://github.com/bigtreetech/BIGTREETECH-Stepper-Motor-Driver/blob/master/TMC5160T%20Plus/Hardware/BIGTREETECH%20TMC5160T%20Plus%20V1.0-SCH.pdf"
    fileName="BIGTREETECH TMC5160T Plus V1.0-SCH.pdf"
/>
