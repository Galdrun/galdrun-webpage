# Music and library

## Search

| Request | What it does |
| --- | --- |
| `GET /search` | Search all providers at once |
| `GET /providers/{id}/search` | Search one provider |

| Parameter | Meaning |
| --- | --- |
| `q` | What to look for (required) |
| `types` | Comma-separated: `tracks`, `albums`, `artists`, `playlists`, `stations`, `books`; `all` by default |
| `offset`, `limit` | The page |
| `providers` | Only `/search`: comma-separated provider ids |
| `mediaType` | Only `/search`: `music`, `audiobook` or `radio` |

`/search` answers `items` with a list for each type, and `sources` with the hits per provider. A provider that is slow or fails is named in `failures`; the others are answered all the same.

## Providers and browsing

| Request | What it does |
| --- | --- |
| `GET /providers` | All providers with their `state` and their start pages in `root` |
| `GET /providers/{id}/browse` | A page of a provider |

`state` is `ready`, `unavailable`, `authRequired` or `disabled`.

Start without `node` or with a node from `root`. Every entry in `nodes` leads further: pass its `nodeId` as `node`.

| Parameter | Meaning |
| --- | --- |
| `node` | The place to open; percent-encode it |
| `sort` | One of the page's `sorts` |
| `filter` | Only entries with this text, if the page is `filterable` |
| `letter` | Start at one of the page's `letters` |
| `offset`, `limit` | The page |

A node with `"playable": true` can be [queued as a whole](/api/zones.md#add-music): `{"node": {"provider": "<providerId>", "id": "<nodeId>"}}`.

### Activating Tidal and Qobuz

Both are off until they have their application IDs and are activated. By hand that is done on the page
`/activation.html` of the web interface (`http://<server>:4723/activation.html`).

| Request | What it does |
| --- | --- |
| `GET /providers/setup` | Each service's ID fields and whether each is set, never the values; `origin` tells which are in use: `api` (saved here), `config` (the config file) or `none`; `inConfig` whether the config file has some |
| `PUT /providers/{id}/setup` | Save IDs: `{"values": {"clientId": "…"}}`. A field left out stays, an empty one is removed. Saved IDs win over all of that service's IDs in the config file, which are used again once the saved ones are removed |
| `GET /providers/activation` | Which services can be activated and which are active |
| `PUT /providers/{id}/activation` | Switch one: `{"active": true}` |

### Signing in to Tidal and Qobuz

The service must be active.


| Request | What it does |
| --- | --- |
| `POST /providers/tidal/login` | Start; answers `authorizeUrl` and `userCode` to show |
| `GET /providers/tidal/login` | The running login and the provider's status |
| `POST /providers/qobuz/login` | Start; answers the `authorizeUrl` to open. Optional `redirectUri` |
| `POST /providers/qobuz/login/complete` | Finish by hand: `{"code": "…"}` with the code or the whole address Qobuz returned to |
| `GET /providers/qobuz/login` | The status |
| `GET /providers/qobuz/login/callback` | Where Qobuz sends the browser; not for your program |

## Artwork

| Request | What it does |
| --- | --- |
| `GET /artwork/{id}` | The picture of an item, by its `artworkId` |
| `GET /providers/{id}/artwork` | A provider's own picture, by `reference` |
| `GET /artwork` | Where missing pictures are looked for, and the progress |
| `PATCH /artwork` | Switch the sources: `musicBrainz`, `fanartTv` |
| `PUT /artwork/fanarttv/key` | Set the fanart.tv key: `{"key": "…"}` |
| `DELETE /artwork/fanarttv/key` | Remove it |

Add `?size=tiny`, `small`, `medium` or `large` (96, 192, 384 or 768 pixels) for a smaller picture. `404` means there is none yet; an `artwork.changed` [event](/api/events.md) tells you when one is found.

## Recommendations

`POST /recommendations` answers tracks similar to one `track` or to a saved `playlist` (its id), at most `limit` (1 to 100, default 20).

## Library folders

| Request | What it does |
| --- | --- |
| `GET /library/folders` | All folders with their state and progress |
| `POST /library/folders` | Add one |
| `PATCH /library/folders/{id}` | Change `enabled`, `mediaType` or the login |
| `DELETE /library/folders/{id}` | Remove it from the library; the files stay |
| `POST /library/folders/{id}/scan` | Scan it now |
| `POST /library/smb/shares` | List the shares of a NAS: `host`, optional login |
| `POST /library/smb/directories` | List the folders in a share: `host`, `share`, optional `path` and login |

`type` is `local` (a disk of the server), `network` (a share the operating system has mounted) or `smb` (a NAS the server opens itself):

```json
{ "type": "smb", "host": "nas", "share": "music", "path": "albums", "user": "galdrun", "password": "…" }
```

A local or network folder needs only `type` and its full `path`. Set `mediaType` to `music` or `audiobook` if the folder holds only that. Passwords are never answered.
