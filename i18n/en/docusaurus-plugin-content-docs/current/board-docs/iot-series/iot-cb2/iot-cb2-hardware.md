---
sidebar_position: 2
description: CB2 and CB2 Lite pinout and boot options
---

# CB2 Hardware

{/* import lib start */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

{/* import lib end */}

## Size

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-dimensions.webp').default} width="80%"/>

## Pinout

### Pin assignments {/* #pin-info */}

| PIN | Connector | Signal | Description |
| :---------------------------: | :---------------------------------: | :--------------------------------------------: | :---------------------------------------------: |
| 1 | A connector_01 | GND |  |
| 2 | A connector_02 | GND |  |
| 3 | A connector_03 | GBIT_MDI3_P |  |
| 4 | A connector_04 | GBIT_MDI1_P |  |
| 5 | A connector_05 | GBIT_MDI3_N |  |
| 6 | A connector_06 | GBIT_MDI1_N |  |
| 7 | A connector_07 | GND |  |
| 8 | A connector_08 | GND |  |
| 9 | A connector_09 | GBIT_MDI2_N |  |
| 10 | A connector_10 | GBIT_MDI0_N |  |
| 11 | A connector_11 | GBIT_MDI2_P |  |
| 12 | A connector_12 | GBIT_MDI0_P |  |
| 13 | A connector_13 | GND |  |
| 14 | A connector_14 | GND |  |
| 15 | A connector_15 | 1000M_LED |  |
| 16 | A connector_16 | CAMERAB_PDN_L |  |
| 17 | A connector_17 | 100M_LED |  |
| 18 | A connector_18 | SPDIF_TX_M2 |  |
| 19 | A connector_19 | PWM3_IR |  |
| 20 | A connector_20 | NC |  |
| 21 | A connector_21 | WORKING_LEDEN_H |  |
| 22 | A connector_22 | GND |  |
| 23 | A connector_23 | GND |  |
| 24 | A connector_24 | GPIO0_C3 |  |
| 25 | A connector_25 | GPIO4_C2 |  |
| 26 | A connector_26 | GPIO4_C5 |  |
| 27 | A connector_27 | GPIO4_C3 |  |
| 28 | A connector_28 | GPIO0_C0 |  |
| 29 | A connector_29 | GPIO0_A0 |  |
| 30 | A connector_30 | GPIO3_D7 |  |
| 31 | A connector_31 | GPIO0_C1 |  |
| 32 | A connector_32 | GND |  |
| 33 | A connector_33 | GND |  |
| 34 | A connector_34 | GPIO3_D6 |  |
| 35 | A connector_35 | GPIO0_B3 |  |
| 36 | A connector_36 | GPIO0_B4 |  |
| 37 | A connector_37 | GPIO0_A6 |  |
| 38 | A connector_38 | GPIO3_C3 |  |
| 39 | A connector_39 | GPIO4_A2 |  |
| 40 | A connector_40 | GPIO3_C2 |  |
| 41 | A connector_41 | GPIO0_C4 |  |
| 42 | A connector_42 | GND |  |
| 43 | A connector_43 | GND |  |
| 44 | A connector_44 | GPIO3_C1 |  |
| 45 | A connector_45 | GPIO4_A3 |  |
| 46 | A connector_46 | GPIO1_A1 |  |
| 47 | A connector_47 | GPIO4_C6 |  |
| 48 | A connector_48 | GPIO1_A0 |  |
| 49 | A connector_49 | GPIO0_B0 |  |
| 50 | A connector_50 | GPIO0_C7 |  |
| 51 | A connector_51 | GPIO0_D0 | DEBUG UART |
| 52 | A connector_52 | GND |  |
| 53 | A connector_53 | GND |  |
| 54 | A connector_54 | GPIO3_A1 |  |
| 55 | A connector_55 | GPIO0_D1 | DEBUG UART |
| 56 | A connector_56 | GPIO4_B3 |  |
| 57 | A connector_57 | SDC0-CLK | SDCARD Clock signal |
| 58 | A connector_58 | GPIO4_B2 |  |
| 59 | A connector_59 | GND |  |
| 60 | A connector_60 | GND |  |
| 61 | A connector_61 | SDC0-D3 | SDCARD Data3 signal |
| 62 | A connector_62 | SDC0-CMD | SDCARD CMD signal |
| 63 | A connector_63 | SDC0-D0 | SDCARD Data0 signal |
| 64 | A connector_64 | NC |  |
| 65 | A connector_65 | GND |  |
| 66 | A connector_66 | GND |  |
| 67 | A connector_67 | SDC0-D1 | SDCARD Data1 signal |
| 68 | A connector_68 | NC |  |
| 69 | A connector_69 | SDC0-D2 | SDCARD Data2 signal |
| 70 | A connector_70 | NC |  |
| 71 | A connector_71 | GND |  |
| 72 | A connector_72 | NC |  |
| 73 | A connector_73 | GPIO0_B5 |  |
| 74 | A connector_74 | GND |  |
| 75 | A connector_75 | GPIO3_D2 |  |
| 76 | A connector_76 | GPIO3_D3 | SDCARD detect |
| 77 | A connector_77 | VCC_5V | 5V IN /2A |
| 78 | A connector_78 | NC |  |
| 79 | A connector_79 | VCC_5V | 5V IN /2A |
| 80 | A connector_80 | GPIO4_B5 |  |
| 81 | A connector_81 | VCC_5V | 5V IN /2A |
| 82 | A connector_82 | GPIO4_B4 |  |
| 83 | A connector_83 | VCC_5V | 5V IN /2A |
| 84 | A connector_84 | 3V3 | 3.3 V output / 100 mA |
| 85 | A connector_85 | VCC_5V | 5V IN /2A |
| 86 | A connector_86 | 3V3 | 3.3 V output / 100 mA |
| 87 | A connector_87 | VCC_5V | 5V IN /2A |
| 88 | A connector_88 | 1V8 | 1.8v out /100mA |
| 89 | A connector_89 | GPIO3_B4 |  |
| 90 | A connector_90 | 1V8 | 1.8v out /100mA |
| 91 | A connector_91 | NC |  |
| 92 | A connector_92 | PWRON |  |
| 93 | A connector_93 | RECOVERY |  |
| 94 | A connector_94 | NC |  |
| 95 | A connector_95 | GPIO4_A1 |  |
| 96 | A connector_96 | NC |  |
| 97 | A connector_97 | GPIO4_A5 |  |
| 98 | A connector_98 | GND |  |
| 99 | A connector_99 | PMIC_PWRON |  |
| 100 | A connector_100 | AP-RESET |  |
| 101 | B connector_1 | USB_OTG0_ID |  |
| 102 | B connector_2 | PCIE20_CLKREQn_M2 |  |
| 103 | B connector_3 | USB_OTG0_DM |  |
| 104 | B connector_4 | LINEOUTL |  |
| 105 | B connector_5 | USB_OTG0_DP |  |
| 106 | B connector_6 | LINEOUTR |  |
| 107 | B connector_7 | GND |  |
| 108 | B connector_8 | GND |  |
| 109 | B connector_9 | PCIE20_PERSTn_M2 |  |
| 110 | B connector_10 | PCIE20_REFCLKP |  |
| 111 | B connector_11 | GPIO4_B0 |  |
| 112 | B connector_12 | PCIE20_REFCLKN |  |
| 113 | B connector_13 | GND |  |
| 114 | B connector_14 | GND |  |
| 115 | B connector_15 | MIPI_CSI_RX_D0N |  |
| 116 | B connector_16 | PCIE20_RXP |  |
| 117 | B connector_17 | MIPI_CSI_RX_D0P |  |
| 118 | B connector_18 | PCIE20_RXN |  |
| 119 | B connector_19 | GND |  |
| 120 | B connector_20 | GND |  |
| 121 | B connector_21 | MIPI_CSI_RX_D1N |  |
| 122 | B connector_22 | PCIE20_TXP |  |
| 123 | B connector_23 | MIPI_CSI_RX_D1P |  |
| 124 | B connector_24 | PCIE20_TXN |  |
| 125 | B connector_25 | GND |  |
| 126 | B connector_26 | GND |  |
| 127 | B connector_27 | MIPI_CSI_RX_CLK0N |  |
| 128 | B connector_28 | USB3-DM |  |
| 129 | B connector_29 | MIPI_CSI_RX_CLK0P |  |
| 130 | B connector_30 | USB3-DP |  |
| 131 | B connector_31 | GND |  |
| 132 | B connector_32 | GND |  |
| 133 | B connector_33 | MIPI_CSI_RX_D2N |  |
| 134 | B connector_34 | MIC1_IN |  |
| 135 | B connector_35 | MIPI_CSI_RX_D2P |  |
| 136 | B connector_36 | MIC2_IN |  |
| 137 | B connector_37 | GND |  |
| 138 | B connector_38 | GND |  |
| 139 | B connector_39 | MIPI_CSI_RX_D3N |  |
| 140 | B connector_40 | MIPI_CSI_RX_CLK1N |  |
| 141 | B connector_41 | MIPI_CSI_RX_D3P |  |
| 142 | B connector_42 | MIPI_CSI_RX_CLK1P |  |
| 143 | B connector_43 | GPIO4_A7 |  |
| 144 | B connector_44 | GND |  |
| 145 | B connector_45 | HP_SNS |  |
| 146 | B connector_46 | USB2_HOST2_DP |  |
| 147 | B connector_47 | HP_DET_L |  |
| 148 | B connector_48 | USB2_HOST2_DM |  |
| 149 | B connector_49 | SARADC_VIN2 |  |
| 150 | B connector_50 | GND |  |
| 151 | B connector_51 | HCEC | HDMI CEC |
| 152 | B connector_52 | USB3_HOST1_DP |  |
| 153 | B connector_53 | HHPD | HDMI Hotplug |
| 154 | B connector_54 | USB3_HOST1_DM |  |
| 155 | B connector_55 | GND |  |
| 156 | B connector_56 | GND |  |
| 157 | B connector_57 | MIPI_DSI_TX0_D0N |  |
| 158 | B connector_58 | USB3_HOST1_SSTXP |  |
| 159 | B connector_59 | MIPI_DSI_TX0_D0P |  |
| 160 | B connector_60 | USB3_HOST1_SSTXN |  |
| 161 | B connector_61 | GND |  |
| 162 | B connector_62 | GND |  |
| 163 | B connector_63 | MIPI_DSI_TX0_D1N |  |
| 164 | B connector_64 | USB3_HOST1_SSRXP |  |
| 165 | B connector_65 | MIPI_DSI_TX0_D1P |  |
| 166 | B connector_66 | USB3_HOST1_SSRXN |  |
| 167 | B connector_67 | GND |  |
| 168 | B connector_68 | GND |  |
| 169 | B connector_69 | MIPI_DSI_TX0_CLKN |  |
| 170 | B connector_70 | HTX2P | HDMI TX2 Positive. |
| 171 | B connector_71 | MIPI_DSI_TX0_CLKP |  |
| 172 | B connector_72 | HTX2N | HDMI TX2 Negative. |
| 173 | B connector_73 | GND |  |
| 174 | B connector_74 | GND |  |
| 175 | B connector_75 | MIPI_DSI_TX1_D0N |  |
| 176 | B connector_76 | HTX1P | HDMI TX1 Positive. |
| 177 | B connector_77 | MIPI_DSI_TX1_D0P |  |
| 178 | B connector_78 | HTX1N | HDMI TX1 Negative. |
| 179 | B connector_79 | GND |  |
| 180 | B connector_80 | GND |  |
| 181 | B connector_81 | MIPI_DSI_TX1_D1N |  |
| 182 | B connector_82 | HTX0P | HDMI TX0 Positive. |
| 183 | B connector_83 | MIPI_DSI_TX1_D1P |  |
| 184 | B connector_84 | HTX0N | HDMI TX0 Negative. |
| 185 | B connector_85 | GND |  |
| 186 | B connector_86 | GND |  |
| 187 | B connector_87 | MIPI_DSI_TX1_CLKN |  |
| 188 | B connector_88 | HTXCP | HDMI CLK Positive. |
| 189 | B connector_89 | MIPI_DSI_TX1_CLKP |  |
| 190 | B connector_90 | HTXCN | HDMI CLK Negative. |
| 191 | B connector_91 | GND |  |
| 192 | B connector_92 | GND |  |
| 193 | B connector_93 | MIPI_DSI_TX1_D2N |  |
| 194 | B connector_94 | MIPI_DSI_TX1_D3N |  |
| 195 | B connector_95 | MIPI_DSI_TX1_D2P |  |
| 196 | B connector_96 | MIPI_DSI_TX1_D3P |  |
| 197 | B connector_97 | GND |  |
| 198 | B connector_98 | GND |  |
| 199 | B connector_99 | HSDA | HDMI I2C |
| 200 | B connector_100 | HSCL | HDMI I2C |

## Interface Overview

### SW1 Button Description

<Tabs groupId="cb2-board" queryString="board">

    <TabItem value="standard" label="CB2" default>

        Pressing and holding SW1 shorts the eMMC signal line to GND, preventing communication between the controller and the eMMC.

        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-interface-1.webp').default} width="80%"/>

        <ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-interface-2.webp').default} width="80%"/>

    </TabItem>

    <TabItem value="lite" label="CB2 Lite">

        CB2 Lite has no onboard eMMC. You do not need to hold SW1 to boot from microSD. With the carrier board powered off, insert the system card into the slot for the compute module.

    </TabItem>

</Tabs>

### GPIO (40-pin) {/* #40-pin-gpio */}

<ImageView src={require('@site/docs/board-docs/iot-series/iot-cb2/img/cb2-pi2-gpio.webp').default} width="80%"/>

The GPIO pins are calculated as follows:

`GPIO4_B2 = ('B' - 'A') * 8 + 2 = 1 * 8 + 2 = gpiochip4/gpio10`

`GPIO3_D7 = ('D' - 'A') * 8 + 7 = 3 * 8 + 7 = gpiochip3/gpio31`
