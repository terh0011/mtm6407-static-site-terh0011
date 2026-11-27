---
layout: page
title: Projects
sidebar: false
---

<script setup>
const web = [
  {
    title: 'Force Battles',
    status: 'Active',
    tech: ['HTML', 'CSS', 'JavaScript', 'PeerJS', 'Roblox Studio', 'Luau'],
    summary: 'A 4v4 tactics game where Light Side and Dark Side squads fight on an 8×8 board using d6 dice pools. Over 60 characters, online play by room code, and a Roblox remake in progress.',
    link: '/projects/force-battles'
  },
  {
    title: 'Star Wars Miniatures Online',
    status: 'In development',
    tech: ['HTML', 'CSS', 'JavaScript', 'PeerJS'],
    summary: 'A browser version of the WotC Star Wars Miniatures game: browse the official cards, build a squad to a points limit, and play a friend in an online skirmish.',
    link: '/projects/miniatures-online'
  },
  {
    title: 'Squad RPG',
    status: 'On and off',
    tech: ['HTML', 'CSS', 'JavaScript'],
    summary: 'A small role-playing game where you build a squad of characters that each fill a role: Tank, Damage or Support. It’s where I first learned to organize game logic in JavaScript.'
  }
]

const mods = [
  {
    title: 'KOTOR II Miniatures Mod',
    status: 'Design phase',
    tech: ['KOTOR II', 'TSLRCM', 'Game data editing'],
    summary: 'Build a 100-point squad based on the Rebel Storm miniatures cards and watch AI squads fight it out on the Dantooine plains.',
    link: '/projects/mod-experiments'
  },
  {
    title: 'Jedi Academy × Archipelago',
    status: 'Research',
    tech: ['Jedi Academy', 'Archipelago', 'RandomJK'],
    summary: 'Getting Jedi Academy working with the Archipelago multiworld randomizer, building on the existing RandomJK project.',
    link: '/projects/mod-experiments'
  },
  {
    title: 'MovieDuels Roguelike',
    status: 'Concept',
    tech: ['Jedi Academy', 'MovieDuels', 'Web app'],
    summary: 'A web squad builder with faction packs and a ladder of enemy teams, where each fight launches an AI-vs-AI battle in MovieDuels.',
    link: '/projects/mod-experiments'
  }
]
</script>

<div class="page-wrap">

# Projects

<p class="lead">Everything I’ve built or am building, from finished browser games to mod ideas still on paper. Each card shows where the project stands and what it’s made with.</p>

<StatBlock :stats="[
  { value: '6', label: 'Projects' },
  { value: '68', label: 'Force Battles characters' },
  { value: '2', label: 'Online multiplayer games' },
  { value: '3', label: 'Classic games modded' }
]" />

## Web games

<ProjectGrid :projects="web" />

## Mods and experiments

<ProjectGrid :projects="mods" />

## How I pick what to build

I keep a running list of “what if” ideas and pick the one I can get playable fastest. A rough playable version teaches me more than a perfect plan, so I aim to have something clickable within the first session and then improve it based on what my friends say after playing it.

</div>
