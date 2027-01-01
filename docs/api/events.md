# Live events

`GET /events` is a stream of everything that changes, as [server-sent events](https://developer.mozilla.org/docs/Web/API/Server-sent_events). Use it instead of asking again and again.

```bash
curl -N http://galdrun:4725/api/v1/events
```

```
id: 1041
event: zone.volumeChanged
data: {"zone":"living","volume":0.3,"muted":false}
```

## Using it well

1. Open the stream.
2. Read the state once, for example `GET /zones` and `GET /rooms`.
3. Follow the events.

- **Reconnect** with the header `Last-Event-ID` and the last `id` you saw. The server sends what you missed, as long as it is among the last 256 events.
- **`events.lost`** means some are gone for good. Read the state again. `core.synchronised` and `core.eventsLost` mean the same for zones and rooms.
- **`: ping`** comes when nothing happened for 15 seconds. If you hear nothing for much longer, the connection is dead.
- Browsers' `EventSource` cannot send a token. Use `fetch` and read the stream if one is set.
- Ignore events you do not know. New ones may be added.

## Zones and queues

| Event | When |
| --- | --- |
| `queue.changed` | The queue, its transport or its current item changed; the data is the whole [queue](/api/zones.md#queue) |
| `queue.deleted` | A zone's queue is gone |
| `queue.autoFilled` | AutoFill added music |
| `zone.volumeChanged` | Volume or mute |
| `zone.metadataChanged` | The radio station names another song (`streamTitle`) |
| `zone.userChanged` | Another listener |
| `zone.sleepTimerChanged` | Sleep timer set, cleared or run out |
| `zone.autoFillChanged` | AutoFill settings or state |
| `zone.transport` | Transport of the core |
| `zone.sourceNeeded`, `zone.sourceStarted`, `zone.sourceFailed`, `zone.ended` | Progress of the core from item to item |
| `timedPlay.changed` | A timed play was edited, deleted, started or stopped |

## Rooms

| Event | When |
| --- | --- |
| `room.connected`, `room.disconnected` | A room came or went |
| `room.joined`, `room.left` | It started or stopped playing with its zone |
| `room.notReady`, `room.fellBehind`, `room.leftBehind` | It could not keep up |
| `room.unstable`, `room.stable` | It keeps falling behind, or has recovered |
| `room.input` | A button or knob was used |
| `room.powerState` | Standby or deep sleep |
| `room.localSource` | A phone plays on it by Bluetooth |
| `room.name`, `room.userChanged`, `room.imageChanged` | Name, listener or picture |
| `room.active` | It was switched on or off as a room |
| `room.capabilities`, `room.audioDevices`, `room.bufferConfig`, `room.volumeControl` | Details of the device |
| `room.forgotten` | It was removed |

## Library and collections

| Event | When |
| --- | --- |
| `like.changed`, `favorite.changed` | Added, or removed (`"removed": true` with the `id`) |
| `artwork.changed` | A missing picture was found |
| `library.folderChanged` | A library folder changed |
| `provider.activationChanged` | A music service was activated or switched off |
| `indexer.progress` | Progress of a scan |

## AI

| Event | When |
| --- | --- |
| `ai.commandStarted`, `ai.commandAction`, `ai.commandEnded` | Steps of an [assistant command](/api/ai.md#assistant) |
| `ai.toolCalled` | An assistant used an MCP tool |
| `ai.request` | A request was sent to an AI provider, with its text |
| `proposals.running`, `proposals.changed` | New proposals are being made, or are there |

## Server

| Event | When |
| --- | --- |
| `server.changed` | Name or picture of the server |
| `settings.playbackChanged`, `settings.loggingChanged` | Settings |
| `core.synchronised`, `core.eventsLost` | The state of the core was read again, or was missed |
| `system.metrics`, `rooms.sync` | Measurements, every second |
| `events.lost` | This stream lost events |
