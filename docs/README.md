# Galdrun documentation

Galdrun is a synchronized multiroom audio system. A **server** knows your music and runs the queues, a **core** streams them in sync, and a **client** in every room plays them.

## Installation

[Installation](/installation.md) shows how to set up the whole system: the server, a client in each room and the mobile app.

[Device settings](/device-settings.md) explains the settings page of the clients: network, sound output, remote login (SSH) and the settings of the DAC.

## Coming from Raumfeld?

[From Raumfeld to Galdrun](/migration/raumfeld.md) shows step by step how to move your music, playlists and devices.

## API

Everything the web interface and the mobile app do goes through one HTTP API, and you can use it too: for home automation, a wall tablet, a script or your own app.

- [Getting started](/api/): address, token, conventions and a first request
- [Zones and playback](/api/zones.md): play, pause, queue, volume, sleep timer, timed plays
- [Rooms and devices](/api/rooms.md): room settings, equalizer, grouping devices, UPnP speakers
- [Live events](/api/events.md): follow every change without polling

## Downloads

Server images, clients and the mobile app are on the [homepage](../ ':ignore').
