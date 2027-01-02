# Installation

A Galdrun system has two parts:

- **One server.** It knows your music, runs the queues and has the web interface. It should always be on.
- **One client per room.** It runs on the device that is connected to the speakers or the amplifier.

The server and a client can run on the same device.

1. [Install the server](#_1-install-the-server)
2. [Add your music](#_2-add-your-music)
3. [Install a client in each room](#_3-install-a-client-in-each-room)
4. [Connect the rooms](#_4-connect-the-rooms)
5. [Install the mobile app](#_5-install-the-mobile-app) (optional)

All downloads are on the [homepage](../ ':ignore'). Moving from a Raumfeld system? Follow [From Raumfeld to Galdrun](/migration/raumfeld.md) instead: there, the order of the steps matters.

!> Use Galdrun only in a home network you trust, and never open it to the Internet. The web interface has no login.

## 1. Install the server

| Device | Download | Good to know |
| --- | --- | --- |
| Raspberry Pi 3 B/B+, 4 or 5 | SD card image | The easiest way: server and client start by themselves. For a large library or many rooms, take a Pi 4 or 5 with 2 GB or more |
| Windows PC | Windows x64 | Windows 10 or 11, 64-bit |
| Linux PC | Linux x64 | Ubuntu 26.04 or newer, or another Linux with glibc 2.43 or newer |
| ARM device with its own Linux | Linux ARMv7 (32-bit) or ARMv8 (64-bit) | Raspberry Pi 3 or newer; Raspberry Pi OS or DietPi Bullseye or newer |

### Raspberry Pi

You need an SD card of 4 GB or more. Everything on it is erased.

1. Download the [server image](../#server ':ignore') for your model and unpack the ZIP.
2. Write the file `galdrun-server-rpi…-sdcard.img.gz` to the card with [Raspberry Pi Imager](https://www.raspberrypi.com/software/): choose **Use custom** and select the file.
3. Put the card into the Pi, connect a network cable and switch it on.
4. Look up the address of the Pi in your router. Its name there starts with `galdrun-server-rpi`.
5. Open `http://<address of the Pi>:4723/` in a browser.

**Without a network cable**, the Pi opens a Wi-Fi network of its own. Join `Galdrun-Server-RPi…` with the password `galdrun-setup`, open `http://192.168.77.1:4720/` and choose your home Wi-Fi.

The Pi can also be a room: select its audio output at `http://<address of the Pi>:4720/`. If it should only be the server, set **In the system** to **Deactivated** there.

### Windows

1. Download the [server](../#server ':ignore') for Windows and unpack it to a folder of its own, for example `C:\Galdrun`.
2. Run `start.cmd`. If the Windows firewall asks, allow access in private networks.
3. Open `http://127.0.0.1:4723/` on that PC, or `http://<address of the PC>:4723/` from any device in your network.

The server runs as long as the window is open. Ctrl+C stops it.

### Linux

1. Download the [server](../#server ':ignore') for your system and unpack it.
2. Run `./start.sh` in the unpacked folder.
3. Open `http://127.0.0.1:4723/` on that device, or `http://<its address>:4723/` from any device in your network.

The server runs as long as the terminal is open. Ctrl+C stops it.

### Start with the PC

To start the server by itself with Windows or Linux, set it up as a service. The commands are in the [README of the server download](https://github.com/Galdrun/galdrun-audio/blob/main/scripts/release/bundle/README.md#as-services).

### Reach a PC server from other devices

A new installation of v0.2.4 or later is open to your network: the web interface and the mobile app work from every device. If they do not, check the [firewall](#firewall).

A server that was first installed with an **older version** can only be opened on that PC, also after an update, because your settings are kept. The same is true if you run it as a service with a configuration of your own. To open it:

1. Stop the server and open `config/server.json` in its folder.
2. Add `bind` to `gui` (web interface) and add `api` (mobile app). Keep the other lines:

```json
{
  "dataDirectory": "../data",
  "logging": { "file": "../logs/server.log" },
  "api": { "bind": "0.0.0.0" },
  "gui": {
    "bind": "0.0.0.0",
    "logs": [ { "name": "core", "path": "../logs/core.log" } ]
  }
}
```

3. Start the server again and open `http://<address of the PC>:4723/` on the other device.

Anyone in your network can control Galdrun. To allow it only on the PC itself, set both `bind` values to `127.0.0.1`. The API can be protected with a [token](/api/#token).

### Firewall

If a firewall runs on the server, allow these ports from your home network:

| Port | For |
| --- | --- |
| TCP 4711, 4712 | The rooms |
| UDP 4721 | Finding the rooms |
| TCP 4723 | The web interface from other devices |
| TCP 4725 | The mobile app and the API |

## 2. Add your music

In the web interface, under **Settings**:

- **Music library:** add a folder on the server or a share on your NAS. Your files are only read. The first scan can take a while.
- **Online services:** Tidal and Qobuz. Both are unofficial and need your own subscription and your own API keys. Read the [details](https://github.com/Galdrun/galdrun-audio/blob/main/docs/server/StreamingServices.md) first.

## 3. Install a client in each room

Take the [client](../#client ':ignore') for the device. The info button on each card shows what the device can do.

### Raspberry Pi as a room

Every model from the Pi 1 to the Pi 5 and the Zero models work. You need an SD card of 1 GB or more. Everything on it is erased.

1. Download the client image for your model and unpack the ZIP.
2. Write the file `galdrun-rpi…-sdcard.img.gz` to the card with Raspberry Pi Imager (**Use custom**).
3. Connect your USB DAC or sound card HAT, put the card in and switch the Pi on.
4. **With a network cable**, look up its address in your router; its name starts with `galdrun-rpi`. Open `http://<address>:4720/`.
   **With Wi-Fi**, join `Galdrun-RPi…` with the password `galdrun-setup`, open `http://192.168.77.1:4720/` and choose your home Wi-Fi. Then open the settings page at its new address.
5. For a sound card HAT, choose it under **Audio board**; the Pi restarts.
6. Select the **Output**. Until you do, the room stays silent.

The Pi 1 A, A+ and the first Zero have no network of their own and need a USB network adapter.

### Windows PC as a room

1. Download the client for Windows and unpack it to a folder of its own, not under `Program Files`.
2. Run `galdrun-client.exe`. If the Windows firewall asks, allow access in private networks.
3. Choose the sound card at `http://localhost:4720/` if it should not be the Windows default.

While Galdrun plays, other programs cannot use that sound card. To share it, start the client with `galdrun-client.exe --audio-mode shared`; playback is then no longer bit-perfect.

!> The Windows volume has no effect in this mode. Turn your amplifier down before you play for the first time.

### Linux PC or ARM device as a room

1. Install the sound library: `sudo apt install libasound2`, or `libasound2t64` on newer systems.
2. Download the client for your system and unpack it. The **installed system** decides, not the processor: a 32-bit Linux needs a 32-bit client.
3. Start it in the unpacked folder:

```bash
cp client.example.json client.json   # first time only
./run.sh --config ./client.json
```

4. Choose the sound card at `http://<address of the device>:4720/`.

The client runs as long as the terminal is open. To start it with the device, create `/etc/systemd/system/galdrun-client.service`. Replace `pi` with your user and `/home/pi/galdrun-client` with the unpacked folder:

```ini
[Unit]
Description=Galdrun audio client
Wants=network-online.target
After=network-online.target sound.target

[Service]
User=pi
SupplementaryGroups=audio
WorkingDirectory=/home/pi/galdrun-client
ExecStart=/home/pi/galdrun-client/run.sh --config /home/pi/galdrun-client/client.json
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

Then stop the client in the terminal and run `sudo systemctl enable --now galdrun-client`.

### ESP32

1. Download the firmware for your board and unpack it. It only works on exactly that board.
2. Connect the board by USB and install [Python](https://www.python.org/) and the flash tool: `pip install esptool`.
3. Run the command from the `README.md` in the unpacked folder, in that folder. Replace `COM5` with the port of your board.
4. The board opens a Wi-Fi network without a password, `Galdrun-ESP32…`. Join it, open `http://192.168.4.1/` if the page does not open by itself, choose your home Wi-Fi (2.4 GHz) and press **Save and restart**.

### Raumfeld Connector, Speaker M and Teufel Streamer

Galdrun is installed from a USB stick and **replaces** the original software. Follow [From Raumfeld to Galdrun](/migration/raumfeld.md#_5-install-galdrun-on-the-devices), and copy your playlists first.

## 4. Connect the rooms

1. Open **Clients** in the web interface. New devices appear there by themselves.
2. If a device is shown as *unattached*, attach it to the server.
3. Open its settings and give the room a name.
4. Open **Zones**. Every room has a zone of its own at first. To play the same music in several rooms, add them to one zone.
5. Pick some music and play it.

Each device also has a settings page of its own, for example for its network, SSH and the DAC: see [Device settings](/device-settings.md).

## 5. Install the mobile app

The app is for Android 7.0 or newer. It is still in testing.

1. Download the [app](../#app ':ignore') on your phone and open the file. Android asks whether you want to allow the installation.
2. The app finds the server by itself. Otherwise, enter the server's address.

If the server runs on a PC and the app does not find it, see [Reach a PC server from other devices](#reach-a-pc-server-from-other-devices).

## Updates

The web interface shows when there is a newer version of the server. For the rooms, open **Clients** and the settings of the room: **Update** appears there when there is a newer client. A server that runs as a Windows service is updated by hand.

## If something does not work

| Problem | What to do |
| --- | --- |
| The web interface does not open | On a PC, try it on that same PC first, then see [Reach a PC server from other devices](#reach-a-pc-server-from-other-devices). On a Pi, check the address and wait a minute after switching it on |
| A room does not appear under **Clients** | Check that it is in the same network as the server, not in a guest Wi-Fi, and check the [firewall](#firewall) |
| The room is there but silent | Select the output in the device's settings (`http://<address>:4720/`), and check volume and mute |
| The app does not find the server | The phone must be in the same network. For a server on a PC, see [above](#reach-a-pc-server-from-other-devices) |
