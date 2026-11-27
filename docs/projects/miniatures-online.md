---
title: Star Wars Miniatures Online
description: A browser version of the Wizards of the Coast Star Wars Miniatures skirmish game.
---

# Star Wars Miniatures Online

From 2004 until about 2010, Wizards of the Coast made **Star Wars Miniatures**, a collectible game of pre-painted plastic figures. Each figure came with a stat card, and players built squads to a points total and fought skirmishes on printed maps. The physical line has ended, but the game still has a dedicated community. This project is my attempt to make it easy to play in a browser.

## Goals

- A **card library** of every official WotC figure that you can search and filter.
- A **squad builder** that keeps track of points against a limit the host chooses.
- **Two-player online skirmishes** you can start by sharing a room code.

## Scope decisions

A game with this many sets needs firm limits, or it never ships. These are the calls I made:

| Decision | Choice | Why |
| --- | --- | --- |
| Which cards | Official WotC cards only | The community-made “V-sets” are great, but they can come later |
| Excluded units | Ultimate Missions figures | They’re built for scenarios, not regular skirmishes |
| Lobbies | PeerJS room codes | Same no-server approach that worked for Force Battles |
| Rules enforcement | “Assisted tabletop” | The site handles dice, damage and points; players judge walls and line of sight together, like at a real table |
| Maps | Taken from the community VASSAL module | Players already know these maps |

## Why “assisted tabletop”?

Automating every rule in Star Wars Miniatures, such as line of sight around corners, cover and every special ability, would take years. Automating the boring parts (rolling, tracking damage, checking points) and leaving tricky calls to the players gets a playable game out the door, and it still feels like playing across a table from a friend.

## How a skirmish works

1. The host creates a lobby and sets the points limit.
2. Each player builds a squad from the card library within that limit.
3. Players take turns activating figures. The site rolls attacks against Defense and applies damage.
4. When there’s a question about walls or line of sight, both players look at the map and agree on the answer.

## Credits

Card data comes from the community’s published card references, and maps and art come from the long-running SWMinis VASSAL module. This is a non-commercial fan project and wouldn’t be possible without the people who have kept this game documented for over a decade.
