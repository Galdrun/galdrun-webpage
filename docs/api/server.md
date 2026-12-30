# Server and backup

## State

| Request | What it does |
| --- | --- |
| `GET /status` | Version, core connection, library, providers |
| `GET /system` | Load of the server machine and of the rooms |
| `GET /diagnostics` | A ZIP for a bug report: logs, configuration and state |

Secrets are left out of the diagnostics, but room names, addresses and folder paths can be in it. Look through it before you share it.

## Name and picture

| Request | What it does |
| --- | --- |
| `GET /server` | The server's `name` and whether it `hasImage` |
| `PATCH /server` | Rename it: `{"name": "Home"}` |
| `GET /server/image` | Its picture |
| `PUT /server/image` | Set it: the raw bytes of a JPEG, PNG, GIF or WebP |
| `DELETE /server/image` | Remove it |

## Updates

| Request | What it does |
| --- | --- |
| `GET /server/update` | Installed and newest version |
| `POST /server/update` | Update server and core, and restart both. `409` if there is nothing newer |
| `POST /updates/check` | Look for new releases again; answers `204` at once |

For the rooms, see [Device updates](/api/rooms.md#device-updates).

## Settings

| Request | What it does |
| --- | --- |
| `GET /settings/playback` | The playback settings |
| `PATCH /settings/playback` | Change them |
| `GET /settings/logging` | The log level and the choices |
| `PUT /settings/logging` | Set it: `{"level": "debug"}`: `error`, `warn`, `info`, `debug` or `trace` |

| Playback setting | Meaning |
| --- | --- |
| `groupBooks` | Queue an audiobook as one item |
| `resumeBooks` | Continue audiobooks where the listener stopped |
| `findRadioLikes` | Look for songs liked on the radio at your providers |
| `sleepFadeSeconds` | How long the sleep timer fades out, 0 to 600 |

## Audio core

The core streams the audio. Usually it runs beside the server and needs no attention.

| Request | What it does |
| --- | --- |
| `GET /cores` | The cores found on the network and the one in use |
| `PUT /core/selection` | Use another: `{"coreId": "…"}`, or `null` for the configured one |
| `GET /core/audio` | Its audio settings |
| `PATCH /core/audio` | Change them. `live` in the answer lists those that count at once, `restartPending` those that wait for a restart |
| `PUT /core/resampler` | Choose one of the `resamplers`: `{"resampler": "…"}` |
| `POST /core/restart` | Restart the core. The music stops |

## Backup

| Request | What it does |
| --- | --- |
| `GET /backup/parts` | What a backup can hold |
| `GET /backup` | Download a ZIP with the parts named in `parts` |
| `POST /backup/inspect` | See what is in a ZIP, without changing anything |
| `POST /backup/import` | Restore from a ZIP |

```bash
curl -o galdrun-backup.zip \
  "http://galdrun:4725/api/v1/backup?parts=playlists,favorites,likes,stations,rooms"

curl -F file=@galdrun-backup.zip -F parts=playlists,favorites \
  http://galdrun:4725/api/v1/backup/import
```

Parts: `playlists`, `favorites`, `stations`, `likes`, `users`, `bookPositions`, `history`, `timedPlays`, `libraryFolders`, `playback`, `settings`, `ai`, `secrets`, `coreAudio`, `rooms`.

- An import **replaces** what the server has in those parts.
- `rooms` in the import is a JSON object from a room in the backup to the room that gets its settings: `{"old-kitchen": "kitchen"}`. Without it, rooms go to those with the same id.
- `restart` in the answer is `now` if the server restarts by itself, or `manual` if you have to do it.

!> `secrets` holds sign-ins and keys in plain form. Keep such a backup safe.
