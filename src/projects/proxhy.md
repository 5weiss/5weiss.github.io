---
title: "Proxhy: Hypixel Proxy"
---

<figure class="photo">
<iframe src="https://www.youtube-nocookie.com/embed/U4nGkiYlFlE" title="Proxhy trailer: We spent 3 years building this for Hypixel" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<figcaption>The Proxhy trailer, made by Dukky, another contributor</figcaption>
</figure>

{% todo "Overview: what Proxhy is, who it's for, and what it adds to the game (2–3 sentences)" %}

## At a glance

- Small team of friends; I've worked on it since its first week, in August 2023 {% todo "Your role in a few words" %}
- Python (asyncio) for the proxy and its features, Rust for the packet-handling library, MIT licensed
- About 25,000 lines of Python and 3,000 of Rust, shipped as a desktop app with its own launcher
- {% todo "Users / downloads, if you know them" %}

## How it works

{% photo "proxhy/diagram", "Diagram: the Minecraft client sends packets to Proxhy on the same computer, where petty decodes them and plugins can change them, and Proxhy exchanges packets with the Hypixel server. Player stats come from the Hypixel and Urchin APIs." %}

- Your Minecraft 1.8.9 client connects to Proxhy on your own computer instead of to Hypixel. Proxhy signs in with your Microsoft account and opens its own connection to the server, passing packets in both directions.
- Packet parsing, encryption and compression are handled by petty, a networking library the team wrote in Rust with Python bindings.
- Each feature is a plugin that subscribes to events, like a regular expression matched against incoming chat lines. A plugin can change, drop or inject packets.
- Player stats come from the Hypixel API and the Urchin (Coral) API, and are cached between lookups.

## Features

{% photo "proxhy/stat-check", "Minecraft chat showing one player's Bed Wars stats, then their SkyWars stats, with colored levels and numbers", "Stat checks in chat: Bed Wars, then SkyWars" %}

{% photo "proxhy/tab-list", "The Bed Wars player list with each player's level and final kill/death ratio beside their name", "The player list mid-game, with everyone's level and final kill/death ratio added (other players' names blurred)" %}

- `/sc` (stat check): any player's Bed Wars or SkyWars stats in chat, color-coded by how good they are
- Auto-boop: automatically boops friends and guild members on your list when they come online
- Live broadcasting: friends can watch your game live, connected peer-to-peer without sharing IP addresses
- Bed Wars quality-of-life features, like height-limit warnings and `/rq` to requeue your last game

## My part

- Wrote the first version of `/sc`: Bed Wars and SkyWars stats with prestige stars colored by level, each player's chosen SkyWars prestige icon (40+ of them), and rank tags, including special ranks like YouTube and Game Master
- Added auto-boop and a toggle to hide lobby join messages, in the project's first week
- {% todo "Features you wrote together with your friend (committed from his computer)" %}
- {% todo "Testing: what you tested, how you found and reported bugs, before releases?" %}
- {% todo "Any other non-code work: design, docs, helping users, ..." %}

## What I learned

- {% todo "Something you learned" %}
- {% todo "Something you'd do differently" %}
