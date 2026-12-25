---
title: Homelab
glance:
  role: "Individual personal project"
  technologies: "Linux, Tailscale, systemd, Python, JavaScript"
  result: "10 connected devices with a shared drive, a public Minecraft server, nightly backups and a live dashboard"
  timeline: "Dec 2026"
---

{% photo "homelab/overview", "Diagram: friends reach the Minecraft server on hp through relay, a cloud server that can only use the game port. My phone and laptops share files with the drive on thinkpad1. The Minecraft world is backed up to thinkpad1 and the drive to thinkpad2 every night. The dashboard runs on aura." %}

My homelab is a set of old laptops, a Raspberry Pi and a small cloud server, joined into one private network with Tailscale. It runs a shared drive I can reach from any of my devices, a Minecraft server for my friends, nightly backups of both, and a dashboard that shows whether everything is up.

## The machines

{% photo "homelab/machines", "Several old laptops propped up on a shelf, plugged in and running, with power cables trailing onto the floor", "The data center (a shelf of old laptops)" %}

- **aura**: my everyday laptop, which runs the dashboard
- **hp**: the Minecraft server; it has the fastest processor of the machines that stay on (Ryzen 7 4700U, 16 GB of memory)
- **thinkpad1**: the shared drive,  Minecraft backups, and an exit node, so my other devices can send their internet traffic through it for ad blocking or as a VPN
- **thinkpad2**: backups of the drive
- **relay**: a small cloud server, and the only machine that's publically reachable; it passes Minecraft players through to hp from my domain
- **microscope**: the Raspberry Pi behind my [remote-controlled microscope](/projects/microscope/)
- **mac1**, **mac2**, and **surf**: spare laptops running Linux
- **tymanu**: my state-of-the-art desktop (boasting a GTX 1650 Super). Currently without power as it's in my dorm, which is shut down for the winter
- **iphone182**: my phone

## Shared drive

- A folder on thinkpad1 that every device can use from a browser: I can upload files or whole folders, preview photos and videos, and rename, move or delete items. This lets me share files between devices quickly, which is very useful for submitting my homework (I used to send pictures of my assignments over Discord).
- A command-line tool, `tdrive`, does the same from a terminal. This allows me to pipe other commands into it or pipe contents of files directly into commands.
- Also lets me send photos from my phone; they land in their own folder.

## Minecraft server

- A Fabric server with speed mods that only run on the server, so friends join with the normal game and don't need Tailscale.
- Players connect to relay, which forwards them to hp. That keeps my home address private, and I don't need to open any ports on the router. 
- **Kept separate:** relay can only connect to the Minecraft port, not to anything else on my network. The game runs under its own account, which can't open my files or reach the drive or my home network, and only invited players can join.
- It started on thinkpad2, but after I compared the processors in all my machines I moved it to hp, which was about 1.4× faster on one core and 5× faster on all of them.

## Backups

- **The drive** is copied to thinkpad2 every night, keeping the last 30 versions. Unchanged files are shared between versions, so they take no extra space.
- **The Minecraft world** is copied to thinkpad1 every night, keeping the last 14.
- thinkpad2's key for reaching the drive can only read that one folder.
- A failed drive backup retries every 10 minutes, and the dashboard shows an alert if either backup hasn't worked for 36 hours.

## Dashboard

{% photo "homelab/hero", "The dashboard: summary tiles above a table of devices with status, latency, CPU, memory and disk use", "The live dashboard. Addresses and the network name are hidden." %}

One page that shows whether everything is up and whether anything is about to run out of room, without logging into each machine.

{% photo "homelab/diagram", "Diagram: the dashboard server on aura gets device status and ping times from Tailscale and usage from the agent on each Linux machine, serves the dashboard page, and sends and receives files with the Linux machines and iPhone over Taildrop" %}

- **No dependencies:** the server and agent use only Python's standard library, and the page is a single HTML file with hand-written JavaScript and SVG charts.
- **The server** reads `tailscale status` every 5 seconds and pings each online device every 30, which gives its latency and whether traffic goes directly or through one of Tailscale's relay servers. It keeps an hour of history in memory and serves the page.
- **The agent** is a 260-line Python script on each Linux machine that reports CPU, memory, disk, network, temperature and battery as JSON. It listens only on the machine's Tailscale address, so nothing outside my network can reach it, and its web endpoint is read-only.
- **Files** travel over Taildrop, Tailscale's built-in file transfer: the server streams uploads from the browser into `tailscale file cp`, and the server and agents collect incoming files with `tailscale file get`.
- **Everything runs as systemd services** that restart if they crash; the agents start at boot, before anyone logs in.

{% photo "homelab/expanded-row", "The microscope's row expanded to show CPU, memory and network charts and system details", "The Raspberry Pi behind the microscope, expanded" %}

{% photo "homelab/alert", "An alert at the top of the page saying aura's battery is low", "A real alert: my laptop running low on battery" %}

- A sortable, searchable device table with latency sparklines, online/offline timelines and node-key expiry dates
- Click a device to open hour-long CPU, memory and network charts, plus uptime, disks, temperature and battery
- Alerts at the top of the page when a machine passes 90% memory, disk or CPU, runs hot, or is low on battery
- File sharing: drag files onto a device to send them, and download files my other devices sent to this one
- Received files are always downloaded, never opened inside the dashboard, and the file controls refuse requests from other websites

## What's next

- Setting this network up on WireGuard, instead of Tailscale; it would be fun to create the whole architecture myself, and I'd get to learn more about the fundamentals of networking.
- Hooking up more computers; there are others sitting in the drawer that I need to repair, and I have a couple old servers to get running and hook up as well.
- Software wise, I want to get my own media server (like Jellyfin) running, as well as other video game servers (Stardew, Terraria, modded Minecraft). I've also been thinking about creating my own local music streaming platform!
- I'd like to run Proxmox on some of the weaker computers, but in order to do that I need to get a switch and an ethernet connection going (challenging given the architecture of my house).
- This project taught me a lot about networking, troubleshooting, and setting up a distributed system. Working on projects across the laptops was really fun, and I finally have a use for all the old tech I had lying around.
