---
layout: base.njk
templateEngineOverride: njk,md
---

<div class="headshot">{% photo "headshot", "Headshot (square crop works best)" %}</div>

# Hi, I'm Samantha!

I'm studying Electrical Engineering & Computer Sciences and Math with a teaching minor at UC Berkeley (class of 2030), where I'm a Regents' and Chancellor's Scholar as well as a Yardi Scholar. I'm passionate about hardware and embedded software, as well as teaching and STEM communication. 

Right now:
- URAP under Prof. Amin Jazaeri, creating remote, scalable lab experiments. 
- Tutoring Math 51, 52, 54 at the SLC and TAing for the Math 52 review class
- Research at GamesCrafters, a computational game theory research group.
- Maintaining Proxhy, an open source Hypixel proxy

Currently looking for hardware / embedded systems internships for Summer 2027.

## Recent projects

<ul class="cards home">
{% for project in projects | selectattr("page") %}{% if loop.index <= 2 %}{% include "project-card.njk" %}{% endif %}{% endfor %}
</ul>

<p class="more"><a href="/projects/">All projects →</a></p>

Quick facts:
- About 10.5 bananas tall
- Got Minecraft (real Java Edition) working on a school chromebook
- Proud owner of two separate yellow belts
- I use arch btw


[Experience →](/experience/) · [Projects →](/projects/) · [Classes →](/classes/) · [Teaching →](/teaching/)

