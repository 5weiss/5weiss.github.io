---
title: "Proxhy: Hypixel Proxy"
glance:
  role: "Co-creator, worked with a small team of friends"
  technologies: "Python (asyncio), Rust"
  result: "Open-source desktop app that shows live player stats inside Minecraft"
  timeline: "Aug 2023 – present"
---

<figure class="photo">
<iframe src="https://www.youtube-nocookie.com/embed/U4nGkiYlFlE" title="Proxhy trailer: We spent 3 years building this for Hypixel" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<figcaption>The Proxhy trailer, made by Dukky, another contributor</figcaption>
</figure>

Proxhy is an open-source proxy for Hypixel, a Minecraft server. It sits between your game and the server and adds things like player stats, QOL features and live game broadcasting.

During the summer of 2023, me and a friend saw a proxy for one of our favorite Minecraft servers. We realized that a simplistic version wouldn't be so hard to implement, and so we started creating one. The project has evolved a ton over the years, from just a simple proxy displaying some additional data to a full-fledged application with live game broadcasting, integration with several APIs (for stat checking, cheater detection, and data logging), and hundreds of additional QOL commands.

## How it works

{% photo "proxhy/diagram", "Diagram: the Minecraft client sends packets to Proxhy on the same computer, where petty decodes them and plugins can change them, and Proxhy exchanges packets with the Hypixel server. Player stats come from the Hypixel and Urchin APIs." %}

- Python (asyncio) runs the proxy and its features, and Rust handles the packets.
- Your Minecraft 1.8.9 client connects to Proxhy on your own computer instead of to Hypixel. Proxhy signs in with your Microsoft account and opens its own connection to the server, allowing it to pass and modify packets in both directions.
- Packet parsing, encryption and compression are handled by petty, a networking library the team wrote in Rust with Python bindings.
- Each feature is a plugin that subscribes to events, like a regular expression matched against incoming chat lines. A plugin could change, drop or inject packets, or fetch additional data from other sources.
- Player stats come from the Hypixel API and the Urchin (Coral) API, and are cached between lookups.

## Features

{% photo "proxhy/stat-check", "Minecraft chat showing one player's Bed Wars stats, then their SkyWars stats, with colored levels and numbers", "Stat checks in chat: Bed Wars, then SkyWars" %}

{% photo "proxhy/tab-list", "The Bed Wars player list with each player's level and final kill/death ratio beside their name", "The player list mid-game, with everyone's level and final kill/death ratio added (other players' names blurred)" %}

- `/sc` (stat check) shows any player's Bed Wars or SkyWars stats in chat, color-coded by how good they are.
- With live broadcasting, your friends can watch your game as you play. It connects peer-to-peer, but nobody's IP address gets shared.
- There are some quality-of-life features for Bed Wars, like height-limit warnings and `/rq` to requeue your last game.
- It checks community databases for known cheaters and tells you if one is in your game.

## My part

- Wrote the first version of `/sc`: Bed Wars and SkyWars stats with prestige stars colored by level, each player's chosen SkyWars prestige icon (40+ of them), and rank tags, including special ranks like YouTube and Game Master.
- Added some of the first QOL features: a toggle to hide lobby join messages and automatic messaging, in the project's first week.
- Co-authored features like async functioning, additional API calls, and visual cues.
- A lot of my code isn't under my name on GitHub. I didn't have a laptop then, so I went over to my friend's house to work on it with him.
- Most testing was through playing the game; we tried out features in real time and in real games. However, testing broadcasting was much harder since it's very easy to get packet drift; testing for that took weeks.

## What I learned

- This was my first time making a complete application, and so it was a big learning experience to focus on clean, complete code, and creating features beyond what was just needed in the moment.
- One huge issue we saw in the beginning was stalling while waiting for API results to come back; in order to fix that, we rewrote the whole codebase in asyncio. This would have been good to have thought of beforehand, so that we didn't have to make such a major rewrite.
