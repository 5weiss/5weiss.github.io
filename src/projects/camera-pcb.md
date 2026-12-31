---
title: "Digi-Keymera: Digital Camera PCB"
glance:
  role: "Footprints, board layout, bring-up and firmware on a team of five (IEEE HOPE)"
  technologies: "KiCad, ESP32-S3, Arduino (C++), Python"
  result: "Working handheld camera on a custom circuit board, with live preview and Wi-Fi photo sharing"
  timeline: "Oct – Dec 2026"
---

{% photo "camera-pcb/hero", "The finished camera in its green case, with the lens, knob and shutter button on the front" %}

Digi-Keymera is a handheld digital camera on a circuit board our team designed from scratch for IEEE HOPE (Hands-On PCB Engineering) at Berkeley. It has an ESP32-S3, a 5 MP camera sensor, a 2" color screen and a microSD card. It shows a live preview, saves photos to the card, and can send them to a phone over its own Wi-Fi network.

## Schematic

<a href="/images/camera-pcb/schematic.png">{% photo "camera-pcb/schematic", "KiCad schematic: power, ESP32-S3, flash driver, controls, camera, USB-C and display", "The final schematic, rearranged to fit (click for full size)" %}</a>

The design is split into blocks: power, the ESP32, the flash driver, controls (shutter button and brightness knob), camera, USB-C, and the display module, which also has the microSD slot.

- **Main parts:** ESP32-S3-WROOM-1, OV5640 camera, 320 × 240 TFT with microSD slot, USB-C, battery connector.
- **Power:** a battery boost converter (TPS61023) makes 5 V from the battery. A power mux (TPS2115A) switches to USB-C power automatically whenever it's plugged in. An LD1117 regulator then makes the 3.3 V everything runs on.
- **Flash:** the Cree LED was designed to be driven by an AL8860 constant-current driver, so its brightness doesn't depend on the battery level.
- **Testing:** 19 test points on the board, including every power rail (USB 5 V, battery 5 V, regulated 5 V, 3.3 V), I²C and the control lines, so we can check each part with a meter.

## Layout

<div class="photo-grid">
{% photo "camera-pcb/layout-front", "KiCad render of the board, front" %}
{% photo "camera-pcb/layout-back", "KiCad render of the board, back" %}
</div>

- The board has two layers and is about 91 × 104 mm. The screen is on the back, like on a real camera.
- We used 20 mil traces for power and 10 mil for signals, with copper pours for ground and the 5 V and 3.3 V rails. There are 110 vias in all, including the stitching vias.
- There's a copper heat sink under the flash LED, since it draws about 670 mA at full power.
- The first camera footprint was wrong, which left about 9 connections missing, so we redid the layout. Other fixes included the ESP32's antenna hanging over the board edge, clearance errors, and a resistor moved to pass JLCPCB's manufacturing check. We also switched to a through-hole USB-C connector.
- Another issue from the layout was that the screen was on the same side as the camera. To make the camera more usable, we moved the screen to the back side of the PCB.
- Several parts had no KiCad footprint, including the power chips, USB-C connector, display module and camera breakout. We made these parts in KiCad by ourselves, but that took a lot of work that could have been solved by choosing better parts.

## Fabrication and assembly

<div class="photo-grid portrait">
{% photo "camera-pcb/bare-board", "The circuit board with only a few parts soldered on", "Partway through soldering" %}
{% photo "camera-pcb/assembled", "The assembled board with the camera, ESP32, USB-C port, knob and buttons", "All soldered" %}
</div>

One major hurdle we had to overcome was the flash LED. We had to get a high-powered one (~670 mA) in order to actually make a flash, but the LED that we chose was incredibly fragile. We ordered four of them, but each time the plastic on the LED kept melting on the soldering iron. For this reason, we left the LED out of the final project. We had to readjust a bit, since the potentiometer was initially meant to adjust the brightness of the LED. But it ended up being more useful, since we were able to use it for the settings menu!

## Bring-up and firmware

<div class="photo-grid portrait three">
{% photo "camera-pcb/live-view", "The camera's screen just after taking a photo of a poster", "Taking a photo of our HOPE poster" %}
{% photo "camera-pcb/settings", "The camera's settings menu: photo size, self-timer, preview, grid, info bar, photo review and Wi-Fi share", "The settings menu" %}
{% video "camera-pcb/demo", "The camera from the front, then live view, taking a photo, brightness, settings and photo review", "Live view, taking a photo, brightness, settings and review (27 seconds, no sound)" %}
</div>

- **Timeline:** the final board was done on Nov 5; bring-up and firmware took about 3 days in December.
- I made a **separate test program** for each part of the board: USB and the buttons first, then the screen (27 fps), then the SD card (about 1.4 MB/s writing), then the camera, and finally the full camera app.
- **PSRAM issue:** the ESP32 module on the board turned out to have no PSRAM, the extra memory we had originally worked into our design. Frame buffers had to fit in the chip's own RAM, which limits photos to 1280 × 1024 and the preview to a single buffer.
- **Faster preview:** by changing the camera sensor's clock multiplier, the live preview went from 3.8 to 11.8 fps. Faster settings worked too, but the picture got dark and streaky indoors because each frame had less time to expose.
- **The camera app** runs on one shutter button and one knob. You tap the button to take a photo or hold it to open the settings, and the knob changes the brightness. Photos are saved as JPEGs with the right orientation tag, and settings like photo size, self-timer and a rule-of-thirds grid are kept after power-off.
- **Wi-Fi sharing:** the camera becomes its own Wi-Fi network and shows a QR code. Scan it with a phone to join, then a second QR code opens a page with every photo, where you can view, download or delete them, or download them all as one ZIP file.

## Photos taken with it

<div class="photo-grid three">
{% photo "camera-pcb/shot-3", "A Berkeley street with the Campanile in the distance" %}
{% photo "camera-pcb/shot-4", "A hand holding a HOPE sticker of a hedgehog with a circuit board" %}
{% photo "camera-pcb/shot-5", "Round skylights and string lights above the hall at the HOPE showcase" %}
{% photo "camera-pcb/shot-2", "Project posters and a laptop at the HOPE showcase" %}
{% photo "camera-pcb/shot-6", "Sunset light on a campus building" %}
{% photo "camera-pcb/shot-1", "A selfie of three people in a lab, with two faces blurred" %}
</div>

## My part

- **Footprints:** I added the ones for the battery connector, 3.3 V regulator, power switch, and boot and reset buttons.
- **Layout:** I worked on both versions with my teammates: a lot of the passives and ICs, and the planes.
- **Bring-up and firmware:** I brought the board up one part at a time with a test program for each, then made the full camera app. Claude wrote a lot of the code.

## What I'd change

- Use the ESP32 module with 8 MB of PSRAM (same footprint) for full 5 MP photos and a smoother preview.
- Find a flash LED that survives soldering.
- Cut the shutter lag (about 1.2 s), most of which is spent switching the camera into photo mode.
- Adjust the footprint; as mentioned above, we initially put the camera on the same side as the display. To fix this, we just moved the display to the other side; but this meant it was taking up a lot of room. If I redesigned the board today, I would move the display up, to reduce the size of our board. 
- We also had issues with the placement of some controls; the button and potentiometer should ideally face up or to the back side of the camera. Another issue was the on switch, which was too short; this meant we needed to have a big hole in the front of our case. In a future iteration, I'd move these to the top and pick different components.
