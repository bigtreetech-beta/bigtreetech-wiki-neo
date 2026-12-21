---
sidebar_position: 3
description: CB1 Firmware
---

# CB1 Firmware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## Flash System

### Download system image

:::info[CB1 System]

[CB1 system images](https://github.com/bigtreetech/CB1/releases)

:::

### Write the system image {/* #write-system */}

:::warning[Back up your data first]

Writing the image overwrites the target drive. Back up your files and check the device name and capacity first.

:::

<Tabs groupId="cb1-emmc-sd">
    <TabItem value="cb1-sd" label="Using microSD Card" default>
        1. Download [balenaEtcher](https://etcher.balena.io/).

        2. Connect the microSD card to your computer with a card reader.

        3. Select the downloaded image.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-etcher-select-image.webp').default} width="70%"/>

        4. Verify that the microSD card is selected and click `Flash!`.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-etcher-flash.webp').default} width="70%"/>

        5. Wait for flashing and verification to finish, then safely eject the card.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-etcher-complete.webp').default} width="70%"/>
    </TabItem>
    <TabItem value="cb1-emmc" label="Using eMMC">

        :::info

        For CB1 modules with eMMC, choose either method below.

        :::

        <Tabs groupId="emmc-usage">
            <TabItem value="emmc-balena-etcher" label="balenaEtcher Flashing" default>
                Choose the tool that matches the operating system and CPU architecture of the computer you use for flashing. The repository provides builds for Windows and for Linux on `armhf` and `aarch64`. For `x86_64` Linux, switch to the "SD Card Flashing" tab.

                1. Download [sunxi-fel](https://github.com/bigtreetech/sunxi-tools) and [CB1 eMMC U-Boot](https://github.com/bigtreetech/sunxi-tools/raw/master/u-boot-sunxi-cb1-emmc.bin) to the same directory.

                2. With power off, set `nRPIBOOT` and `USB_OTG` on the carrier board to `ON`. The example shows Pad5 V2.

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-emmc-boot-switches.webp').default} width="60%"/>

                3. Connect the USB OTG of the device to the computer

                    :::note

                    To avoid problems caused by insufficient USB power supply to the computer, it is best to use a USB Hub with external power supply, or use an external power source to power the device first

                    :::

                4. Linux needs no additional driver. On Windows, install the [FEL driver](https://linux-sunxi.org/FEL/USBBoot).

                    1. Download [Zadig](https://zadig.akeo.ie/)

                    2. Enable `Options->List All Devices`

                        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-zadig-list-devices.webp').default} width="60%"/>

                    3. Select CB1 USB device, mostly displayed as `unknown device`, the USB ID is `1F3A:EFE8`. After ensuring it's the correct USB device, click `Install Driver`

                        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-zadig-install-driver.webp').default} width="60%"/>

                5. Open Windows PowerShell or a Linux terminal in the sunxi-fel directory.

                6. Run the following command to check if USB communication is working properly.

                    <Tabs groupId="cb1-system" queryString="os">
                        <TabItem value="windows" label="Windows system" default>
                            ```shell
                            .\sunxi-fel.exe -v ver
                            ```
                        </TabItem>
                        <TabItem value="linux-armhf" label="linux-armhf system">
                            ```shell
                            chmod +x sunxi-fel-armhf
                            sudo ./sunxi-fel-armhf -v ver
                            ```
                        </TabItem>
                        <TabItem value="linux-aarch64" label="linux-aarch64 system">
                            ```shell
                            chmod +x sunxi-fel-aarch64
                            sudo ./sunxi-fel-aarch64 -v ver
                            ```
                        </TabItem>
                    </Tabs>

                    If prompted `ERROR: Allwinner USB FEL device not found!` means that did not recognize the correct USB, please recheck if the connection and driver are installed properly.

                    If prompted `AWUSBFEX soc=00001823(H616)` means that the CB1 has been recognized normally.

                    As shown in the figure below, the result of the first command is that CB1 is not inserted, and the result of the second command is that CB1 is recognized normally.

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-fel-device-check.webp').default} width="60%"/>

                7. Load U-Boot with the following command.

                    <Tabs groupId="cb1-system" queryString="os">
                        <TabItem value="windows" label="Windows system" default>
                            ```shell
                            .\sunxi-fel.exe uboot .\u-boot-sunxi-cb1-emmc.bin
                            ```
                        </TabItem>
                        <TabItem value="linux-armhf" label="linux-armhf system">
                            ```shell
                            sudo ./sunxi-fel-armhf uboot ./u-boot-sunxi-cb1-emmc.bin
                            ```
                        </TabItem>
                        <TabItem value="linux-aarch64" label="linux-aarch64 system">
                            ```shell
                            sudo ./sunxi-fel-aarch64 uboot ./u-boot-sunxi-cb1-emmc.bin
                            ```
                        </TabItem>
                    </Tabs>

                    The computer detects the eMMC as USB storage.

                8. Use balenaEtcher software to write the system image, following the same steps as writing to a microSD card.

                    Open `armbianEnv.txt` on the BOOT partition (`BoardEnv.txt` on older images) and set `fdtfile` as follows.

                    ```shell
                    fdtfile=sun50i-h616-bigtreetech-cb1-emmc.dtb
                    ```

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-emmc-device-tree.webp').default} width="60%"/>

                9. Save the changes and safely eject the device. Power off, set `nRPIBOOT` and `USB_OTG` back to `OFF`, then power on.
            </TabItem>
            <TabItem value="emmc-micro-sd" label="SD Card Flashing">
                1. Write the system onto the microSD card. Then, insert the microSD card into the motherboard's card slot and wait for the system to boot.

                2. Log in to the terminal over Ethernet, Wi-Fi or a USB-to-UART adapter. On the minimal image, follow the prompts at first boot to create a user account and log in with it. The default credentials below apply only to the Klipper image.

                    ```shell title="biqu User"
                    Login: biqu
                    Password: biqu
                    ```

                3. The configuration of CB1 eMMC version is different from that without eMMC version, so we need to modify the configuration first before writing the system from SD card to eMMC.

                    Open `armbianEnv.txt` on the BOOT partition (`BoardEnv.txt` on older images) and set `fdtfile` as follows.

                    ```shell
                    fdtfile=sun50i-h616-bigtreetech-cb1-emmc.dtb
                    ```

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-emmc-device-tree.webp').default} width="60%"/>

                4. After configuration is complete, save and execute the command to write the system to eMMC.

                    :::warning

                    Note that after changing the `fdtfile` configuration in the SD card to eMMC, restarting it again will not start unless the configuration is changed back to the SD configuration. So after modifying the configuration, please immediately write the modified system into eMMC.

                    :::

                5. Run `sudo armbian-install`. If an older image provides only `sudo nand-sata-install`, use that command instead. Verify that the target is the eMMC, select `Boot from eMMC - system on eMMC` and choose `OK`.

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-emmc-install-target.webp').default} width="60%"/>

                6. Select `Yes`, Start erasing and writing the system to eMMC

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-emmc-erase-confirmation.webp').default} width="60%"/>

                7. Select `1 ext4`, and then select `OK`

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-emmc-ext4.webp').default} width="60%"/>

                8. Wait for the write process to complete

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-emmc-install-progress.webp').default} width="60%"/>

                9. After writing is completed, it will prompt whether to power off. Please select `Power off`.

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-emmc-power-off.webp').default} width="60%"/>

                10. After power off, unplug the microSD card and turn it back on to start from eMMC.
            </TabItem>
        </Tabs>
    </TabItem>
</Tabs>

## System Configuration

### Using an Ethernet Cable

The Ethernet cable is plug-and-play and requires no additional setup.

### Setting Up Wi-Fi

Open `system.cfg` on the BOOT partition and locate `WIFI_SSID` and `WIFI_PASSWD`. Remove the leading `#` from each line if present. Enter your Wi-Fi network name and password, respectively, inside the quotes and save the file.

```shell title="system.cfg"
WIFI_SSID='Your SSID'
WIFI_PASSWD='Your Password'
```

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-system-config.webp').default} width="60%"/>

The screenshot below shows the Wi-Fi settings on an older image.

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-wifi-settings.webp').default} width="60%"/>

### Config overlays

Open `armbianEnv.txt` on the BOOT partition (`BoardEnv.txt` on older images).

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-boot-config.webp').default} width="60%"/>

Configure the settings as needed, as shown in the figure below.

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-overlays.webp').default} width="60%"/>

On images with these settings, `console=display` uses UART0 for debugging. To use `/dev/ttyS0` with Klipper, set `console=serial` and reboot.

CB1 automatically detects HDMI resolutions, but if your HDMI display cannot report its resolution correctly via EDID, we can force CB1 to output a specific resolution by uncommenting `extraargs=video` and setting the actual resolution.
For example:

BIGTREETECH HDMI7 resolution = 1024x600: `extraargs=video=HDMI-A-1:1024x600-24@60`

BIGTREETECH HDMI5 resolution = 800x480: `extraargs=video=HDMI-A-1:800x480-24@60`

On V3.1.0, keep a single `overlays` line in `armbianEnv.txt`. Separate options with spaces and keep the features you still need. Save the file and reboot.

- To keep HDMI enabled and add the MCP2515 module, append `mcp2515` after `hdmi` so the line reads `overlays=hdmi mcp2515`.
- To switch to a TFT35 SPI or TFT43 SPI display, replace `hdmi` with `tft35_spi` or `tft43_spi`, respectively. Set the display rotation in `armbianEnv.txt` only.
- To use TFT35 SPI and MCP2515 together, set `overlays=tft35_spi mcp2515`. For timing-sensitive applications, reserve SPI1 for the MCP2515.

To enable `spidev1.2` on supported images, append `spidev1_2` to the `overlays` line. MCP2515 uses `spidev1.0` and TFT35 SPI uses `spidev1.1`.

:::note

Both CB1 versions share the SPI1 clock and data pins but differ in chip select and interrupt pins.

:::

| Signal | CB1 (microSD) | CB1 (eMMC) |
| --- | --- | --- |
| SPI1_CLK | PH6 | PH6 |
| SPI1_MISO | PH8 | PH8 |
| SPI1_MOSI | PH7 | PH7 |
| TFT35_SPI_CS | PC7 | PI14 |
| MCP2515_CS | PC11 | PI5 |
| MCP2515_IRQ | PC9 | PI3 |

## SSH Connect

1. Install [MobaXterm](https://mobaxterm.mobatek.net/download-home-edition.html)

2. After powering on, wait for the system to boot up, which takes about 1–2 minutes.

3. Once the device connects to Wi-Fi or an Ethernet cable, it will be automatically assigned an IP address.

4. Go to the router's management interface and locate the device's IP address (which should be `BIGTREETECH-CB1`/`BTT-CB1`).

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-router-ip.webp').default} width="60%"/>

    Alternatively, use [angryip](https://angryip.org) to scan all IP addresses on your network and locate the one named `BIGTREETECH-CB1`/`BTT-CB1`.

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-angry-ip-scanner.webp').default} width="60%"/>

5. Open the MobaXterm software you have already installed, click "Session", click 'SSH' in the pop-up window, enter the device's IP address in the "Remote host" field, and click "OK."

    :::note

    Computers and devices must be on the same local area network

    :::

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb1/img/cb1-mobaxterm-ssh.webp').default} width="60%"/>

6. The initial accounts below are for the Klipper image. On the minimal image, follow the first-boot prompts to create a regular user. Change the default passwords after signing in.

    ```shell title="root Admin"
    Login: root
    Password: root
    ```

    ```shell title="biqu User"
    Login: biqu
    Password: biqu
    ```
