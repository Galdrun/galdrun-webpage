# Rooms and devices

A room is a playing device. To group rooms, see [Zones](/api/zones.md#group-rooms).

## Rooms

| Request | What it does |
| --- | --- |
| `GET /rooms` | All rooms the server knows |
| `GET /rooms/{client}` | One room |
| `PATCH /rooms/{client}` | Change its settings |
| `DELETE /rooms/{client}` | Forget a room that is gone for good. `409` while it is connected |
| `POST /rooms/{client}/rejoin` | Let it join its zone's stream again |
| `POST /rooms/{client}/wake` | Wake a device from deep sleep over the network |
| `POST /rooms/{client}/rescan` | Look for its audio devices again |
| `GET /rooms/{client}/image` | The room's picture |
| `PUT /rooms/{client}/image` | Set it: the raw bytes of a JPEG, PNG, GIF or WebP |
| `DELETE /rooms/{client}/image` | Remove it |

`actual.connected` says whether the room is online. With `actual.powerState` `"sleep"` it is offline but can be woken; playing music in its zone does that too.

### Room settings

Send any of these with `PATCH /rooms/{client}`:

| Field | Meaning |
| --- | --- |
| `volume`, `muted` | The room's own level |
| `name` | Its name. The device keeps it, so it must be online |
| `user` | Its listener, `""` for the household |
| `maxVolumeDb` | The level at full volume, -60 to 0; `0` for no limit |
| `equalizer` | The whole [equalizer](#equalizer) |
| `outputLatencyMs` | Delay of the speaker or amplifier, to be evened out |
| `audioControl` | `auto` or `bitPerfect` |
| `driftCorrection` | `auto`, `resampling` or `hardwareClock` |
| `volumeControl` | `auto`, `hardware`, `software` or `disabled` |
| `normalization` | Loudness normalization on the device |
| `audioDeviceId` | The output to use; choices are in `actual.audioDevices` |
| `bufferMs` | The device's buffer |
| `inputsEnabled` | For a Bluetooth output room: follow the buttons of its device's own room |

Several settings are applied one after the other. If one is refused, those before it stay changed. The last ones in the table, from `driftCorrection` to `bufferMs`, are kept on the device and need it online.

## Equalizer

| Request | What it does |
| --- | --- |
| `GET /equalizer/profiles` | All profiles, built-in and own |
| `PUT /equalizer/profiles/{name}` | Create or replace an own profile: `preampDb` and `bands` |
| `DELETE /equalizer/profiles/{name}` | Delete an own profile |
| `POST /rooms/{client}/equalizer/profile` | Copy a profile into a room and switch it on: `{"profile": "Warm"}` |

```json
{
  "enabled": true,
  "preampDb": -3,
  "bands": [
    { "type": "lowShelf", "frequencyHz": 90, "q": 0.7, "gainDb": 3 },
    { "type": "peak", "frequencyHz": 2500, "q": 1.4, "gainDb": -2 }
  ]
}
```

Up to 20 bands. `type` is `peak`, `lowShelf`, `highShelf`, `highPass` or `lowPass`. Allowed are `preampDb` -30 to 12, `gainDb` -24 to 24, `frequencyHz` 10 to 24000 and `q` 0.1 to 10.

## Device settings

These reach the device itself, so it must be online. Not every device has every setting; answers with `supported` say so.

| Request | What it does |
| --- | --- |
| `GET /rooms/{client}/network` | Network state |
| `PATCH /rooms/{client}/network` | Ethernet speed: `{"speedMbps": "…"}` with a value the device offers |
| `GET /rooms/{client}/leds` | LED state |
| `PATCH /rooms/{client}/leds` | `{"off": true}` |
| `GET /rooms/{client}/bluetooth` | Quality for Bluetooth headphones |
| `PATCH /rooms/{client}/bluetooth` | `{"quality": "high"}`, `medium` or `low` |
| `GET /rooms/{client}/power` | Standby state and delays |
| `PATCH /rooms/{client}/power` | `standbyAfterSeconds`, `deepSleepAfterSeconds` |
| `POST /rooms/{client}/power` | `{"action": "standbyOn"}`, `standbyOff`, `toggleStandby` or `deepSleep` |
| `PATCH /rooms/{client}/inputs/{inputId}` | What a button or knob does |
| `POST /rooms/{client}/control` | Any other setting of the device's own page |

### Buttons and knobs

The room's `actual.inputs` lists them. Send the gestures to change; the others stay:

```json
{
  "click": { "action": "togglePause" },
  "doubleClick": { "action": "next" },
  "longPress": { "action": "action1" }
}
```

`action1` to `action10` do nothing in Galdrun. They only appear as [`room.input`](/api/events.md) events, so your own automation can react to a button in the room.

### Direct device commands

`POST /rooms/{client}/control` passes `{"command": "…", "params": {…}}` to the device and answers what it says. Allowed commands:

`getNetwork`, `setNetwork`, `scanNetworks`, `getNetworks`, `getCpu`, `setCpu`, `getSsh`, `setSsh`, `getDac`, `setDac`, `resetDac`, `getAudioProfile`, `setAudioProfile`, `getBluetooth`, `scanBluetooth`, `pairBluetooth`, `setBluetoothHeadphones`, `setBluetoothQuality`, `getLeds`, `setLeds`, `getPower`, `setPower`, `getUpdate`, `getActive`, `setActive`, `getServer`, `restart`

!> `setNetwork` can cut the device off your network. Check the values twice.

## Device updates

| Request | What it does |
| --- | --- |
| `GET /clients/updates` | Version and available update of every device |
| `GET /rooms/{client}/update` | The same for one room |
| `POST /rooms/{client}/update` | Install the newest client. `409` if there is nothing newer |
| `POST /rooms/{client}/kernel-update` | Install the newest system kernel on a Galdrun image; the device restarts |

## Finding devices

| Request | What it does |
| --- | --- |
| `GET /clients/discovered` | Every client heard on the network, connected or not |
| `POST /clients/{client}/attach` | Connect it to this server. Optional `{"server": "host:port"}` |
| `POST /clients/{client}/detach` | Release it |

## UPnP speakers

| Request | What it does |
| --- | --- |
| `GET /upnp/renderers` | Search for UPnP speakers; takes about 3 seconds |
| `GET /upnp/rooms` | Those that are rooms already |
| `POST /upnp/rooms` | Make one a room: `{"udn": "…", "name": "Bathroom"}` |
| `DELETE /upnp/rooms/{client}` | Remove the room |
