---
title: "Bug: Solving a Board Game for GamesCrafters"
glance:
  role: "Text-mode board, web position strings, and game logic on a team of three (GamesCrafters)"
  technologies: "Python (GamesmanPy), GamesmanUni"
  result: "Solved all 77 million positions: the first player wins with perfect play"
  timeline: "Sep – Dec 2026"
---

{% photo "bug/hero", "Bug being played in GamesmanUni, with a graph of who is winning after each move", "Bug in GamesmanUni. Green moves win, dark red moves lose." %}

Two teammates and I programmed a hex-grid strategy game called Bug and strongly solved it. You can play it in GamesmanUni, which shows you whether each move wins or loses.

GamesCrafters is an applied and computational game theory research group here at Berkeley. Our project for this semester was to replicate and strongly solve a board game; we picked Bug since we thought it would be "simple" (it was not). The game is played on a hexagonal grid, with 19 tiles. The last player to place a tile loses.

## The game

{% photo "bug/rules", "Three boards: blue has a one-cell bug, red places a matching bug next to it and eats it, then the red bug grows by one cell", "Eating: a bug eats a touching enemy bug of the same shape, then grows by one cell. The dots are the legal moves." %}

Bug is played on a board of 19 hexagons. Players take turns placing a piece to start a new bug (group of connected tiles) or extend one of theirs, but never past the size of the largest bug on the board, and never joining two of their own bugs. When a bug touches an enemy bug of the same shape, it eats it and grows by one cell; this can set off a chain of more eating. If you have nowhere to place on your turn, you win.

## Solving it

{% video "bug/solve", "The computer playing both sides of Bug perfectly until Player 1 wins", "The computer playing both sides perfectly, using the solved database (42 seconds, no sound)" %}

- We worked on two variants; regular and misere, where the win condition is inverted (the last player to place wins)
- **Storing a position:** each player's pieces are a 19-bit number, with one bit for each cell. That makes checks a few fast bit operations instead of loops over the board.
- **Symmetry:** the board looks the same after 6 rotations and their mirror images, so up to 12 positions are really the same one. We turn each position to one standard orientation so we can solve it only once.
- **Size:** the regular game has 77,340,447 positions, counting symmetric ones once. The solve took about a day in total on my friend's computer, and a similar amount for the misere version.
- **Result:** the first player wins in 26 moves if both sides play perfectly, but only by opening in the middle of one of the board's six sides. Every other move leads to a forced win by the second player.

## The interface

<div class="photo-grid">
{% photo "bug/terminal", "The text-mode hex board, drawn with colored circles", "The text-mode board" %}
{% photo "bug/move-values", "The same position in the browser, with each move colored green for a win or dark red for a loss", "The same position in the browser, with move values" %}
</div>

- As an intermediary to test the game before creating a full web interface, we created a terminal interface. It has full playable functionality, and it labels each cell with its row and column: a move is a number like 23 (or several, like 42 33, when a bug eats and grows).
- The web interface draws the board from a short string: whose turn it is, then one character for each of the 19 cells (`b`, `r` or `-` for empty). A turn can take several clicks, since a bug that eats also has to grow, so the solver also handles half-finished turns: it remembers where the turn started and which cells you've picked so far, and shows whether each next click wins or loses.
- To put the pieces in the right place, we gave the interface the coordinates of all 19 hexagon centers on the board image and then scaled the red and blue tiles to fill each one.

## My part

- Wrote how positions are shown: a text-mode hex board for the terminal, and the position strings the web interface draws, including turns that are only partly done.
- Lined up the pieces on the board art, and fixed position parsing and game replay.

## What I learned

- One thing I learned from this project was the importance of a well thought out design. One of my groupmates worked on the bug eating logic, and he spent about a week drafting the basic steps and then wrote the code quite quickly. 
- Next time, I'd make sure to nail more details down first and test a smaller board. We had to change the way that the tiles were named so that the final product would have correct labeling, and it also would have been smart to solve a 7 tile board first to check the rules.
