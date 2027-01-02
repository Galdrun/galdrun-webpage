# Device settings

Every client has a settings page of its own. There you set up the network, choose the sound output, turn on remote login (SSH) and change the settings of the sound chip (DAC).

What you can change for a room from everywhere, such as its volume, equalizer or zone, is in the Galdrun web interface instead.

## Open the page

Open `http://<address of the device>:4720/` in a browser. You find the address in your router, or on the **Clients** page of the web interface.

- On a PC with the client, `http://localhost:4720/` works too.
- A device that is not in your network yet opens a Wi-Fi network for the setup: see [Installation](/installation.md#_3-install-a-client-in-each-room).

Changes take effect when you press **Save**. An ESP32 board restarts when you save.

!> The page has no login: anyone in your network can open it. Use Galdrun only in a home network you trust.

## Which device has what

| | Raspberry Pi image | Connector 1, Speaker M | Connector 2 | Connector 3 / Teufel Streamer | ESP32 | Windows or Linux PC |
| --- | --- | --- | --- | --- | --- | --- |
| Name, server, output | yes | yes | yes | yes | yes | yes |
| Network and Wi-Fi | yes | yes | yes | yes | Wi-Fi | no |
| [Audio board](#audio-board-raspberry-pi) | yes | no | no | no | no | no |
| [DAC settings](#dac-settings) | depends on the sound card | yes | yes | shown only | no | no |
| [Hardware clock](#clock-synchronization) | no | yes | yes | yes | no | no |
| [SSH](#remote-login-ssh) | yes | yes | yes | yes | no | no |
| Bluetooth | with a USB adapter | with a USB adapter | with a USB adapter | yes | ESP32-S31 only | no |
| CPU speed | yes | yes | yes | yes | no | no |
| Status lights | no | yes | yes | yes, with brightness | ESP32-S31 only | no |
| Standby | yes | yes | yes | yes | not on this page | yes |
| Deep sleep | no | no | yes | yes | no | no |

The page only shows what your device supports. The Raspberry Pi server image has the same page for its own client. On a PC or a Pi with its own Linux, you set up the network and SSH in the operating system.

## The sections

- **Client:** the name of the room and of the device, the server, and the sound **Output**. **In the system: Deactivated** hides the device from the server, for example on a Pi that is only the server. Leave the **Client id** as it is: with a new one, the server treats the device as a new room and forgets its settings.
- **Wi-Fi** and **Ethernet address:** the wireless network, and a fixed IP address if you want one. A wrong fixed address makes the device unreachable.
- **Audio:** the formats the output can play, and the [DAC settings](#dac-settings) and [clock](#clock-synchronization) if the device has them.
- **Bluetooth:** pair a phone, or choose headphones or a speaker.
- **Buttons & encoders:** what a press, a double press or a long press does.
- **Power:** standby after some minutes without music, and deep sleep where there is one. In deep sleep the device is off the network. A button on the device wakes it, and with a network cable the server does too.
- **LEDs** and **CPU:** the status lights and the processor speed. The default speed is right for most.

## Remote login (SSH)

With SSH you can log in to the device and use its command line. You do not need it for normal use. It is **off** until you turn it on.

**Turn it on**

1. Open the settings page of the device and go to **Remote login (SSH)**.
2. Press **Turn on SSH** and choose a password with at least 8 characters.
3. Wait up to a minute the first time: the device creates its keys.
4. Log in from a terminal on your PC, with the password you chose:

```bash
ssh root@<address of the device>
```

You are logged in as `root` and can change everything on the device, also break it. Turn SSH off again when you no longer need it.

**Change the password or turn SSH off:** use the buttons in the same section. Both need the current password.

**Password forgotten?** It cannot be reset on the page. You have to install the firmware again: from the USB stick on a Connector or Speaker M, or by writing the SD card again on a Raspberry Pi. On a Pi this erases all its settings, and on a Pi server also the library and playlists, so make a backup in the web interface first.

!> Never make SSH reachable from the Internet.

## DAC settings

The DAC is the chip that turns the music into an analog signal. Some devices let you change how it works. You find this under **Audio**, as *DAC settings* with the name of the chip or sound card.

The defaults are right for almost everyone. If you want to try something:

1. Turn the volume down.
2. Change one setting and press **Save**. It applies at once, and again after every restart.
3. If you do not like it, press **Reset Default DAC settings** or **Restore initial card settings**, whichever your device shows.

The names come from the driver of the chip, so they are in English and differ from device to device.

### Connector 1, Connector 2 and Speaker M

| Setting | What it does | Connector 1, Speaker M | Connector 2 |
| --- | --- | --- | --- |
| Master Playback Volume / Switch | Level of the analog output, and on or off. If the room uses hardware volume, the room volume sets them and they are locked here | yes | yes |
| Auto-Mute Switch | Mutes the output while there is only digital silence | yes | yes |
| Soft Ramp Switch | Changes the volume smoothly instead of in one step | yes | yes |
| Zero Cross Switch | Changes the volume where the signal crosses zero, against clicks | yes | yes |
| De-emphasis | Only for rare old recordings made with pre-emphasis. Others sound dull with it | yes | yes |
| Popguard Switch | Reduces the pop when the output turns on or off | yes | no |
| Slow Roll Off Filter Switch | Uses the gentler of the two digital filters of the DAC | no | yes |
| Soft Ramp-Down / Soft Volume Ramp-Up Switch | Fades when the output is muted or unmuted | no | yes |
| Left / Right Channel Inversion Switch | Reverses the polarity of a channel | no | yes |
| Left / Right Output Source | Which channel each output plays, for example to swap left and right | no | yes |
| Link Playback Volume Switch | Uses the left level for both channels | no | yes |
| [Speaker Correction Switch](#sound-correction-speaker-m) | Adjusts the sound to the drivers of the speaker | Speaker M only | no |

**Leave these alone:** *Digital Loopback Switch* and *Digital Sidetone Switch* send the input of the chip to the output. *Master Capture Switch*, *High Pass Filter Switch* and *Dither 16-Bit Data Switch* belong to the input, which Galdrun does not use.

On the Connector 1, the level only changes the analog output. The digital output always has the full level.

### Sound correction (Speaker M)

The original software adjusted the sound to the drivers of the speaker. Galdrun can do that too: turn on **Speaker Correction Switch** and press **Save**. Galdrun knows which drivers your speaker has.

It is off by default, because playback is only bit-perfect without it. It is separate from the equalizer of the room. It needs client v0.2.5 or newer.

### Raspberry Pi

Select the [audio board](#audio-board-raspberry-pi) and the **Output** first. The page then shows the settings that the driver of your sound card offers. This can be a long list, or nothing at all, as with many USB DACs. Each card keeps its own settings.

Some cards have switches that choose what goes to the output. If there is no sound after a change, press **Restore initial card settings**.

### Connector 3 / Teufel Streamer

The page shows the level and the state of the output, but you cannot change them here. Use the volume of the room.

## Audio board (Raspberry Pi)

A sound card on the pins of the Pi (HAT) has to be chosen once:

1. Under **Client**, choose your card as the **Audio board** and press **Apply profile**. The Pi restarts.
2. Select the card as the **Output** and save. The room is silent until you do.

For a USB DAC you only need the second step. If you chose the wrong card, press **Restore previous profile**.

The Pi 1 A and B with the short 26-pin header do not support these cards.

## Clock synchronization

No two sound cards run at exactly the same speed. So that the rooms stay together, Galdrun corrects the difference in one of two ways:

- **Hardware clock:** the clock of the DAC is adjusted. The music stays bit-perfect.
- **Server resampling:** the server adjusts the music a little.

**Automatic** uses the hardware clock where the device has one. Keep it, unless you want to compare. Devices without an adjustable clock always use server resampling and do not show this setting.

## External DAC (ESP32)

Under **Client**, choose **External I2S DAC** as the output, and under **I2S clock** whether the board or the DAC gives the clock. Under **Audio**, tick the formats your DAC can play. The pins are in the [ESP32 guide](https://github.com/Galdrun/galdrun-audio/blob/main/client/esp32/README.md#boards).
