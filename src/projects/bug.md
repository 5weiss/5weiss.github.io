---
title: "Bug: Solving a Board Game for GamesCrafters"
---

{% photo "bug/hero", "Bug being played in GamesmanUni, with a graph of who is winning after each move", "Bug in GamesmanUni. Green moves win, dark red moves lose." %}

{% todo "Overview: what Bug is, what GamesCrafters does, and what your team added (2–3 sentences)" %}

## At a glance

- {% todo "Team and your role" %}
- {% todo "Tools: Python (GamesmanPy), GamesmanUni" %}
- {% todo "Timeline" %}
- {% todo "Variants: Regular and Misère" %}

## The game

{% photo "bug/rules", "Three boards: blue has a one-cell bug, red places a matching bug next to it and eats it, then the red bug grows by one cell", "Eating: a bug eats a touching enemy bug of the same shape, then grows by one cell. The dots are the legal moves." %}

{% todo "The rules in a few sentences: placing, growing, eating" %}

## Solving it

{% video "bug/solve", "The computer playing both sides of Bug perfectly until Player 1 wins", "The computer playing both sides perfectly, using the solved database (42 seconds, no sound)" %}

- {% todo "How a position is stored (bitmasks)" %}
- {% todo "Using the board's symmetries to shrink the search" %}
- {% todo "How many positions there are / how long the solve takes" %}
- {% todo "What the solve found: who wins with perfect play" %}

## The interface

<div class="photo-grid">
{% photo "bug/terminal", "The text-mode hex board, drawn with colored circles", "The text-mode board" %}
{% photo "bug/move-values", "The same position in the browser, with each move colored green for a win or dark red for a loss", "The same position in the browser, with move values" %}
</div>

- {% todo "The text-mode board for the terminal" %}
- {% todo "Position strings for the web interface, including partly finished turns" %}
- {% todo "Lining the pieces up on the board art" %}

## What I learned

- {% todo "Something you learned" %}
- {% todo "Something you'd do differently" %}
