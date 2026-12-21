---
sidebar_position: 3
description: CB1 软件配置
---

# CB1 软件配置

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## 烧录系统

### 下载系统镜像

:::info[CB1 系统]

[CB1 系统镜像](https://github.com/bigtreetech/CB1/releases)

:::

### 写入系统

:::warning[先备份数据]

写入镜像会覆盖目标盘。先备份文件，按容量及设备名称核对目标盘。

:::

<Tabs groupId="cb1-emmc-sd">
    <TabItem value="cb1-sd" label="使用 microSD 卡" default>
        1. 下载 [balenaEtcher](https://etcher.balena.io/)。

        2. 用读卡器将 microSD 卡连接到电脑。

        3. 选择已下载的系统镜像。

            <ImageView src={require('./img/cb1-etcher-select-image.webp').default} width="70%"/>

        4. 确认目标为 microSD 卡，点击 `Flash!`。

            <ImageView src={require('./img/cb1-etcher-flash.webp').default} width="70%"/>

        5. 等待写入和校验完成，安全弹出卡。

            <ImageView src={require('./img/cb1-etcher-complete.webp').default} width="70%"/>
    </TabItem>
    <TabItem value="cb1-emmc" label="使用 eMMC">

        :::info

        仅带 eMMC 的 CB1 可使用以下两种方法。任选一种即可。

        :::

        <Tabs groupId="emmc-usage">
            <TabItem value="emmc-balena-etcher" label="balenaEtcher 烧录" default>
                请按烧录电脑的操作系统和处理器架构选择工具。仓库仅提供 Windows 版和 Linux 的 `armhf` 与 `aarch64` 版本。若电脑运行 `x86_64` Linux，请切换到「microSD 卡烧录」。

                1. 将 [sunxi-fel 工具](https://github.com/bigtreetech/sunxi-tools) 和 [CB1 eMMC U-Boot](https://github.com/bigtreetech/sunxi-tools/raw/master/u-boot-sunxi-cb1-emmc.bin) 下载到同一目录。

                2. 断电后，将底板的 `nRPIBOOT` 和 `USB_OTG` 拨到 `ON`。下图以 Pad5 V2 为例。

                    <ImageView src={require('./img/cb1-emmc-boot-switches.webp').default} width="60%"/>

                3. 将设备的 USB OTG 连接到电脑上

                    :::note

                    为了避免出现电脑 USB 供电不足导致的问题，最好使用带有外部供电的 USB-Hub，或者先使用外部的电源给设备供电

                    :::

                4. Linux 无需额外驱动。Windows 需要安装 [FEL 驱动](https://linux-sunxi.org/FEL/USBBoot)。

                    1. 下载[Zadig](https://zadig.akeo.ie/)

                    2. 使能 `Options->List All Devices`

                        <ImageView src={require('./img/cb1-zadig-list-devices.webp').default} width="60%"/>

                    3. 选择 CB1 的 USB 设备，大多时候显示为 `unknown 未知的设备`，设备的 USB ID 为 `1F3A:EFE8`。确保选择了正确的 USB 设备后，点击 `Install Driver` 安装驱动

                        <ImageView src={require('./img/cb1-zadig-install-driver.webp').default} width="60%"/>

                5. 在 sunxi-fel 所在目录打开 Windows PowerShell 或 Linux 终端。

                6. 运行以下命令检查 USB 通信是否正常。

                    <Tabs groupId="cb1-system" queryString="os">
                        <TabItem value="windows" label="Windows 系统" default>
                            ```shell
                            .\sunxi-fel.exe -v ver
                            ```
                        </TabItem>
                        <TabItem value="linux-armhf" label="linux-armhf 系统">
                            ```shell
                            chmod +x sunxi-fel-armhf
                            sudo ./sunxi-fel-armhf -v ver
                            ```
                        </TabItem>
                        <TabItem value="linux-aarch64" label="linux-aarch64 系统">
                            ```shell
                            chmod +x sunxi-fel-aarch64
                            sudo ./sunxi-fel-aarch64 -v ver
                            ```
                        </TabItem>
                    </Tabs>

                    如果显示 `ERROR: Allwinner USB FEL device not found!` 代表未识别到正确的 USB，请重新检查连接和驱动是否正常安装。

                    如果显示 `AWUSBFEX soc=00001823(H616)` 代表正常识别到 CB1 设备了。

                    如下图所示，第一个命令的结果是未插入 CB1 设备，第二个命令的结果是正常识别到了 CB1。

                    <ImageView src={require('./img/cb1-fel-device-check.webp').default} width="60%"/>

                7. 运行以下命令加载 U-Boot。

                    <Tabs groupId="cb1-system" queryString="os">
                        <TabItem value="windows" label="Windows 系统" default>
                            ```shell
                            .\sunxi-fel.exe uboot .\u-boot-sunxi-cb1-emmc.bin
                            ```
                        </TabItem>
                        <TabItem value="linux-armhf" label="linux-armhf 系统">
                            ```shell
                            sudo ./sunxi-fel-armhf uboot ./u-boot-sunxi-cb1-emmc.bin
                            ```
                        </TabItem>
                        <TabItem value="linux-aarch64" label="linux-aarch64 系统">
                            ```shell
                            sudo ./sunxi-fel-aarch64 uboot ./u-boot-sunxi-cb1-emmc.bin
                            ```
                        </TabItem>
                    </Tabs>

                    电脑会将 eMMC 识别为 USB 存储设备。

                8. 使用 balenaEtcher 软件烧录系统镜像，步骤与烧录到 microSD 卡完全相同。

                    打开 BOOT 分区的 `armbianEnv.txt` (旧版镜像为 `BoardEnv.txt`)，将 `fdtfile` 改为以下值。

                    ```shell
                    fdtfile=sun50i-h616-bigtreetech-cb1-emmc.dtb
                    ```

                    <ImageView src={require('./img/cb1-emmc-device-tree.webp').default} width="60%"/>

                9. 保存并安全弹出设备。断电后将 `nRPIBOOT` 和 `USB_OTG` 拨回 `OFF`，再上电启动。
            </TabItem>
            <TabItem value="emmc-micro-sd" label="microSD 卡烧录">
                1. 先将系统烧录到 microSD 卡中，然后将 microSD 卡插到主板的卡槽，然后等待系统启动。

                2. 通过以太网，Wi-Fi 或 USB 转 UART 登录终端。使用 minimal 镜像时，首次启动按提示创建普通用户并用该账号登录。以下默认账号仅适用于 Klipper 镜像。

                    ```shell title="biqu 普通用户"
                    Login: biqu
                    Password: biqu
                    ```

                3. CB1 eMMC 版本的配置与不带 eMMC 版本的不同，所以我们需要先修改配置后，再将系统从 SD 卡写入到 eMMC 中。

                    打开 BOOT 分区的 `armbianEnv.txt` (旧版镜像为 `BoardEnv.txt`)，将 `fdtfile` 改为以下值。

                    ```shell
                    fdtfile=sun50i-h616-bigtreetech-cb1-emmc.dtb
                    ```

                    <ImageView src={require('./img/cb1-emmc-device-tree.webp').default} width="60%"/>

                4. 配置完成后，保存并执行命令将系统写入到 eMMC 中。

                    :::warning

                    SD 卡中的系统配置修改为 eMMC 后，再次重启是无法启动的，除非将配置修改回 sd 的配置。所以修改完成配置后，请立刻将修改后的系统写入到 eMMC 中。

                    :::

                5. 运行 `sudo armbian-install`。旧版镜像如仅提供 `sudo nand-sata-install`，请使用该命令。确认目标为 eMMC 后选择 `Boot from eMMC - system on eMMC`，再选择 `OK`。

                    <ImageView src={require('./img/cb1-emmc-install-target.webp').default} width="60%"/>

                6. 选择 `Yes`，开始擦除并烧录系统到 eMMC

                    <ImageView src={require('./img/cb1-emmc-erase-confirmation.webp').default} width="60%"/>

                7. 选择文件系统为 `1 ext4`，然后选择 `OK`

                    <ImageView src={require('./img/cb1-emmc-ext4.webp').default} width="60%"/>

                8. 等待烧录完成

                    <ImageView src={require('./img/cb1-emmc-install-progress.webp').default} width="60%"/>

                9. 烧录完成后会弹窗提示是否关机，选择 `Power off` 关机

                    <ImageView src={require('./img/cb1-emmc-power-off.webp').default} width="60%"/>

                10. 关机后断电，然后拔出 microSD 卡，重新再通电即可从 eMMC 启动
            </TabItem>
        </Tabs>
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

<ImageView src={require('./img/cb1-system-config.webp').default} width="60%"/>

下图为旧版镜像的 Wi-Fi 设置。

<ImageView src={require('./img/cb1-wifi-settings.webp').default} width="60%"/>

### 配置 overlays

打开 BOOT 分区的 `armbianEnv.txt` (旧版镜像为 `BoardEnv.txt`)。

<ImageView src={require('./img/cb1-boot-config.webp').default} width="60%"/>

根据需要进行设置，如下图所示。

<ImageView src={require('./img/cb1-overlays.webp').default} width="60%"/>

在使用以下配置的镜像中，`console=display` 时 UART0 用作调试串口。如需让 Klipper 使用 `/dev/ttyS0`，将其改为 `console=serial` 并重启。

CB1 会自动识别 HDMI 分辨率，但如果您的 HDMI 屏幕无法正常通过 EDID 报告分辨率，我们可以通过取消注释 extraargs=video 来强制指定 CB1 输出的分辨率，并设置实际分辨率。
比如:

BIGTREETECH HDMI7 resolution = 1024x600: `extraargs=video=HDMI-A-1:1024x600-24@60`

BIGTREETECH HDMI5 resolution = 800x480: `extraargs=video=HDMI-A-1:800x480-24@60`

V3.1.0 的 `armbianEnv.txt` 中只保留一行 `overlays`，多个选项用空格分隔。修改时保留仍需使用的功能，保存后重启系统。

- 保留 HDMI 显示并启用 MCP2515 时，在 `hdmi` 后追加 `mcp2515`，即 `overlays=hdmi mcp2515`。
- 改用 TFT35 SPI 或 TFT43 SPI 屏幕时，将 `hdmi` 替换为 `tft35_spi` 或 `tft43_spi`。屏幕旋转只需在 `armbianEnv.txt` 中设置。
- 同时使用 TFT35 SPI 和 MCP2515 时，设置 `overlays=tft35_spi mcp2515`。MCP2515 对时序要求较高，建议让它独占 SPI1。

如需启用 `spidev1.2`，在支持该功能的镜像中将 `spidev1_2` 追加到 `overlays` 行。`spidev1.0` 和 `spidev1.1` 分别用于 MCP2515 和 TFT35 SPI。

:::note

两种 CB1 共用 SPI1 时钟和数据引脚，片选和中断引脚不同。

:::

| 信号 | CB1 (microSD) | CB1 (eMMC) |
| --- | --- | --- |
| SPI1_CLK | PH6 | PH6 |
| SPI1_MISO | PH8 | PH8 |
| SPI1_MOSI | PH7 | PH7 |
| TFT35_SPI_CS | PC7 | PI14 |
| MCP2515_CS | PC11 | PI5 |
| MCP2515_IRQ | PC9 | PI3 |

## SSH 连接

1. 安装 [MobaXterm](https://mobaxterm.mobatek.net/download-home-edition.html)

2. 通电后等待系统启动，大概 1~2 分钟

3. 设备连上 WIFI 或者插上网线后，会被自动分配一个 IP

4. 进入路由器管理界面找到设备的 IP（这里应为 `BIGTREETECH-CB1`/`BTT-CB1`）

    <ImageView src={require('./img/cb1-router-ip.webp').default} width="60%"/>

    或者使用 [angryip](https://angryip.org)，扫描当前网络中的所有 IP 地址，找到名为 `BIGTREETECH-CB1`/`BTT-CB1` 的 IP。

    <ImageView src={require('./img/cb1-angry-ip-scanner.webp').default} width="60%"/>

5. 打开已经安装的 MobaXterm 软件，点击"Session"，在弹出的窗口中点击"SSH"，在 Remote host 一栏中输入设备的 IP 地址，点击"OK"

    :::note

    电脑和设备必须要在同一个局域网下

    :::

    <ImageView src={require('./img/cb1-mobaxterm-ssh.webp').default} width="60%"/>

6. 以下为 Klipper 镜像的初始账号。minimal 镜像首次启动时按提示创建普通用户。首次登录后请修改默认密码。

    ```shell title="root 管理员"
    Login: root
    Password: root
    ```

    ```shell title="biqu 普通用户"
    Login: biqu
    Password: biqu
    ```
