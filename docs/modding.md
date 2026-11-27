---
title: Getting Into Modding
description: A beginner's guide to modding Jedi Academy and KOTOR, and to building small fan games.
---

# Getting Into Modding

This is what I wish someone had told me when I started. It’s aimed at people who love these games and want to change something about them, but don’t know where to begin.

## Rule zero: back up first

Before you install or make any mod, copy your game folder somewhere safe. Mods overwrite files, and the fastest fix for a broken install is restoring a clean copy.

## How Jedi Academy mods work

Jedi Academy loads its content from **`.pk3` files** in the `GameData/base` folder. A `.pk3` is just a renamed `.zip` archive, so you can open one with any archive tool to look at the models, textures, sounds and scripts inside.

- **Installing a mod** usually means dropping its `.pk3` into `GameData/base`.
- **Load order matters.** When two `.pk3` files contain the same file, the game uses the one that sorts last alphabetically. That’s why many mods put `z` or `zz` at the start of their file names.
- **OpenJK** is the community-maintained version of the engine. It runs better on modern PCs, and many newer mods expect it.

### A first project: retexture a lightsaber hilt

1. Open the game’s base assets with an archive tool and find a saber texture.
2. Copy it out, edit it in an image editor, and keep the same file name and folder path.
3. Zip your edited file, keeping the folder structure, and rename the `.zip` to `zz_myfirstmod.pk3`.
4. Drop it into `GameData/base` and launch the game.

Seeing your own texture in the game for the first time is what gets most people hooked.

## How KOTOR and KOTOR II mods work

The KOTOR games read loose files from an **`Override`** folder before reading their packed archives. Any file you put there replaces the original.

- Use **TSLPatcher**-based installers when a mod offers one. Instead of overwriting shared files, they merge changes into them, which keeps mods compatible with each other.
- For KOTOR II, install **TSLRCM** first, since many other mods are built on top of it.
- Read every mod’s instructions about load order, especially for big overhauls.

## Building a fan game instead

Sometimes a mod isn’t the right tool. If the idea is more “a new game in a world I love” than “change this game”, building from scratch can actually be easier:

| You want… | Try |
| --- | --- |
| A board or card game that runs in the browser | HTML, CSS and JavaScript, no engine needed |
| Online play with friends, no server bill | PeerJS (WebRTC) and a shared random seed |
| 3D characters and easy multiplayer | Roblox Studio, with Rojo if you prefer VS Code |

## Fan project etiquette

- **Don’t sell it.** Fan projects built on someone else’s characters should stay free and non-commercial.
- **Credit people.** If you use community assets, card data or code, name the people who made them.
- **Say it isn’t official.** A one-line note that you aren’t affiliated with the rights holder goes a long way.
- **Ship small.** A tiny finished mod beats a huge unfinished one, and you learn from every release.
