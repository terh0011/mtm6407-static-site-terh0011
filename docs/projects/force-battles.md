---
title: Force Battles
description: A 4v4 Light Side vs Dark Side tactics game built for the browser and remade in Roblox.
---

# Force Battles

**Force Battles** is a turn-based tactics game for two players. One player leads the Light Side and the other the Dark Side. Each picks four characters from their side’s roster and the squads fight on an 8×8 grid until one side has no one left standing.

<StatBlock :stats="[
  { value: '8×8', label: 'Battle grid' },
  { value: '4v4', label: 'Squad size' },
  { value: '34', label: 'Characters per side' },
  { value: 'd6', label: 'Dice pools' }
]" />

## How a match plays

1. **Pick your squad.** Rooms randomly assign each player a side. You choose four characters from that side’s roster, then hit Ready.
2. **Deploy.** Characters are placed at random in the two rows nearest each player.
3. **Take turns.** On your turn you select one character, move it up to four squares (diagonals count), then take one action: a basic attack or one of its abilities.
4. **Win.** Defeat all four enemy characters.

A character that starts next to an enemy can’t move away, so positioning matters a lot. Getting your heavy hitter locked down by a tough enemy can lose you the game.

## Combat with dice pools

Every character has three stats: **Health**, **Attack** and **Defense**. Attack and Defense are pools of six-sided dice. When one character attacks another, the attacker rolls their Attack dice, the defender rolls their Defense dice, and the difference goes through as damage.

| Attacker rolls | Defender rolls | Damage |
| --- | --- | --- |
| 3d6 → 12 | 2d6 → 7 | 5 |
| 2d6 → 6 | 2d6 → 10 | 0 |
| 4d6 → 15 | 3d6 → 15 | 0 |

I chose real dice over flat numbers because they make every attack a little tense. A weak character can still land a lucky hit, and a strong one can whiff.

## Abilities and keywords

Each character has at most two abilities, which are either passives or actions. Some characters also get an **Epic Action** they can use once per game. To keep the game readable I limited status effects to two keywords:

- **Stun.** The target loses its next turn.
- **Taunt.** Enemies have to aim their attacks at the Taunting character until the start of its next turn.

Ability buttons use icons instead of text: a +1d6 icon for attack boosts, a shield icon for defense, and so on. Hovering over a button shows the full description.

## Online play without a game server

I wanted friends to be able to play each other without me paying for a server. The web version uses **PeerJS**, which connects two browsers directly over WebRTC:

- One player creates a room and shares the room code.
- Both browsers run the same game using a shared random seed, so they only need to send each other inputs (“move here”, “use this ability”) rather than the whole game state.
- If a connection drops, the player can reconnect and pick up where they left off, or forfeit.

Saved Squads live in the browser’s local storage, so a favourite team is always one or two clicks away.

## Balancing a 68-character roster

The roster grew in waves: classic trilogy, prequels, the Old Republic, Inquisitors, the Clone Wars, and the Legends-era One Sith. With every wave a few characters turned out far stronger than the rest. I ran simulated matches for every character, wrote up a list of nerfs and buffs, applied it, and tested again. Two rounds got the roster to a place I’m happy with.

## The Roblox remake

The browser game works, but I wanted 3D characters and real battlefields around the board. So I’m rebuilding it in **Roblox Studio**, syncing code from VS Code with Rojo. Characters keep a Roblox avatar look, and their lightsaber stances depend on their weapon: single blade, saberstaff or dual sabers. Each match runs on its own private server, and there are battlegrounds such as a forest, a desert, a building interior and a starship interior.

::: info What’s next
A single-player campaign with story maps, built on its own server so it doesn’t slow down public PvP lobbies.
:::

## What I learned

- **Deterministic simulation** (same seed, same inputs, same result) is a cheap and reliable way to build multiplayer.
- **Splitting the code into files** (`characters.js`, `game.js`, `net.js`, `ux.js`) made it much easier to add features without breaking old ones.
- **Writing the rules down** in a handoff document forced me to settle rules I had only been holding in my head.
