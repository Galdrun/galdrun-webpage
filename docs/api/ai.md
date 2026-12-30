# AI and MCP

Everything here is optional. Galdrun works fully without an AI.

## MCP server

AI assistants that speak the [Model Context Protocol](https://modelcontextprotocol.io) can search music and control the house:

```
http://<server>:4725/api/v1/mcp
```

The transport is Streamable HTTP. Give each assistant a token of its own, which opens only the MCP server:

```bash
curl -X POST http://galdrun:4725/api/v1/ai/mcp/clients \
  -H "Content-Type: application/json" \
  -d '{"name": "My assistant", "tiers": ["read", "control"]}'
```

!> The answer shows the `token` only this once.

| Tier | Allows |
| --- | --- |
| `read` | Search, browse, and see zones, rooms and collections |
| `control` | Play, queue, set volume, group rooms |
| `modify` | Add playlists, favourites and likes |
| `destructive` | Remove queue items, playlists, favourites and zones |

| Request | What it does |
| --- | --- |
| `GET /ai/mcp` | The tiers of callers without an own token, and of Galdrun's own assistant |
| `PATCH /ai/mcp` | Set them: `externalTiers`, `agentTiers` |
| `GET /ai/mcp/clients` | All clients with a token |
| `POST /ai/mcp/clients` | Create one |
| `DELETE /ai/mcp/clients/{name}` | Delete one; its token stops working |

## Assistant

| Request | What it does |
| --- | --- |
| `POST /ai/commands` | Do what `text` says |
| `POST /ai/commands/{commandId}/cancel` | Stop a running command |
| `GET /ai/chats` | Kept conversations |
| `GET /ai/chats/{id}` | One with all its turns |
| `PATCH /ai/chats/{id}` | Rename it: `{"title": "…"}` |
| `DELETE /ai/chats/{id}` | Delete it |
| `POST /ai/transcriptions` | Turn speech into text: a WAV file as the body, `Content-Type: audio/wav` |

```json
{ "text": "Play something calm in the kitchen", "zone": "kitchen", "commandId": "abc123" }
```

- Simple commands such as "pause" or "louder" run at once without an AI, if you send a `zone` and no `conversationId`.
- With a `conversationId` of your choice, the assistant remembers what was said.
- With a `commandId` of your choice, you can follow the steps as [`ai.command…` events](/api/events.md) and cancel it.
- Closing the connection does not stop the command.
- Optional: `user`, `provider`, `model`, `reasoning`.

The answer has the `reply` and the `actions` taken.

## Song suggestions

| Request | What it does |
| --- | --- |
| `POST /ai/suggestions` | Songs for a wish, found at your providers |
| `GET /ai/proposals` | The stored proposals; takes `user` |
| `POST /ai/proposals/refresh` | Make new ones in the background. Optional `{"user": "Anna"}` |
| `DELETE /ai/proposals/{proposal}` | Dismiss one |

```json
{
  "request": "songs for a rainy evening",
  "count": 10,
  "queue": { "zone": "living", "placement": "end", "play": true }
}
```

- `seed` names what the songs should go with: one of `zone` (what is playing), `queue` (a zone's queue), `playlist` or `tracks`.
- Without `queue`, the songs are only answered. `placement` is `end`, `next` or `replace`.

## AI providers and settings

| Request | What it does |
| --- | --- |
| `GET /ai/providers` | All AI providers and whether they are ready |
| `GET /ai/providers/{id}/models` | Its models; `?refresh=true` asks again |
| `PUT /ai/providers/{id}/key` | Set its key: `{"key": "…"}`. Keys are never answered |
| `DELETE /ai/providers/{id}/key` | Remove it |
| `POST /ai/providers/{id}/login` | Start a sign-in by browser; answers the `authorizeUrl` |
| `POST /ai/login/complete` | Finish it: `state` and `code` |
| `GET /ai/login/callback` | Where the provider sends the browser; not for your program |
| `PUT /ai/providers/{id}/client` | Use your own OAuth client: `clientId`, `clientSecret` |
| `DELETE /ai/providers/{id}/client` | Remove it |
| `GET /ai/settings` | Default model, limits, speech and more |
| `PATCH /ai/settings` | Change them |
| `GET /ai/usage` | Tokens used per day; takes `from` and `to` as `yyyy-MM-dd` |
