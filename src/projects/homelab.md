---
title: Homelab Dashboard
---

{% photo "homelab/hero", "The dashboard: summary tiles above a table of devices with status, latency, CPU, memory and disk use", "The live dashboard. Addresses and the network name are hidden." %}

A live web dashboard for every device on my Tailscale network. It shows which machines are online, whether each connection is direct or relayed and how fast it is, and how much CPU, memory and disk each Linux machine is using. It can also send files between devices. I wanted one page that tells me at a glance whether everything is up and whether anything is about to run out of room, without logging into each machine.

## At a glance

- Python standard library only (no dependencies), Tailscale and systemd, with a single HTML page of hand-written JavaScript and SVG charts
- Watches 9 devices: eight Linux machines and an iPhone
- Built in December 2026; file sharing came five days later

## The homelab

{% photo "homelab/machines", "Photo of the machines (Pis, laptops, desktops)" %}

- **aura**: the Linux machine I work on, which runs the dashboard server
- **microscope**: the Raspberry Pi behind my [remote-controlled microscope](/projects/microscope/)
- **thinkpad1** and **thinkpad2**: Linux laptops; thinkpad1 is also an exit node, so my other devices can send their internet traffic through it
- **relay**: {% todo "What relay does" %}
- **tymanu**: {% todo "What tymanu does" %}
- **iphone182**: my phone, which shows up as online or offline and can send and receive files, though it can't run the agent

## How it works

{% photo "homelab/diagram", "Diagram: the dashboard server on aura gets device status and ping times from Tailscale and usage from the agent on each Linux machine, serves the dashboard page, and sends and receives files with the Linux machines and iPhone over Taildrop" %}

- **The server** reads `tailscale status` every 5 seconds and pings each online device every 30, which gives its latency and whether traffic goes directly or through one of Tailscale's relay servers. It keeps an hour of history in memory and serves the page.
- **The agent** is a 250-line Python script on each Linux machine that reports CPU, memory, disk, network, temperature and battery as JSON. It listens only on the machine's Tailscale address, so nothing outside my network can reach it, and its web endpoint is read-only.
- **Files** travel over Taildrop, Tailscale's built-in file transfer: the server streams uploads from the browser into `tailscale file cp`, and the server and agents collect incoming files with `tailscale file get`.
- **Everything runs as systemd services** that restart if they crash; the agents start at boot, before anyone logs in.

## Features

{% photo "homelab/expanded-row", "The microscope's row expanded to show CPU, memory and network charts and system details", "The Raspberry Pi behind the microscope, expanded" %}

{% photo "homelab/alert", "An alert at the top of the page saying aura's battery is low", "A real alert: my laptop running low on battery" %}

- A sortable, searchable device table with latency sparklines, online/offline timelines and node-key expiry dates
- Click a device to open hour-long CPU, memory and network charts, plus uptime, disks, temperature and battery
- Alerts at the top of the page when a machine passes 90% memory, disk or CPU, runs hot, or is low on battery
- File sharing: drag files onto a device to send them, and download files my other devices sent to this one
- Received files are always downloaded, never opened inside the dashboard, and the file controls refuse requests from other websites

## What's next

- Agent support for macOS and Windows, and history saved to disk so it survives a restart
- {% todo "What you learned" %}
