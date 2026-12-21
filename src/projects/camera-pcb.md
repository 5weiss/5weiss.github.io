---
title: "Digi-Keymera: Digital Camera PCB"
---

{% photo "camera-pcb/hero", "The finished camera, ideally in someone's hand or on a desk" %}

{% todo "Overview: what the camera is, that you designed it from scratch for IEEE HOPE, and what it can do now (2–3 sentences)" %}

## At a glance

- {% todo "Team and your role" %}
- {% todo "Tools: KiCad, JLCPCB, Arduino, ..." %}
- {% todo "Timeline: start to working board" %}
- {% todo "Main parts: ESP32-S3, OV5640, display, microSD, USB-C" %}

## Schematic

{% photo "camera-pcb/schematic", "Screenshot of the top-level KiCad schematic" %}

{% todo "How the design is split up: camera, display, SD card, power, sensors" %}

- {% todo "A design decision and why you made it" %}
- {% todo "The power stage: battery, regulator, flash LED driver" %}
- {% todo "Parts that needed custom symbols or footprints" %}

## Layout

<div class="photo-grid">
{% photo "camera-pcb/layout-front", "KiCad render of the board, front" %}
{% photo "camera-pcb/layout-back", "KiCad render of the board, back" %}
</div>

- {% todo "Board size and layer count" %}
- {% todo "Routing choices: trace widths, power pours, stitching vias" %}
- {% todo "Problems the design-rule and manufacturing checks caught, and how you fixed them" %}

## Fabrication and assembly

<div class="photo-grid">
{% photo "camera-pcb/bare-board", "The bare boards as they arrived" %}
{% photo "camera-pcb/assembled", "The board after soldering" %}
</div>

{% todo "Ordering, soldering, anything that went wrong" %}

## Bring-up and firmware

{% photo "camera-pcb/live-view", "The screen showing live view" %}

- {% todo "Testing each part one at a time" %}
- {% todo "The surprise: the module had no PSRAM" %}
- {% todo "The camera app: preview, shutter, settings, review, Wi-Fi sharing" %}

## Photos taken with it

<div class="photo-grid three">
{% photo "camera-pcb/shot-1", "A photo taken with the camera" %}
{% photo "camera-pcb/shot-2", "A photo taken with the camera" %}
{% photo "camera-pcb/shot-3", "A photo taken with the camera" %}
</div>

## What I'd change

- {% todo "Something you'd do differently on a second revision" %}
- {% todo "What you learned" %}
