# Zones and playback

A zone is one or more rooms playing in sync, with one queue. Every room that is not grouped has a zone of its own, so zones are never created by hand.

## Zones

| Request | What it does |
| --- | --- |
| `GET /zones` | All zones, each with its queue |
| `GET /zones/{zone}` | One zone |
| `PATCH /zones/{zone}` | Volume, mute or AutoFill: `volume`, `muted`, `autoFill` |
| `PUT /zones/{zone}/clients` | Set which rooms belong to the zone |
| `DELETE /zones/{zone}` | Dissolve the zone and its queue; its rooms get their own zones again |

The main fields of a zone:

| Field | Meaning |
| --- | --- |
| `zone`, `name` | The id, and the name to show (its rooms' names) |
| `desired` | `clients`, `volume` and `muted` as asked for |
| `actual` | What the core reports, such as members and playing format |
| `queue` | The [queue](#queue) |
| `streamTitle` | What the radio station says is playing |
| `user` | The zone's listener, `""` for the household |
| `autoFill`, `sleepTimer` | Their current state |

### Group rooms

Send the **complete** list of rooms, not only the new one. A room you leave out gets a zone of its own again.

```bash
curl -X PUT http://galdrun:4725/api/v1/zones/living/clients \
  -H "Content-Type: application/json" -d '{"clients": ["living", "kitchen"]}'
```

### AutoFill

AutoFill adds matching songs before the queue runs out. Send any of these fields in `autoFill`:

| Field | Meaning |
| --- | --- |
| `enabled` | On or off |
| `threshold` | Fill when this many tracks or fewer follow the current one (0 to 20) |
| `count` | How many to add (1 to 50) |
| `source` | `ai` or `recommendations` |
| `request` | A wish in words for the AI, such as `"calm jazz"` (up to 500 characters) |
| `fallback` | Use `recommendations` when the AI fails |
| `avoidRecent` | Skip tracks among the last this many plays (0 for none) |

A queue with shuffle or `"repeat": "all"` is never filled; the zone's `autoFill.waiting` says so.

## Transport

These answer the zone's new queue state. Only `play` and `seek` take a body.

| Request | What it does |
| --- | --- |
| `POST /zones/{zone}/play` | Resume, or play the current item. With `{"item": 12}` play that queue item |
| `POST /zones/{zone}/pause` | Pause |
| `POST /zones/{zone}/stop` | Stop |
| `POST /zones/{zone}/next` | Next item |
| `POST /zones/{zone}/previous` | Previous item |
| `POST /zones/{zone}/seek` | Jump within an item: `{"item": 12, "positionMs": 60000}`. Radio cannot seek |

`play` also takes `"fromStart": true` to begin an audiobook at its start instead of where the listener stopped.

## Queue

| Request | What it does |
| --- | --- |
| `GET /zones/{zone}/queue` | The queue |
| `PATCH /zones/{zone}/queue` | `repeat` (`off`, `one`, `all`) and `shuffle` |
| `POST /zones/{zone}/queue/items` | Add music |
| `PATCH /zones/{zone}/queue/items/{item}` | Move an item: `{"index": 0}` |
| `DELETE /zones/{zone}/queue/items/{item}` | Remove an item |
| `POST /zones/{zone}/queue/clear` | Clear it: `{}`, `{"keepCurrent": true}`, or only some: `{"items": [3, 4]}` |
| `POST /zones/{zone}/queue/save` | Save as a playlist: `name`, optional `folder` and `overwrite` |

```json
{
  "zone": "living",
  "items": [
    { "id": 12, "title": "So What", "item": { "kind": "track", "providerId": "local", "providerItemId": "track:42", "title": "So What" } }
  ],
  "current": 12,
  "repeat": "off",
  "shuffle": false,
  "transport": "playing",
  "positionMs": 61000,
  "durationMs": 562000
}
```

`transport` is `stopped`, `starting`, `playing` or `paused`. An item that could not be played has a `failure` with the reason.

### Add music

Send exactly **one** of these:

| Field | Adds |
| --- | --- |
| `tracks` | A list of tracks, as search or browse answered them |
| `station` | A radio station |
| `playlist` | A saved playlist, by id |
| `favorite` | A favourite, by id |
| `node` | An album, folder or book: `{"provider": "local", "id": "<nodeId>"}` |

Without more, the music goes to the end. To place it elsewhere, add one of:

- `"next": true`: right after the current item
- `"replace": true`: instead of the whole queue, which then stands still until you call `play`
- `"index": 3`: before the item at that place

For audiobooks, `"group": true` keeps a book as one item and `"fromStart": true` ignores the saved position.

## Sleep timer

| Request | What it does |
| --- | --- |
| `GET /zones/{zone}/sleep-timer` | `active`, `endsAt` and `remainingSeconds` |
| `PUT /zones/{zone}/sleep-timer` | Start it: `{"minutes": 30}`, 1 to 720. `0` switches it off |
| `DELETE /zones/{zone}/sleep-timer` | Switch it off |

When the time is up, the music fades out. A server restart ends all sleep timers.

## Timed plays

A timed play starts and stops a playlist in some rooms by a weekly schedule.

| Request | What it does |
| --- | --- |
| `GET /timed-plays` | All of them |
| `GET /timed-plays/{id}` | One |
| `POST /timed-plays` | Create one |
| `PUT /timed-plays/{id}` | Replace its whole definition |
| `PATCH /timed-plays/{id}` | Only switch it: `{"enabled": false}` |
| `DELETE /timed-plays/{id}` | Delete it, and stop what it started |

```json
{
  "name": "Good morning",
  "rooms": ["kitchen"],
  "playlist": 4,
  "volume": 0.25,
  "shuffle": true,
  "repeat": "all",
  "fadeInSeconds": 20,
  "blocks": [
    { "day": "monday", "start": 390, "end": 480 },
    { "day": "saturday", "start": 540, "end": 660, "overrideVolume": true, "volume": 0.4 }
  ]
}
```

- `start` and `end` are minutes of the day in the server's local time: 390 is 6:30, 1440 is midnight. Blocks of one day may not overlap.
- `fadeInSeconds` and `fadeOutSeconds` go up to 600. `autoFill` keeps the music going when the playlist ends, but not together with shuffle or repeat all.
- `resume` of a block (on by default) continues where the last run stopped.

In the answer, your definition is in `definition`, and `run` is there while it is playing.
