---
sidebar_position: 3
description: OS installation and setup for CB2 and CB2 Lite
---

# CB2 Firmware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## Flash System

### Download system image

:::info[CB2 System]

[CB2 system images](https://github.com/bigtreetech/CB2/releases)

:::

### Write the system image {/* #write-system */}

:::warning[Back up your data first]

Writing the image overwrites the target drive. Back up your files and check the device name and capacity first.

:::

<Tabs groupId="cb2-board" queryString="board">

    <TabItem value="standard" label="CB2" default>

        Remove the microSD card before booting from eMMC. To switch to microSD, check boot priority and back up your eMMC data first.

        Follow the steps below to boot from microSD. To write to eMMC or boot from NVMe, expand the corresponding instructions below.

        1. Download [balenaEtcher](https://etcher.balena.io/).

        2. Connect the microSD card to your computer with a card reader.

        3. Select the downloaded image.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-etcher-select-image.webp').default} width="60%"/>

        4. Verify that the microSD card is selected and click `Flash!`.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-etcher-flash.webp').default} width="60%"/>

        5. After verification, you can set up Wi-Fi by editing `system.cfg` on the BOOT partition as described below.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-etcher-complete.webp').default} width="60%"/>

        6. Safely eject the card from the computer. Disconnect power from the carrier board, insert the card into the microSD slot for the compute module, then power on.

        <details>
            <summary>Write to eMMC</summary>

            :::info

            Write to eMMC from a Windows computer or a running microSD system. Choose one method.

            :::

            <Tabs groupId="emmc-write" queryString="emmc-method">
                <TabItem value="emmc-windows" label="Computer (Windows) Flashing" default>

                    :::note

                    Do not insert a microSD card into the device.

                    :::

                    1. With power off, set `nRPIBOOT` and `USB_OTG` on the carrier board to `ON`. The example shows Pad5 V2.

                        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-emmc-boot-switches.webp').default} width="60%"/>

                    2. Connect the USB OTG of the device to the computer

                        :::note

                        To avoid problems caused by insufficient USB power supply to the computer, it is best to use a USB Hub with external power supply, or use an external power source to power the device first

                        :::

                    3. An eMMC with V3.0.1 or later typically appears as a USB mass storage (UMS) device. You can edit its boot partition, write an image or format it directly.

                    4. Choose the steps below for the mode detected by the computer.
                    <Tabs groupId="device-mode" queryString="device-mode">
                        <TabItem value="ums-mode" label="UMS" default>
                            In balenaEtcher, select the image and verify that the destination is the eMMC before flashing.
                        </TabItem>
                        <TabItem value="loader-mode" label="LOADER">
                            1. Download and extract [RKDevTool](https://github.com/bigtreetech/CB2/blob/master/RKDevTool.zip).

                            2. Install the driver

                                1. If you see "Unknown Device" in "Device Manager," it means your computer is missing the driver

                                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-unknown-usb-device.webp').default} width="60%"/>

                                2. Open the Driver Assistant tool in the downloaded RKDevTool, click "Uninstall Drivers" first, then click "Install Drivers." This ensures that the drivers installed are the latest versions.

                                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-rockusb-driver-install.webp').default} width="60%"/>

                                3. Once the installation is complete, hold down the "Recovery" button and unplug and reinsert the Type-C cable. "Device Manager" will recognize "Rockusb Device," indicating that the driver has been successfully installed.

                                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-rockusb-device.webp').default} width="60%"/>

                            3. Open RKDevTool

                                <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-rkdevtool.webp').default} width="60%"/>

                                :::info

                                The default settings in the software are shown in the figure. Under normal circumstances, you only need to set the actual path to the .img file. If the settings in your software differ from those shown in the figure, please manually adjust them to match.

                                :::

                                <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-rkdevtool-flash.webp').default} width="60%"/>

                                1. Find the path where the downloaded RKDevTool is located.

                                2. Open the RKDevTool tool.

                                3. The software will detect a device named "LOADER" or "MASKROM"

                                4. Select the system you want to flash (the system image must be extracted to an .img file beforehand; this tool does not support flashing compressed .xz files directly)

                                5. Check the "Write by Address" box

                                6. Click "Run" to begin flashing the system

                                7. `Download image OK` indicates that the system has been successfully flashed
                        </TabItem>
                    </Tabs>

                    5. Save the changes and safely eject the device. Power off, set `nRPIBOOT` and `USB_OTG` back to `OFF`, then power on.
                </TabItem>
                <TabItem value="emmc-micro-sd" label="SD Card Flashing">
                    1. Write the system onto the microSD card. Then, insert the microSD card into the motherboard's card slot and wait for the system to boot.

                    2. Log in to the terminal over Ethernet, Wi-Fi or a USB-to-UART adapter. On the minimal image, follow the prompts at first boot to create a user account and log in with it. The default credentials below apply only to the Klipper image.

                        ```shell title="biqu User"
                        Login: biqu
                        Password: biqu
                        ```

                    3. Run `sudo armbian-install`. If an older image provides only `sudo nand-sata-install`, use that command instead. Verify that the target is the eMMC, select `Boot from eMMC - system on eMMC` and choose `OK`.

                        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-emmc-install-target.webp').default} width="60%"/>

                    4. Select `Yes`, Start erasing and writing the system to eMMC

                        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-emmc-erase-confirmation.webp').default} width="60%"/>

                    5. Select `1 ext4`, and then select `OK`

                        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-emmc-ext4.webp').default} width="60%"/>

                    6. Wait for the write process to complete

                        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-emmc-install-progress.webp').default} width="60%"/>

                    7. After writing is completed, it will prompt whether to power off. Please select `Power off`.

                        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-emmc-power-off.webp').default} width="60%"/>

                    8. After power off, unplug the microSD card and turn it back on to start from eMMC.
                </TabItem>
            </Tabs>

        </details>

        <details>
            <summary>Boot from NVMe using the bootloader on eMMC</summary>

            :::info

            NVMe boot is only supported on systems V3.0.2 and later versions

            The RK3566 loads U-Boot from eMMC before starting the system on NVMe. Power off before installing or removing the NVMe drive.

            :::

            1. Start the system from the SD card first.

            2. Identify the eMMC. Formatting destroys existing data. Back up first, verify that the system is running from microSD and check that the target and its partitions are unmounted.

                ```bash
                findmnt -n -o SOURCE /
                lsblk -o NAME,SIZE,TYPE,MOUNTPOINTS
                cat /sys/block/mmcblk1/device/type
                ```

                The last command should return `MMC`. Stop if it returns `SD`. Run the example below only if `/dev/mmcblk1` is the target eMMC. Stop if the device is in use or you cannot identify it.

                ```shell
                sudo mkfs /dev/mmcblk1
                ```

                If prompted, check the device name again before confirming.

                <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-emmc-format.webp').default} width="60%"/>

            3. Install U-Boot on the eMMC.

                ```shell
                sudo armbian-install
                ```

                And then select `Install/Update the bootloader on eMMC (/dev/mmcblk1)`

            4. Poweroff the system after writing is complete

                ```shell
                sudo poweroff
                ```

            5. Connect to the computer as described in the Windows eMMC procedure. U-Boot should now expose the NVMe drive as USB storage.

            6. Confirm that the destination is the NVMe drive. Write the image with balenaEtcher, safely eject the drive, power off and return both switches to `OFF`.

        </details>

    </TabItem>

    <TabItem value="lite" label="CB2 Lite">

        CB2 Lite has no onboard eMMC. Boot from a microSD card. The NVMe boot procedure for the standard model requires eMMC and does not apply to CB2 Lite.

        1. Download [balenaEtcher](https://etcher.balena.io/).

        2. Connect the microSD card to your computer with a card reader.

        3. Select the downloaded image.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-etcher-select-image.webp').default} width="60%"/>

        4. Verify that the microSD card is selected and click `Flash!`.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-etcher-flash.webp').default} width="60%"/>

        5. After verification, you can set up Wi-Fi by editing `system.cfg` on the BOOT partition as described below.

            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-etcher-complete.webp').default} width="60%"/>

        6. Safely eject the card from the computer. Disconnect power from the carrier board, insert the card into the microSD slot for the compute module, then power on.

        Keep the card inserted while the system is running.

    </TabItem>

</Tabs>

### Erasing eMMC

<Tabs groupId="cb2-board" queryString="board">

    <TabItem value="standard" label="CB2" default>

        :::warning[Risk of data loss]

        Proceed only if you need to remove the existing eMMC system. Back up your files first. Keep U-Boot on eMMC if you boot from NVMe. Formatting is not a secure erase.

        :::

        <Tabs groupId="emmc-write" queryString="emmc-method">
            <TabItem value="emmc-windows" label="Erase from Windows" default>
                1. Power off, remove the microSD card, set `nRPIBOOT` and `USB_OTG` to `ON` and connect the computer via USB OTG.

                2. Choose the steps below for the mode detected by the computer.
                <Tabs groupId="device-mode" queryString="device-mode">
                    <TabItem value="ums-mode" label="UMS (Windows)" default>
                        Check the UMS device capacity in [SD Card Formatter](https://www.sdcard.org/downloads/formatter/). Format only after confirming the target is the eMMC.

                    </TabItem>
                    <TabItem value="loader-mode" label="LOADER">
                        1. Install RKDevTool and the driver as described in the eMMC flashing instructions.

                        2. Use RKDevTool software to erase data.

                            <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-rkdevtool-erase.webp').default} width="60%"/>

                            1. Find the path where the downloaded RKDevTool is located.

                            2. Open the RKDevTool.

                            3. Confirm that `LOADER` is shown. If `MASKROM` appears, stop and check the boot mode. This state alone does not mean that eMMC is empty.

                            4. Click "Advanced Function."

                            5. Click "EraseAll" to begin erasing data from the eMMC.

                            6. "Erasing sectors success" indicates the erasure is complete.
                    </TabItem>
                </Tabs>

                3. When finished, power off and return both switches to `OFF`.
            </TabItem>
            <TabItem value="emmc-micro-sd" label="Erase from microSD">
                1. Boot from the microSD card and log in to a terminal.

                2. Identify the eMMC. Formatting destroys existing data. Back up first, verify that the system is running from microSD and check that the target and its partitions are unmounted.

                    ```bash
                    findmnt -n -o SOURCE /
                    lsblk -o NAME,SIZE,TYPE,MOUNTPOINTS
                    cat /sys/block/mmcblk1/device/type
                    ```

                    The last command should return `MMC`. Stop if it returns `SD`. Run the example below only if `/dev/mmcblk1` is the target eMMC. Stop if the device is in use or you cannot identify it.

                    ```shell
                    sudo mkfs /dev/mmcblk1
                    ```

                    If prompted, check the device name again before confirming.

                    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-emmc-format.webp').default} width="60%"/>
            </TabItem>
        </Tabs>

    </TabItem>

    <TabItem value="lite" label="CB2 Lite">

        CB2 Lite has no eMMC to erase. To reinstall the OS, back up your data and rewrite the microSD card.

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

The screenshot below shows the Wi-Fi settings on an older image.

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-wifi-settings.webp').default} width="60%"/>

### Config overlays

Keep a single `overlays` line in `armbianEnv.txt` on the BOOT partition. Separate the options with spaces. The screenshot below shows HDMI, MCP2515 and I2C1 enabled on an older image.

```systemd title="armbianEnv.txt"
overlays=hdmi mcp2515 i2c1
```

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-overlays.webp').default} width="60%"/>

### Configuring the Display

On V3.1.0, replace the default `hdmi` entry on the `overlays` line in `armbianEnv.txt` with the option for your display. Select only one display and keep the other features on the same line.

| Display | Option |
| --- | --- |
| HDMI | `hdmi` |
| Standard DSI connector | `dsi` |
| Pad5 V2 DSI connector | `dsi_i2c1` |
| TFT35 SPI | `tft35_spi` |
| TFT43 SPI | `tft43_spi` |

To rotate a TFT35 SPI or TFT43 SPI display, uncomment `param_fbtft_spi_rotate` and set it to `0`, `90`, `180` or `270`. The following example rotates a TFT35 SPI display by 90 degrees. Save the file and reboot.

```systemd title="armbianEnv.txt"
overlays=tft35_spi
param_fbtft_spi_rotate=90
```

The screenshots below show an older image. If `armbianEnv.txt` lists `tft_35`, use that option for the TFT35 SPI display. If your older image requires matching KlipperScreen settings, set the display type (`ks_src`) and rotation (`ks_angle`) in `system.cfg`.

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-display-overlays.webp').default} width="60%"/>

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-klipperscreen-rotation.webp').default} width="60%"/>

### Using SPI to CAN

Open the armbianEnv.txt file in the BOOT partition and add "mcp2515" to the overlays configuration.

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-mcp2515-overlay.webp').default} width="60%"/>

### Using CSI Cameras and Configuring Crowsnest

On V3.1.0, append a space followed by `ov5647` or `imx219` to the existing `overlays` line in `armbianEnv.txt` to match your camera. For example, use `overlays=hdmi imx219` for an HDMI display and an IMX219 camera. Save the file and reboot.

Check the camera device node and supported formats before configuring crowsnest. The example below uses `/dev/video0` and UYVY.

```systemd title="crowsnest.conf"
device: /dev/video0

custom_flags: --format=UYVY
```

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-crowsnest-camera.webp').default} width="60%"/>

### Bluetooth

1. Run the following command to scan for nearby Bluetooth devices.

    ```shell
    bluetoothctl --timeout 15 scan on
    ```

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-bluetooth-scan.webp').default} width="60%"/>

2. Find your device in the list and note its MAC address. The example below uses HONOR xSport PRO.

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-bluetooth-mac-address.webp').default} width="60%"/>

3. Replace the sample MAC address with the actual address and connect.

    ```shell
    bluetoothctl connect E0:9D:FA:50:CD:4F
    ```

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-bluetooth-connect.webp').default} width="60%"/>

    1. If you see `Device ... not available`, turn the Bluetooth device off and back on, then repeat steps 1–3.

        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-bluetooth-unavailable.webp').default} width="60%"/>

    2. If the error below occurs, confirm that the system uses PulseAudio before running these commands. Then scan and connect again.

        ```shell
        bluetoothctl remove E0:9D:FA:50:CD:4F # bluetooth device mac address

        rfkill block bluetooth

        sleep 3s

        rfkill unblock bluetooth

        pulseaudio -k

        pulseaudio --start
        ```

        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-bluetooth-connection-error.webp').default} width="60%"/>

4. If reconnecting fails after interrupted playback, close the application using the audio device and try again.

### Audio Output Settings

```shell
aplay -l
```

Identify the headphone sound card. The example shows `card 0`. Use the actual card number in the commands below.

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-audio-devices.webp').default} width="60%"/>

```shell
amixer -c 0 contents
```

View the playback and recording channel settings, as shown in the figure below:

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-audio-controls.webp').default} width="60%"/>

```shell
amixer -c 0 cset numid=1 3
```

Configure the playback channel as shown in the figure below:

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-audio-playback-channel.webp').default} width="60%"/>

```shell
amixer -c 0 cset numid=2 1
```

Set the recording channel as shown in the figure below

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-audio-recording-channel.webp').default} width="60%"/>

Enter the following command to play the audio file: Replace "xxx" with the directory containing the audio file and "xxxxx.wav" with the actual filename.

```shell
aplay -D plughw:0,0 /xxx/xxxxx.wav
```

Enter the following command to record audio (where 10 indicates a 10-second recording). The recording will be saved in the xxx directory with the filename xxxx.wav:

```shell
sudo arecord -Dhw:0,0 -d 10 -f cd -r 44100 -c 2 -t wav /xxx/xxxx.wav
```

Enter the following command to play the recording:

```shell
aplay -D plughw:0,0 /xxx/xxxx.wav
```

## SSH Connect

1. Install [MobaXterm](https://mobaxterm.mobatek.net/download-home-edition.html)

2. After powering on, wait for the system to boot up, which takes about 1–2 minutes.

3. Once the device connects to Wi-Fi or an Ethernet cable, it will be automatically assigned an IP address.

4. Go to the router's management interface and locate the device's IP address (which should be `BIGTREETECH-CB2`/`BTT-CB2`).

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-router-ip.webp').default} width="60%"/>

5. Open the MobaXterm software you have installed, click "Session" then click 'SSH' in the pop-up window. Enter the device's IP address in the "Remote host" field, and click "OK" (Note: Your computer and the device must be on the same local area network).

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-mobaxterm-ssh.webp').default} width="60%"/>

6. The initial accounts below are for the Klipper image. On the minimal image, follow the first-boot prompts to create a regular user. Change the default passwords after signing in.

    ```shell title="root Admin"
    Login: root
    Password: root
    ```

    ```shell title="biqu User"
    Login: biqu
    Password: biqu
    ```

    <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-ssh-login.webp').default} width="60%"/>

## Notes

Approximately 10 seconds after power-on, the system enters the kernel phase. At this point, the power LED remains lit, and the ACT LED flashes continuously, indicating that the system is operating normally.

### Interface Usage

- The PCIe M.2 interface does not support hot-swapping; the SSD must be installed beforehand for the device to be recognized.
