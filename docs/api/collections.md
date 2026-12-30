# Collections and listeners

## Listeners

A listener is a name without a login. Likes, favourites, history and book positions can belong to one, or to the shared household.

| Request | What it does |
| --- | --- |
| `GET /users` | All listeners |
| `POST /users` | Add one: `{"name": "Anna"}`, 1 to 40 characters |
| `DELETE /users/{name}` | Remove one. Their data goes to the household; `?data=delete` deletes it |

When you **write**, `user` says whose it is; without it, it is the household's. When you **read**:

| Query | Answers |
| --- | --- |
| *(nothing)* | The household's |
| `?user=Anna` | Anna's and the household's |
| `?user=Anna&only=true` | Only Anna's |
| `?user=*` | Everyone's |

## Playlists

| Request | What it does |
| --- | --- |
| `GET /playlists` | All playlists |
| `POST /playlists` | Create one: `name`, optional `folder` |
| `PATCH /playlists/{playlist}` | Change `name`, `position` or `folder` |
| `DELETE /playlists/{playlist}` | Delete it |
| `GET /playlists/{playlist}/entries` | Its entries |
| `POST /playlists/{playlist}/entries` | Add one of `tracks`, `node` or `station`, optional `index` |
| `PATCH /playlists/{playlist}/entries/{entry}` | Move an entry: `{"index": 0}` |
| `DELETE /playlists/{playlist}/entries/{entry}` | Remove an entry |
| `POST /playlists/{playlist}/entries/remove` | Remove several: `{"entries": [5, 6]}` |
| `GET /playlist-folders` | All folders |
| `POST /playlist-folders` | Create one: `name`, optional `parent` |
| `PATCH /playlist-folders/{folder}` | Change `name` or `parent` |
| `DELETE /playlist-folders/{folder}` | Delete it |

!> `entries/remove` with an empty object `{}` removes **every** entry.

Folder `0` is the top level. To play a playlist, [add it to a queue](/api/zones.md#add-music).

## Favourites

| Request | What it does |
| --- | --- |
| `GET /favorites` | All favourites; takes `user` and `only` |
| `POST /favorites` | Add one of `track`, `album`, `station` or `node` (an audiobook), optional `user` |
| `DELETE /favorites/{favorite}` | Remove one |

## Likes

Likes tell Galdrun your taste. AutoFill and the AI use them.

| Request | What it does |
| --- | --- |
| `GET /likes` | All likes; takes `kind`, `user` and `only` |
| `POST /likes` | Like one of `track`, `album`, `artist`, `station` or `node` (an audiobook), optional `user` |
| `DELETE /likes/{like}` | Take a like back |
| `POST /items/status` | Which of up to 100 items are liked or favourites |

`kind` is `track`, `album`, `artist`, `station` or `audiobook`. To like a song on the radio, send what the station says: `{"metadata": {"title": "So What", "artist": "Miles Davis"}}`.

`/items/status` takes `{"items": [{"kind": "track", "providerId": "local", "providerItemId": "track:42"}]}`. Its answer has `likeId` and `favoriteId` for removing them.

## Radio stations

Your own stations, by stream address.

| Request | What it does |
| --- | --- |
| `GET /stations` | All own stations |
| `POST /stations` | Add one: `name`, `streamUrl`, optional `homepage`, `genre`, `logo`, `folder` |
| `POST /stations/import` | Add those of an M3U or PLS file: its text in `playlist`, optional `folder` |
| `PATCH /stations/{station}` | Change any of these fields |
| `DELETE /stations/{station}` | Delete it |
| `GET /station-folders` | All folders |
| `POST /station-folders` | Create one: `name`, optional `parent` |
| `PATCH /station-folders/{folder}` | Change `name` or `parent` |
| `DELETE /station-folders/{folder}` | Delete it |

`{station}` is the station's `providerItemId`.

## History

| Request | What it does |
| --- | --- |
| `GET /history` | What was played, newest first; takes `zone`, `user`, `only`, `offset`, `limit` |
| `POST /history` | Add another system's last played `items`, newest first, below the oldest play here; those already in the history are skipped. Each is exactly one of `track`, `album`, `station`, `playlist` (its id) or `node`. Answers how many were `added` |
| `DELETE /history/{play}` | Remove one play |
| `DELETE /history` | Remove the plays selected by `zone` and `user`; `?user=*` for everyone's |

Each play has its `item`, whose `kind` is `track` or `station`; an imported one may also be an `album`, a `playlist` or a `node` (a folder). An imported play has no zone, and the time `1970-01-01T00:00:00+00:00`, as it is not known.

## Audiobook positions

| Request | What it does |
| --- | --- |
| `GET /books/positions` | Where each book was stopped, newest first; takes `user`, `offset`, `limit` |
| `DELETE /books/positions/{reference}` | Forget one, by its `reference` (percent-encoded); takes `user` |
