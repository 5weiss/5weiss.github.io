---
layout: base.njk
templateEngineOverride: njk,md
---

<div class="headshot">{% photo "headshot", "Portrait of Samantha Weiss" %}</div>

# Hi, I'm Samantha!

<p class="pitch">I design circuit boards, write firmware for them, and build software around them.</p>

I'm studying Electrical Engineering & Computer Sciences and Math with a teaching minor at UC Berkeley (class of 2030), where I'm a Regents' and Chancellor's Scholar as well as a Yardi Scholar. I also tutor calculus and linear algebra, and I've taught robotics and coding to kids.

**Currently looking for hardware / embedded systems internships for Summer 2027.** Here's [my resume](/resume.pdf), or [email me](mailto:{{ site.email }}).

## Recent projects

<ul class="cards home">
{% for project in projects | selectattr("page") %}{% if loop.index <= 2 %}{% include "project-card.njk" %}{% endif %}{% endfor %}
</ul>

<p class="more"><a href="/projects/">All projects →</a></p>

## Right now

- URAP under Prof. Amin Jazaeri, creating remote, scalable lab experiments
- Tutoring Math 51, 52, 54 at the SLC and TAing for the Math 52 review class
- Research at GamesCrafters, a computational game theory research group
- Taking EE 105 (Microelectronic Devices and Circuits) in Spring 2027, my second semester

## Quick facts

- Got Minecraft (real Java Edition) working on a school Chromebook
- Proud owner of two separate yellow belts
- About 10.5 bananas tall
- I use arch btw
