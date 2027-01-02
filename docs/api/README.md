# API: getting started

The Galdrun server has a REST API with JSON bodies, a live [event stream](/api/events.md) and an [MCP server](/api/ai.md#mcp-server) for AI assistants.

> These pages describe the current development version. An older release may not have every route yet.

## Address

```
http://<server>:4725/api/v1
```

All paths in this documentation are relative to that address, so `GET /zones` means `GET http://<server>:4725/api/v1/zones`.

- **Raspberry Pi server image:** the API is reachable from your network.
- **Server bundle on a PC or your own Linux:** reachable from your network if it was first installed with v0.2.4 or later. Older installations, and a server with a configuration of your own, listen on `127.0.0.1` only. To open them to your network, or to set a token, edit `server.json` and restart the server:

```json
"api": { "bind": "0.0.0.0", "port": 4725, "token": "choose-a-long-secret" }
```

!> Only open the API on a trusted home network, never to the Internet. Without a token, anyone who reaches it can control the house. The API is plain HTTP.

The server announces itself on the network by mDNS as `_galdrun._tcp`, so an app can find it without asking for an address.

## Token

If `api.token` is set, send it with every request:

```
Authorization: Bearer choose-a-long-secret
```

A missing or wrong token is answered with `401`. Without `api.token`, no header is needed.

## First requests

List the zones:

```bash
curl http://galdrun:4725/api/v1/zones
```

Use the `zone` value of one of them to control it:

```bash
# Start or resume, then pause
curl -X POST http://galdrun:4725/api/v1/zones/living/play
curl -X POST http://galdrun:4725/api/v1/zones/living/pause

# Volume to 30 %
curl -X PATCH http://galdrun:4725/api/v1/zones/living \
  -H "Content-Type: application/json" -d '{"volume": 0.3}'
```

Search for something and play it: take a track from the answer's `items.tracks` and send it back as it is.

```bash
curl "http://galdrun:4725/api/v1/search?q=miles+davis&types=tracks&limit=5"

curl -X POST http://galdrun:4725/api/v1/zones/living/queue/items \
  -H "Content-Type: application/json" \
  -d '{"replace": true, "tracks": [{"providerId": "local", "providerItemId": "track:42", "title": "So What"}]}'

curl -X POST http://galdrun:4725/api/v1/zones/living/play
```

## Terms

| Term | Meaning |
| --- | --- |
| **Room** | One playing device (a client). Its id is called `client`. |
| **Zone** | One or more rooms playing the same thing in sync. Each zone has one queue. A room on its own has a zone of its own. |
| **Provider** | A music source, such as `local`, `tidal`, `qobuz` or `webradio`. |
| **Node** | A place to browse to in a provider: an album, a folder, a playlist. |
| **Listener** | A person of the household. A name only, without login. |

Ids never change when something is renamed. Always use `zone` and `client` in requests and show `name` to people.

## Conventions

- **Fields** are camelCase, and so are fixed values (`"bitPerfect"`). A field that has no value is left out of the answer.
- **Unknown fields and query parameters are refused** with `400`, naming the field. A typo never goes unnoticed.
- **`PATCH`** changes only what you send and needs at least one field.
- **Volume** is `0.0` to `1.0`.
- **Lengths** of tracks are `"hh:mm:ss"`. Positions are in milliseconds (`positionMs`). Points in time are ISO 8601.
- **Pages** take `offset` (default 0) and `limit` (1 to 100, default 20).
- **Request bodies** may be up to 4 MB. Images have their own limit.
- **Codes:** `200` with the new state, `201` created, `202` started in the background, `204` done without a body.
- **Browsers:** the API sends no CORS headers, so a web page from another address cannot call it directly. Put your page behind the same address with a reverse proxy.

### Desired and actual

Zones and rooms answer two halves. `desired` is what was asked for, `actual` is what the audio core reports right now. A room that is switched off keeps its `desired` settings and gets them when it is back.

### Music items

Tracks, albums, artists and stations look the same everywhere. `kind` says what it is:

```json
{
  "kind": "track",
  "providerId": "local",
  "providerItemId": "track:42",
  "title": "So What",
  "artist": "Miles Davis",
  "album": "Kind of Blue",
  "duration": "00:09:22",
  "artworkId": "album:5f2c…"
}
```

- To play, like or save an item, send it back exactly as you received it.
- Entries of a queue, playlist, favourites or likes hold their item in `item`, beside an `id` of their own.
- Get the picture with [`GET /artwork/{artworkId}`](/api/music.md#artwork).

## Errors

Every error has the same form. `error` is a fixed code for your program, `message` explains it to a person:

```json
{ "error": "notFound", "message": "no zone livng" }
```

| Status | `error` | Meaning |
| --- | --- | --- |
| 400 | `invalidRequest`, `invalidArgument`, `invalidJson` | The request is wrong; `message` names the field |
| 401 | `unauthorized` | Token missing or wrong |
| 403 | `authFailed` | A music or AI service refused its login |
| 404 | `notFound` | No such zone, room, item or route |
| 405 | `methodNotAllowed` | The path exists, but not with this method |
| 409 | `conflict`, `alreadyExists`, `notConfigured` | Not possible in the current state |
| 410 | `gone` | The item no longer exists at its provider |
| 429 | `rateLimited`, `busy` | Too much at once; try again later |
| 500 | others | Something failed in the server |
| 502 | `invalidAnswer` | A service answered nonsense |
| 503 | `unavailable`, `notConnected`, `connectionLost`, `timeout`, `unreachable` | The core, a device or a service cannot be reached now |
