---
title: Small Circuits
---

These are some smaller circuits I've designed, either on a breadboard or in KiCad. I'll add more as I finish them.

## Analog computer

<div class="photo-grid">
{% photo "boards/analog-computer-front", "3D render of the front of the board, with a microcontroller, op-amp, digital potentiometer, switch chip and USB-C port", "The front, rendered in KiCad" %}
{% photo "boards/analog-computer-back", "3D render of the back of the board, with five push buttons in a row under the outline of a screen", "The back has the buttons and a spot for the screen" %}
</div>

This board simulates a weight bouncing on a spring, but it does it with voltages instead of code. It's 68 × 40 mm. I've finished the design but haven't built it yet.

- **How it works:** two op-amp integrators and an inverter are wired in a loop. One voltage acts as the weight's position and another as its speed, so the circuit itself solves the equation of motion.
- **Adjustable:** a digital potentiometer sets the spring stiffness and the damping. By my calculations, it swings at up to about 16 Hz, and can go from bouncy to no overshoot at all.
- **Control:** an STM32 pushes on the "weight" with its analog output, reads the voltages back, and resets the integrators through an analog switch. There are buttons and a header for a small screen, and it runs on USB-C.
- **Layout:** 48 parts on two layers.
- {% todo "Once it's built: add a photo, and compare the measured frequency and damping to the calculated ones." %}

<a href="/images/boards/analog-computer-schematic.png">{% photo "boards/analog-computer-schematic", "KiCad schematic in blocks: solver op-amps, digital potentiometer, analog switch, microcontroller, USB input and voltage regulator", "The schematic (click for full size)" %}</a>

## Guitar treble booster

{% photo "boards/treble-booster", "A breadboard with an 8-pin op-amp chip, resistors, two capacitors and a large black knob, with red test clips attached", "The finished circuit on a breadboard" %}

This was my design project for EE 64. It goes between an electric guitar and its amp and makes the treble louder, and a knob sets how much. I've played a guitar through it.

- **How it works:** a high-pass filter cuts the bass, a low-pass filter cuts what's too high to hear, and an op-amp makes the rest louder.
- **Testing:** I worked it out by hand, simulated it in LTspice, then measured the real thing with an Analog Discovery 2. At full boost it makes everything from 300 Hz to 15 kHz 12 to 15 times bigger, all within 5% of my hand calculations.
- **Why it's a little low:** I calculated a peak gain of 16.2 and measured 15.4. My math treated the two filters as separate, but there's no buffer between them, so the second one loads the first. LTspice includes that, and it gave 15.3.
- {% todo "Add a short clip of a guitar going through it, if you can record one." %}

## Light sensor

<div class="photo-grid">
{% photo "boards/light-sensor", "3D render of the light sensor board, with a red LED, an 8-pin chip, three resistors and a 3-pin header", "KiCad render" %}
{% photo "boards/light-sensor-layout", "KiCad render of the light sensor board from above, showing the traces", "What the layout looks like from above" %}
</div>

I designed this one for IEEE HOPE (Hands-On PCB Engineering). It switches its output when the light crosses a level you set with a knob. The board is 32 × 31 mm.

- **How it works:** an LED wired backwards lets through a tiny current when light hits it. One op-amp turns that current into a voltage, and a second one compares it to the level from the knob.
- **Layout:** 9 parts on two layers. All the traces are on the front, so the whole back is a ground plane.
- {% todo "Was this one made? If so, add a photo and say how it tested." %}

<a href="/images/boards/light-sensor-schematic.png">{% photo "boards/light-sensor-schematic", "KiCad schematic: an LED feeds one op-amp, and a second op-amp compares its output to the level from a potentiometer", "The schematic (click for full size)" %}</a>
