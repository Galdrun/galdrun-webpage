# From Raumfeld to Galdrun

This guide moves a Teufel Raumfeld system to Galdrun: your music, your playlists and favourites, what you last played, and the devices themselves.

> **The order matters.** Copy your playlists **before** you install Galdrun on a Raumfeld device. In a Raumfeld system, one device runs the system for all others. Once that device runs Galdrun, the Raumfeld system and its playlists can no longer be reached.

The steps at a glance:

1. [Check what can move](#_1-check-what-can-move)
2. [Set up the Galdrun server](#_2-set-up-the-galdrun-server)
3. [Add your music](#_3-add-your-music)
4. [Copy from Raumfeld](#_4-copy-from-raumfeld)
5. [Install Galdrun on the devices](#_5-install-galdrun-on-the-devices)
6. [Connect the rooms](#_6-connect-the-rooms)

Raumfeld keeps working through step 4, so you can try Galdrun first and decide then.

## 1. Check what can move

| Raumfeld | In Galdrun |
| --- | --- |
| Connector 1, Connector 2 | Becomes a Galdrun room |
| Connector 3 / Teufel Streamer | Becomes a Galdrun room |
| Speaker M, 1st generation (with an external antenna) | Becomes a Galdrun room |
| Other Raumfeld speakers and soundbars | Galdrun cannot be installed on them. See [Speakers without Galdrun](#speakers-without-galdrun) |
| Music on a NAS or PC | Stays where it is; Galdrun reads the same folders |
| Playlists | Copied by the migration app |
| Favourite songs and TuneIn stations | Copied by the migration app |
| Last played | Copied by the migration app: songs, albums, radio stations, playlists and folders. Raumfeld keeps the last 200 |
| Favourite playlists | Copied as playlists; a playlist cannot be a favourite in Galdrun |
| Room names, zones and other settings | Set up again in Galdrun |

**Tidal and Qobuz:** Galdrun's support for both is unofficial and needs your own subscription and your own API keys. Read the [details](https://github.com/Galdrun/galdrun-audio/blob/main/docs/server/StreamingServices.md) first. Without Tidal in Galdrun, Tidal songs in your playlists cannot be found.

## 2. Set up the Galdrun server

Unlike Raumfeld, Galdrun has a server of its own that is always on. It can be a Raspberry Pi (3 or newer) or a Windows or Linux PC.

1. Download the server for your device from the [homepage](../#server ':ignore').
2. Start it. **Raspberry Pi:** write the image to an SD card with Raspberry Pi Imager (*Use custom*), plug in the network cable and switch it on. **PC:** unpack the download and run `start.cmd` (Windows) or `./start.sh` (Linux).
3. Open the web interface: `http://127.0.0.1:4723/` on that PC, or `http://<address of the server>:4723/` from any device in your network.

!> Use Galdrun only in a home network you trust. The web interface has no login.

## 3. Add your music

In the web interface, open **Music library** and add the folder that Raumfeld uses, for example the share on your NAS. Your files are only read.

- Choose the **same folder** as in Raumfeld if you can. The migration app recognises songs by their path below the shared folder first, and by title, artist and length otherwise.
- If you use Tidal or Qobuz, sign in under **Online services**.
- **Wait until the scan is finished** before you go on. Songs that Galdrun does not know yet cannot be copied into playlists.

## 4. Copy from Raumfeld

The migration app copies your playlists, your favourites and what you last played. It runs on a Windows or Linux PC in the same network. Nothing has to be installed, and Raumfeld is only read, never changed.

1. Download `galdrun-migration` for your PC from [release v0.2.0](https://github.com/Galdrun/galdrun-audio/releases/tag/v0.2.0) (under *Assets*) and unpack it. Newer releases do not contain it, because it has not changed.
2. Start `galdrun-migration.exe`. On Linux: `chmod +x galdrun-migration`, then `./galdrun-migration`.
3. The app looks for both systems and searches everything in Galdrun. With many playlists and Tidal songs this takes several minutes.
4. Press **Save to file** and keep that file. It holds everything Raumfeld has, and you can copy from it later with **Open file**, even when Raumfeld is gone.
5. Tick what you want. Select a playlist to see its songs and which of them Galdrun does not have. For **Last played**, enter how many of the newest you want, or leave the field empty for all.
   A playlist in it is only copied if Galdrun has that playlist or you copy it now.
6. Press the **Copy** button.
7. Look at the playlists in Galdrun and play one or two of them. What you last played is on the start page.

Raumfeld does not tell when or in which room something was played. In Galdrun it is therefore listed after everything you played there.

You can run the app again at any time. A playlist whose name already exists in Galdrun is left as it is, and nothing is added twice to favourites or last played.

### If something is not found

| Problem | What to do |
| --- | --- |
| Raumfeld is not found | Check that it is on and in the same network as the PC. Otherwise enter its address under **Addresses** and press **Search again** |
| Galdrun is not found | For a server on a PC, run the migration app **on that same PC**. From another PC, enter `http://<address of the server PC>:4725`; a server first installed before v0.2.4 must [allow it](/api/#address) first. For a Raspberry Pi, enter `http://<address of the Pi>:4725` |
| Many local songs are missing | The scan may still be running, or the folder is not in Galdrun's music library |
| Last played cannot be copied | The Galdrun server is older than the migration app: update the server. Update the Galdrun app on your phone too |
| Tidal songs are missing | Sign in to Tidal in Galdrun first, then press **Search again** |

## 5. Install Galdrun on the devices

Before you start, check that:

- your playlists are in Galdrun, or at least saved to a file
- the Galdrun server runs and plays

!> Installing **replaces** the Raumfeld software. The Raumfeld app no longer works with that device. You can [go back](#going-back-to-raumfeld) later. Never unplug the power while the installation is running.

Convert **one device first** and try it for a while. If you know which device runs your Raumfeld system, convert that one last.

You need a USB stick formatted as **FAT32** and the client for your device from the [homepage](../#client ':ignore'). Unpack the ZIP; it contains the file for the stick:

| Device | File | USB stick | Full guide |
| --- | --- | --- | --- |
| Connector 1 | `connect.img` | Old USB 2.0 stick, **4 GB or less** | [Connector 1](https://github.com/Galdrun/galdrun-audio/blob/main/releases/client/raumfeld/connector1/README.md) |
| Connector 2 | `connect2.img` | Most sticks up to 32 GB | [Connector 2](https://github.com/Galdrun/galdrun-audio/blob/main/releases/client/raumfeld/connector2/README.md) |
| Connector 3 / Teufel Streamer | `connect3.img` | Most sticks up to 32 GB | [Connector 3](https://github.com/Galdrun/galdrun-audio/blob/main/releases/client/raumfeld/connector3/README.md) |
| Speaker M, 1st generation | `speaker.img` | Old USB 2.0 stick, **4 GB or less** | [Speaker M](https://github.com/Galdrun/galdrun-audio/blob/main/releases/client/raumfeld/speaker-m/README.md) |

1. Copy the file directly onto the stick, not into a folder, and do not rename it.
2. Pull out the power plug of the device (**Speaker M:** turn off the main switch on the back) and plug in the stick.
3. Hold the button and turn the power back on:
   - **Connector 1:** hold **Reset and the standby button**. Keep holding Reset for about 10 seconds.
   - **Connector 2 and 3:** hold **Reset** for about 10 seconds.
   - **Speaker M:** hold **Reset** with a paper clip, turn on the main switch on the back, then press the **power button on the front**. The main switch alone is not enough. Keep holding Reset for about 10 seconds.
4. Wait a few minutes. The device restarts into Galdrun by itself.
5. Remove the stick after the restart.

If it does not work, the full guide of your device explains the lights and what to try. The Connector 1 and the Speaker M in particular do not accept every stick.

After a power cut, the Connector 1 and the Speaker M stay off until you press their power button.

## 6. Connect the rooms

**With a network cable**, the device appears in Galdrun by itself.

**With Wi-Fi**, unplug the network cable. The device opens a Wi-Fi network of its own:

1. Join `Galdrun-Connector1-…`, `Galdrun-Connector2-…`, `Galdrun-Connector3-…` or `Galdrun-SpeakerM-…` with your phone. The password is `galdrun-setup`.
2. Open `http://192.168.77.1:4720/` if the page does not open by itself. If it cannot be reached, switch off mobile data for a moment.
3. Choose your home Wi-Fi, enter its password and save.

Then open **Clients** in the web interface, attach the device to the server if it is not attached yet, and give the room its name. Group rooms into zones on the **Zones** page.

## Speakers without Galdrun

The rooms of a running Raumfeld system can also be used from Galdrun as UPnP speakers. They are listed on the **Clients** page, where you can add them.

This is a compromise:

- They do **not** play in sync with Galdrun rooms, and react with a delay of one to several seconds.
- The Raumfeld system must keep running. Do not convert the device that runs it.

Another way is to connect active speakers that have an audio input to a Galdrun device, such as a Raspberry Pi or a Connector.

## Going back to Raumfeld

Teufel's official reinstallation brings the original software back. It works like the Galdrun installation, with Teufel's file on the USB stick instead:

- [Teufel: reinstalling the firmware](https://support.teufel.de/hc/en-us/articles/360001499849-Teufel-Raumfeld-devices-reinstalling-the-firmware) ([Deutsch](https://support.teufel.de/hc/de/articles/360001499849-Teufel-Raumfeld-Ger%C3%A4te-Neuinstallation-der-Firmware))
- For the Connector 1, see [its guide](https://github.com/Galdrun/galdrun-audio/blob/main/releases/client/raumfeld/connector1/README.md#going-back-to-the-raumfeld-software); for the Speaker M, see [its guide](https://github.com/Galdrun/galdrun-audio/blob/main/releases/client/raumfeld/speaker-m/README.md#going-back-to-the-raumfeld-software)

The Galdrun settings on the device are removed. The Raumfeld system has to be set up again if you converted the device that ran it.

---

Galdrun is not affiliated with, endorsed by or supported by Lautsprecher Teufel GmbH, TIDAL or Qobuz. Their names are trademarks of their owners.
