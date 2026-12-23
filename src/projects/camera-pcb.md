---
title: "Digi-Keymera: Digital Camera PCB"
---

{% photo "camera-pcb/hero", "The finished camera in its green case, with the lens, knob and shutter button on the front" %}

Digi-Keymera is a handheld digital camera on a circuit board our team designed from scratch for IEEE HOPE (Hands-On PCB Engineering) at Berkeley. It has an ESP32-S3, a 5 MP camera sensor, a 2" color screen and a microSD card. It shows a live preview, saves photos to the card, and can send them to a phone over its own Wi-Fi network.

## At a glance

- **Team:** six students in IEEE HOPE, Fall 2026. I worked on footprints and the board layout, then brought the board up and wrote its firmware.
- **Tools:** KiCad, JLCPCB's manufacturing check, Arduino (ESP32 core), Python
- **Timeline:** schematic and layout in Oct – Nov 2026 (final board Nov 5), bring-up and firmware in Dec 2026
- **Main parts:** ESP32-S3-WROOM-1, OV5640 camera, 320 × 240 TFT with microSD slot, USB-C, battery connector, Cree flash LED

## Schematic

<a href="/images/camera-pcb/schematic.png">{% photo "camera-pcb/schematic", "KiCad schematic: power, ESP32-S3, flash driver, controls, camera, USB-C and display", "The final schematic, rearranged to fit (click for full size)" %}</a>

The design is split into blocks: power, the ESP32, the flash driver, controls (shutter button and brightness knob), camera, USB-C, and the display module, which also has the microSD slot.

- **Power:** a battery boost converter (TPS61023) makes 5 V from the battery. A power mux (TPS2115A) switches to USB-C power automatically whenever it's plugged in. An LD1117 regulator then makes the 3.3 V everything runs on.
- **Flash:** the Cree LED is driven by an AL8860 constant-current driver, so its brightness doesn't depend on the battery level.
- **Testing:** 19 test points on the board, including every power rail (USB 5 V, battery 5 V, regulated 5 V, 3.3 V), I²C and the control lines, so each part could be checked with a meter or scope.
- **Custom parts:** several parts had no KiCad footprint, so we made our own, including the power chips, USB-C connector, display module and camera breakout.
- {% todo "A design decision and why you made it" %}

## Layout

<div class="photo-grid">
{% photo "camera-pcb/layout-front", "KiCad render of the board, front" %}
{% photo "camera-pcb/layout-back", "KiCad render of the board, back" %}
</div>

- Two layers, about 91 × 104 mm, with the screen on the back like a real camera.
- 20 mil traces for power and 10 mil for signals, copper pours for ground and the 5 V and 3.3 V rails, and stitching vias (110 vias in all).
- A copper heat sink under the flash LED, which draws about 670 mA at full power.
- **Caught by the checks:** the first camera footprint was wrong, which left about 9 connections missing, so we redid the layout. Other fixes included the ESP32's antenna hanging over the board edge, clearance errors, and a resistor moved to pass JLCPCB's manufacturing check. We also switched to a through-hole USB-C connector.

## Fabrication and assembly

<div class="photo-grid portrait">
{% photo "camera-pcb/bare-board", "The circuit board with only a few parts soldered on", "Partway through soldering" %}
{% photo "camera-pcb/assembled", "The assembled board with the camera, ESP32, USB-C port, knob and buttons", "All soldered" %}
</div>

{% todo "Ordering, soldering, anything that went wrong" %}

## Bring-up and firmware

<div class="photo-grid portrait">
{% photo "camera-pcb/live-view", "The camera's screen just after taking a photo of a poster", "Taking a photo of our HOPE poster" %}
{% video "camera-pcb/demo", "The camera from the front, then live view, taking a photo, brightness, settings and photo review", "Live view, taking a photo, brightness, settings and review (27 seconds, no sound)" %}
</div>

- **One part at a time:** a separate test program for each part of the board, in order. USB and the buttons first, then the screen (27 fps), then the SD card (about 1.4 MB/s writing), then the camera, and only then the full camera app.
- **The surprise:** the ESP32 module on the board turned out to have no PSRAM, the extra memory the design assumed. Frame buffers had to fit in the chip's own RAM, which limits photos to 1280 × 1024 and the preview to a single buffer.
- **Faster preview:** by changing the camera sensor's clock multiplier, the live preview went from 3.8 to 11.8 fps. Faster settings worked too, but the picture got dark and streaky indoors because each frame had less time to expose.
- **The camera app** runs on one shutter button and one knob. Tap to take a photo, hold for settings, turn the knob for brightness. Photos are saved as JPEGs with the right orientation tag, and settings like photo size, self-timer and a rule-of-thirds grid are kept after power-off.
- **Wi-Fi sharing:** the camera becomes its own Wi-Fi network and shows a QR code. Scan it with a phone to join, then a second QR code opens a page with every photo, where you can view, download or delete them, or download them all as one ZIP file.

## Photos taken with it

<div class="photo-grid three">
{% photo "camera-pcb/shot-1", "A selfie of three people in a lab, with two faces blurred" %}
{% photo "camera-pcb/shot-2", "Project posters and a laptop at the HOPE showcase" %}
{% photo "camera-pcb/shot-3", "A photo taken with the camera" %}
</div>

## What I'd change

- Use the ESP32 module with 8 MB of PSRAM (same footprint) for full 5 MP photos and a smoother preview.
- Get the flash LED working; it isn't confirmed working on this board yet.
- Cut the shutter lag (about 1.2 s), most of which is spent switching the camera into photo mode.
- {% todo "What you learned" %}
