---
title: Remote-Controlled Microscope
glance:
  role: "Individual research project (URAP, with Prof. Amin Jazaeri): hardware, software and interface"
  technologies: "Raspberry Pi, Arduino, Python, OpenCV, C++"
  result: "Browser-controlled microscope with live video and autofocus"
  timeline: "Aug 2026 – present"
---

{% photo "microscope/hero", "The AmScope microscope on a lab bench" %}

I put motors on the stage and focus knob of an AmScope lab microscope so that you can control it from a web page. You can watch the live picture, move around the slide, focus it yourself or use autofocus, and save full-resolution photos.

## The goal

The main goal was to create a remote lab experiment for a fairly low budget. Other than the microscope, everything was done with cheap, off-the-shelf components, with fairly simple wiring and open-source programming. The Pi is the second largest expense (after the microscope), and it can be hooked up to several Nanos to control multiple microscopes. The 3D prints required are also fairly simple, and can be done on any printer.

## Hardware

<div class="photo-grid">
{% photo "microscope/wiring", "An Arduino Nano and two stepper drivers on a breadboard", "The Arduino Nano with the first two motor drivers" %}
{% photo "microscope/wiring-motors", "The breadboard with a third stepper driver and the motor cables connected", "With the third driver and the motors connected" %}
</div>

- **Parts:** AmScope ME520 microscope, MU900 camera (3488 × 2616), Raspberry Pi 5, Arduino Nano, three stepper motors on A4988 drivers.
- Three stepper motors: two move the stage left/right and forward/back, and one turns the focus knob. The motors attach with a custom 3D printed harness.
- The Pi sends commands to the Arduino Nano over USB. The Nano runs three A4988 drivers off a 12 V supply at 1/16 microstepping (3,200 steps make one full turn).
- The Nano firmware handles its own acceleration; the motors speed up and slow down smoothly and stop on target. Commands are short text lines: `X 400` moves 400 steps, `?` reports position.
- **Fail-safe:** a "keep moving" command only lasts 300 ms unless the page keeps resending it. So, if anything dies the motors will stop by themselves.
- Turning the motors off lets you turn the knobs by hand again.

## The web app

{% photo "microscope/web-app", "Screenshot of the web app: live view beside the controls" %}

- **Code:** Python (FastAPI, OpenCV, NumPy) on the Pi, C++ firmware on the Nano and a plain HTML/JavaScript page, about 1,600 lines in total. Claude wrote a lot of it, but I wrote parts throughout and know how it all fits together.
- **Live view** next to the controls, in two modes: *Smooth* (872 × 654, up to 25 fps) or *Sharp* (1744 × 1308, up to 8 fps). The app interfaces with the camera directly through AmScope's SDK.
- **Slow connections:** a *Light* video mode sends smaller pictures one at a time. This is helpful for slow connections, improving bitrate and minimizing dropped frames / stuttering.
- **Stage controls:** arrow buttons or keyboard, fine to coarse step sizes, a stop-everything button (Space) and "set zero here".
- **Pictures:** snapshots at the camera's full 3488 × 2616, a gallery to browse them at full size, and brightness, white balance and crosshair controls.
- If the Arduino gets unplugged, the app keeps looking for it and reconnects by itself.
- It can be used from other computers over Tailscale.

## Autofocus

{% comment %} Hidden until mid-January 2027: take these pictures, then delete the comment and endcomment lines.
Also worth taking: the motors on the stage and focus knob.
<div class="photo-grid">
{% photo "microscope/before-focus", "A sample before autofocus (blurry)" %}
{% photo "microscope/after-focus", "The same sample after autofocus" %}
</div>
{% endcomment %}

Autofocus moves the focus motor through a range (±200, ±800 or ±3,200 steps, which is one full turn) and takes a picture at 9 points. It scores each picture's sharpness by how strong the edges are in the middle of the frame (the variance of the Laplacian), divided by brightness to remove changes in light. Then it searches again around the best point with steps 4× smaller, until they're at most 25 steps apart, and fits a parabola through the top three scores to land between them. This takes about 5-10 seconds on average.

Features that I accounted for to increase reliability:

- **Gear slack:** the focus gears have play, so the same step count lands in a slightly different place depending on direction. Every position is approached from below, after backing off 200 steps first, so the slack always cancels out.
- **Shake:** it throws away the first two frames after each move, since they may have been taken while the stage was still settling, then averages the next two.
- **Exposure is locked** during the search, so the camera's auto-exposure can't change the scores.
- **Blank slide:** if nothing in range is clearly sharper than the rest, it goes back to where it started. If the sharpest point was at the edge of the range (meaning we are likely far from the focus point), it suggests a bigger range.

## Through the microscope

<div class="photo-grid three">
{% photo "microscope/sample-1", "Microscope snapshot of a rough blue-gray surface with a bright diagonal scratch" %}
{% photo "microscope/sample-2", "Microscope snapshot of a rough orange surface crossed by thin dark scratches" %}
{% photo "microscope/sample-3", "Microscope snapshot of a yellow surface with parallel, nearly vertical scratches" %}
</div>

## What's next

- Switching the stage motors to TT motors.
- Adding a login so the microscope can be used fully online, not only over Tailscale.
- Polishing the motor software; smoother  movement, an approximate position on the sample, and some other QOL improvements

## What I learned
