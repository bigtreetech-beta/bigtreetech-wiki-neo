---
sidebar_position: 3
description: CB2 和 CB2 Lite 系统安装与配置
---

# CB2 软件配置

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## 烧录系统

### 下载系统镜像

:::info[CB2 系统]

[CB2 系统镜像](https://github.com/bigtreetech/CB2/releases)

:::

### 写入系统

:::warning[先备份数据]

写入镜像会覆盖目标盘。先备份文件，按容量及设备名称核对目标盘。

:::

<Tabs groupId="cb2-board" queryString="board">

    <TabItem value="standard" label="CB2" default>

        从 eMMC 启动前请取出 microSD 卡。如需改用 microSD 卡，请先确认启动顺序并备份 eMMC 数据。

        使用 microSD 卡时，按以下步骤操作。若要写入 eMMC 或从 NVMe 启动，请展开对应说明。

        1. 下载 [balenaEtcher](https://etcher.balena.io/)。

        2. 用读卡器将 microSD 卡连接到电脑。

        3. 选择已下载的系统镜像。

            <ImageView src={require('./img/cb2-etcher-select-image.webp').default} width="60%"/>

        4. 确认目标为 microSD 卡，点击 `Flash!`。

            <ImageView src={require('./img/cb2-etcher-flash.webp').default} width="60%"/>

        5. 写入并校验后，如需预设 Wi-Fi，请按下文说明修改 BOOT 分区的 `system.cfg`。

            <ImageView src={require('./img/cb2-etcher-complete.webp').default} width="60%"/>

        6. 从电脑安全弹出卡。将底板断电，把卡插入供核心板使用的 microSD 卡槽，再上电启动。

        <details>
            <summary>写入 eMMC</summary>

            :::info

            通过 Windows 电脑或已启动的 microSD 卡写入 eMMC，任选一种方法。

            :::

            <Tabs groupId="emmc-write" queryString="emmc-method">
                <TabItem value="emmc-windows" label="电脑 (Windows) 烧录" default>

                    :::note

                    设备中不要插入 microSD 卡。

                    :::

                    1. 断电后，将底板的 `nRPIBOOT` 和 `USB_OTG` 拨到 `ON`。下图以 Pad5 V2 为例。

                        <ImageView src={require('./img/cb2-emmc-boot-switches.webp').default} width="60%"/>

                    2. 将设备的 USB OTG 连接到电脑上

                        :::note

                        为了避免出现电脑 USB 供电不足导致的问题，最好使用带有外部供电的 USB-Hub，或者先使用外部的电源给设备供电

                        :::

                    3. 已安装 V3.0.1 或更新版本的 eMMC 通常会显示为 UMS (USB 存储设备)，可直接修改启动分区，写入镜像或格式化。

                    4. 根据电脑实际识别的模式选择下方步骤。
                    <Tabs groupId="device-mode" queryString="device-mode">
                        <TabItem value="ums-mode" label="UMS" default>
                            在 balenaEtcher 中选择系统镜像，核对目标为 eMMC 后写入。
                        </TabItem>
                        <TabItem value="loader-mode" label="LOADER">
                            1. 下载并解压 [RKDevTool](https://github.com/bigtreetech/CB2/blob/master/RKDevTool.zip)。

                            2. 安装驱动

                                1. 在 "设备管理器" 中，如果发现"未知设备"意味着电脑缺少驱动

                                    <ImageView src={require('./img/cb2-unknown-usb-device.webp').default} width="60%"/>

                                2. 打开下载的 RKDevTool 中的 DriverAssitant 工具，先点击 "驱动卸载"，再点击 "驱动安装"，这样可以保证安装的驱动为最新版本的。

                                    <ImageView src={require('./img/cb2-rockusb-driver-install.webp').default} width="60%"/>

                                3. 等待安装完成后，重新拔插一下 Type-C 线，"设备管理器" 会识别出 "Rockusb Device"，意味着驱动已经安装成功

                                    <ImageView src={require('./img/cb2-rockusb-device.webp').default} width="60%"/>

                            3. 打开 RKDevTool

                                <ImageView src={require('./img/cb2-rkdevtool.webp').default} width="60%"/>

                                :::info

                                软件中的参数默认如图所示，正常情况下仅需要设置 .img 系统实际的路径即可。如果您软件中的参数与图中不一致，请手动修改为一致。

                                :::

                                <ImageView src={require('./img/cb2-rkdevtool-flash.webp').default} width="60%"/>

                                1. 找到下载的工具所在的路径

                                2. 打开 RKDevTool 工具

                                3. 确认软件识别到 `LOADER` 或 `MASKROM` 设备。

                                4. 选择要烧录的系统（系统镜像需要提前解压为.img 文件，此工具不支持直接烧录压缩后的.xz 文件）

                                5. 勾选"Write by Address"

                                6. 点击"Run"，开始烧录系统

                                7. `Download image OK` 意味着系统已经烧录成功
                        </TabItem>
                    </Tabs>

                    5. 保存并安全弹出设备。断电后将 `nRPIBOOT` 和 `USB_OTG` 拨回 `OFF`，再上电启动。
                </TabItem>
                <TabItem value="emmc-micro-sd" label="microSD 卡烧录">
                    1. 先将系统烧录到 microSD 卡中，然后将 microSD 卡插到主板的卡槽，然后等待系统启动。

                    2. 通过以太网，Wi-Fi 或 USB 转 UART 登录终端。使用 minimal 镜像时，首次启动按提示创建普通用户并用该账号登录。以下默认账号仅适用于 Klipper 镜像。

                        ```shell title="biqu 普通用户"
                        Login: biqu
                        Password: biqu
                        ```

                    3. 运行 `sudo armbian-install`。旧版镜像如仅提供 `sudo nand-sata-install`，请使用该命令。确认目标为 eMMC 后选择 `Boot from eMMC - system on eMMC`，再选择 `OK`。

                        <ImageView src={require('./img/cb2-emmc-install-target.webp').default} width="60%"/>

                    4. 选择 `Yes`，开始擦除并烧录系统到 eMMC

                        <ImageView src={require('./img/cb2-emmc-erase-confirmation.webp').default} width="60%"/>

                    5. 选择文件系统为 `1 ext4`，然后选择 `OK`

                        <ImageView src={require('./img/cb2-emmc-ext4.webp').default} width="60%"/>

                    6. 等待烧录完成

                        <ImageView src={require('./img/cb2-emmc-install-progress.webp').default} width="60%"/>

                    7. 烧录完成后会弹窗提示是否关机，选择 `Power off` 关机

                        <ImageView src={require('./img/cb2-emmc-power-off.webp').default} width="60%"/>

                    8. 关机后断电，然后拔出 microSD 卡，重新再通电即可从 eMMC 启动
                </TabItem>
            </Tabs>

        </details>

        <details>
            <summary>通过 eMMC 引导 NVMe 启动</summary>

            :::info

            需要 V3.0.2 及其之后版本的系统才支持 NVMe 启动。

            RK3566 先从 eMMC 加载 U-Boot，再从 NVMe 加载系统。安装或移除 NVMe 前先断电。

            :::

            1. 先从 microSD 卡启动系统。

            2. 核对 eMMC 设备名。格式化会破坏原有数据。先备份，确认系统从 microSD 卡运行，且目标盘及其分区均未挂载。

                ```bash
                findmnt -n -o SOURCE /
                lsblk -o NAME,SIZE,TYPE,MOUNTPOINTS
                cat /sys/block/mmcblk1/device/type
                ```

                最后一条命令应返回 `MMC`。若返回 `SD`，请停止操作。只有确认 `/dev/mmcblk1` 是目标 eMMC 时才执行下方示例。若无法识别目标或设备正在使用，请停止操作。

                ```shell
                sudo mkfs /dev/mmcblk1
                ```

                如出现确认提示，重新核对设备名后再确认。

                <ImageView src={require('./img/cb2-emmc-format.webp').default} width="60%"/>

            3. 将 U-Boot 安装到 eMMC。

                ```shell
                sudo armbian-install
                ```

                在弹窗中选择 `Install/Update the bootloader on eMMC (/dev/mmcblk1)`

            4. 写入完成后关闭系统

                ```shell
                sudo poweroff
                ```

            5. 按 Windows 写入 eMMC 的步骤连接电脑。此时 U-Boot 应将 NVMe 映射为 USB 存储设备。

            6. 核对目标盘为 NVMe 后，用 balenaEtcher 写入系统镜像。写入完成后安全弹出，断电并将两个拨码开关拨回 `OFF`。

        </details>

    </TabItem>

    <TabItem value="lite" label="CB2 Lite">

        CB2 Lite 没有板载 eMMC。请使用 microSD 卡启动。标准版通过 eMMC 引导 NVMe 的步骤不适用于此型号。

        1. 下载 [balenaEtcher](https://etcher.balena.io/)。

        2. 用读卡器将 microSD 卡连接到电脑。

        3. 选择已下载的系统镜像。

            <ImageView src={require('./img/cb2-etcher-select-image.webp').default} width="60%"/>

        4. 确认目标为 microSD 卡，点击 `Flash!`。

            <ImageView src={require('./img/cb2-etcher-flash.webp').default} width="60%"/>

        5. 写入并校验后，如需预设 Wi-Fi，请按下文说明修改 BOOT 分区的 `system.cfg`。

            <ImageView src={require('./img/cb2-etcher-complete.webp').default} width="60%"/>

        6. 从电脑安全弹出卡。将底板断电，把卡插入供核心板使用的 microSD 卡槽，再上电启动。

        系统运行期间请勿拔卡。

    </TabItem>

</Tabs>

### 擦除 eMMC {/* #擦除emmc */}

<Tabs groupId="cb2-board" queryString="board">

    <TabItem value="standard" label="CB2" default>

        :::warning[数据丢失风险]

        仅在需要移除原有 eMMC 系统时执行。先备份数据。若使用 NVMe 启动，请保留 eMMC 中的 U-Boot。格式化不等同于安全擦除。

        :::

        <Tabs groupId="emmc-write" queryString="emmc-method">
            <TabItem value="emmc-windows" label="使用电脑擦除 (Windows)" default>
                1. 断电并移除 microSD 卡，将 `nRPIBOOT` 和 `USB_OTG` 拨到 `ON`，通过 USB OTG 连接电脑。

                2. 根据电脑实际识别的模式选择下方步骤。
                <Tabs groupId="device-mode" queryString="device-mode">
                    <TabItem value="ums-mode" label="UMS (Windows)" default>
                        在 [SD Card Formatter](https://www.sdcard.org/downloads/formatter/) 中核对 UMS 设备的容量，确认目标为 eMMC 后再格式化。

                    </TabItem>
                    <TabItem value="loader-mode" label="LOADER">
                        1. 按写入 eMMC 的说明安装 RKDevTool 和驱动。

                        2. 使用 `RKDevTool` 软件擦除数据

                            <ImageView src={require('./img/cb2-rkdevtool-erase.webp').default} width="60%"/>

                            1. 找到下载的工具所在的路径

                            2. 打开 RKDevTool 工具

                            3. 确认显示 `LOADER`。若显示 `MASKROM`，请停止并检查启动模式，不能据此判断 eMMC 为空。

                            4. 点击 `Advanced Function`

                            5. 点击 `EraseAll` 开始擦除 eMMC 中的数据

                            6. `Erasing sectors success` 擦除完成
                    </TabItem>
                </Tabs>

                3. 完成后断电，将两个拨码开关拨回 `OFF`。
            </TabItem>
            <TabItem value="emmc-micro-sd" label="从 microSD 卡启动系统后擦除">
                1. 从 microSD 卡启动系统并登录终端。

                2. 核对 eMMC 设备名。格式化会破坏原有数据。先备份，确认系统从 microSD 卡运行，且目标盘及其分区均未挂载。

                    ```bash
                    findmnt -n -o SOURCE /
                    lsblk -o NAME,SIZE,TYPE,MOUNTPOINTS
                    cat /sys/block/mmcblk1/device/type
                    ```

                    最后一条命令应返回 `MMC`。若返回 `SD`，请停止操作。只有确认 `/dev/mmcblk1` 是目标 eMMC 时才执行下方示例。若无法识别目标或设备正在使用，请停止操作。

                    ```shell
                    sudo mkfs /dev/mmcblk1
                    ```

                    如出现确认提示，重新核对设备名后再确认。

                    <ImageView src={require('./img/cb2-emmc-format.webp').default} width="60%"/>
            </TabItem>
        </Tabs>

    </TabItem>

    <TabItem value="lite" label="CB2 Lite">

        CB2 Lite 没有可擦除的 eMMC。如需重装系统，请备份数据后重新写入 microSD 卡。

    </TabItem>

</Tabs>

## 系统配置

### 使用网线

网线即插即用，不需要额外的设置

### 设置 WiFi

打开 BOOT 分区的 `system.cfg`，找到 `WIFI_SSID` 和 `WIFI_PASSWD`。如果行首有 `#`，请将其删除。将引号内的内容分别替换为 Wi-Fi 名称和密码，保留引号并保存。

```shell title="system.cfg"
WIFI_SSID='Your SSID'
WIFI_PASSWD='Your Password'
```

下图为旧版镜像的 Wi-Fi 设置。

<ImageView src={require('./img/cb2-wifi-settings.webp').default} width="60%"/>

### 配置 overlays

在 BOOT 分区的 `armbianEnv.txt` 中只保留一行 `overlays`。多个选项用空格分隔。下图以旧版镜像为例，同时启用 HDMI，MCP2515 和 I2C1。

```systemd title="armbianEnv.txt"
overlays=hdmi mcp2515 i2c1
```

<ImageView src={require('./img/cb2-overlays.webp').default} width="60%"/>

### 配置显示屏

在 V3.1.0 的 `armbianEnv.txt` 中，将 `overlays` 行的默认值 `hdmi` 替换为对应的显示选项。只选一种显示屏，保留同一行的其他功能选项。

| 显示屏 | 显示选项 |
| --- | --- |
| HDMI | `hdmi` |
| 通用 DSI 接口 | `dsi` |
| Pad5 V2 的 DSI 接口 | `dsi_i2c1` |
| TFT35 SPI | `tft35_spi` |
| TFT43 SPI | `tft43_spi` |

如需旋转 TFT35 SPI 或 TFT43 SPI 屏幕，取消 `param_fbtft_spi_rotate` 行的注释，设为 `0`，`90`，`180` 或 `270`。以下示例将 TFT35 SPI 屏幕旋转 90 度。保存后重启系统。

```systemd title="armbianEnv.txt"
overlays=tft35_spi
param_fbtft_spi_rotate=90
```

下图为旧版镜像。若 `armbianEnv.txt` 中列出的是 `tft_35`，请使用该选项。旧版镜像如需同步 KlipperScreen，请在 `system.cfg` 中设置屏幕类型 `ks_src` 和旋转角度 `ks_angle`。

<ImageView src={require('./img/cb2-display-overlays.webp').default} width="60%"/>

<ImageView src={require('./img/cb2-klipperscreen-rotation.webp').default} width="60%"/>

### SPI 转 CAN 的使用

打开 BOOT 分区下的 armbianEnv.txt 文件，将"mcp2515"添加到 overlays 的配置中

<ImageView src={require('./img/cb2-mcp2515-overlay.webp').default} width="60%"/>

### CSI 相机使用及 crowsnest 配置

在 V3.1.0 的 `armbianEnv.txt` 中，根据相机型号在现有的 `overlays` 行末添加 `ov5647` 或 `imx219`，用空格分隔。例如，使用 HDMI 屏幕和 IMX219 相机时，设置 `overlays=hdmi imx219`。保存后重启系统。

配置 crowsnest 前，先核对相机的设备节点和支持的格式。以下示例使用 `/dev/video0` 和 UYVY 格式。

```systemd title="crowsnest.conf"
device: /dev/video0

custom_flags: --format=UYVY
```

<ImageView src={require('./img/cb2-crowsnest-camera.webp').default} width="60%"/>

### 蓝牙的使用

1. 运行以下命令，扫描附近的蓝牙设备。

    ```shell
    bluetoothctl --timeout 15 scan on
    ```

    <ImageView src={require('./img/cb2-bluetooth-scan.webp').default} width="60%"/>

2. 在列表中找到目标设备并记下 MAC 地址。下图以 HONOR xSport PRO 为例。

    <ImageView src={require('./img/cb2-bluetooth-mac-address.webp').default} width="60%"/>

3. 将示例 MAC 地址替换为实际地址，再连接设备。

    ```shell
    bluetoothctl connect E0:9D:FA:50:CD:4F
    ```

    <ImageView src={require('./img/cb2-bluetooth-connect.webp').default} width="60%"/>

    1. 若提示 `Device ... not available`，请关闭蓝牙设备再重新开启，然后重复第 1 至 3 步。

        <ImageView src={require('./img/cb2-bluetooth-unavailable.webp').default} width="60%"/>

    2. 若出现下图错误，确认系统使用 PulseAudio 后再执行以下命令，然后重新扫描并连接。

        ```shell
        bluetoothctl remove E0:9D:FA:50:CD:4F # bluetooth device mac address

        rfkill block bluetooth

        sleep 3s

        rfkill unblock bluetooth

        pulseaudio -k

        pulseaudio --start
        ```

        <ImageView src={require('./img/cb2-bluetooth-connection-error.webp').default} width="60%"/>

4. 如果播放中断后无法重新连接，关闭占用音频设备的播放程序，再尝试连接。

### 音频输出设置

```shell
aplay -l
```

确认耳机接口的声卡编号。下图为 `card 0`，请按实际编号替换后续命令中的声卡编号。

<ImageView src={require('./img/cb2-audio-devices.webp').default} width="60%"/>

```shell
amixer -c 0 contents
```

查看播放通道和录音通道设置，如下图所示：

<ImageView src={require('./img/cb2-audio-controls.webp').default} width="60%"/>

```shell
amixer -c 0 cset numid=1 3
```

设置播放通道，如下图所示：

<ImageView src={require('./img/cb2-audio-playback-channel.webp').default} width="60%"/>

```shell
amixer -c 0 cset numid=2 1
```

设置录音通道，如下图所示

<ImageView src={require('./img/cb2-audio-recording-channel.webp').default} width="60%"/>

输入如下命令播放音频，音频文件目录 xxx 加音频文件名 xxxxx.wav

```shell
aplay -D plughw:0,0 /xxx/xxxxx.wav
```

输入如下命令录音（其中 10 表示录音 10 秒），录音存放的目录是 xxx，文件名 xxxx.wav:

```shell
sudo arecord -Dhw:0,0 -d 10 -f cd -r 44100 -c 2 -t wav /xxx/xxxx.wav
```

输入如下命令播放录音:

```shell
aplay -D plughw:0,0 /xxx/xxxx.wav
```

## SSH 连接设备

1. 安装 [MobaXterm](https://mobaxterm.mobatek.net/download-home-edition.html)

2. 通电后等待系统启动，大概 1~2 分钟

3. 设备连上 WIFI 或者插上网线后，会被自动分配一个 IP

4. 进入路由器管理界面找到设备的 IP（这里应为 `BIGTREETECH-CB2`/`BTT-CB2`）

    <ImageView src={require('./img/cb2-router-ip.webp').default} width="60%"/>

5. 打开已经安装的 MobaXterm 软件，点击"Session"，在弹出的窗口中点击"SSH"，在 Remote host 一栏中输入设备的 IP 地址，点击"OK"（注意：电脑和设备必须要在同一个局域网下）

    <ImageView src={require('./img/cb2-mobaxterm-ssh.webp').default} width="60%"/>

6. 以下为 Klipper 镜像的初始账号。minimal 镜像首次启动时按提示创建普通用户。首次登录后请修改默认密码。

    ```shell title="root 管理员"
    Login: root
    Password: root
    ```

    ```shell title="biqu 普通用户"
    Login: biqu
    Password: biqu
    ```

    <ImageView src={require('./img/cb2-ssh-login.webp').default} width="60%"/>

## 注意事项

上电后大概 10s 左右，系统进入 kernel 阶段。此时 power 灯常亮，act 灯会不断的闪烁，代表系统在正常运行

### 接口使用

- PCIe M.2 接口不支持热插拔，需要预先插上固态硬盘才能识别到设备。
