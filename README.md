# Memory Card Game

A classic memory matching game with 3D card flip animations, move tracking, timer, and star ratings.

**[Play the game live](https://data-massuia.github.io/memory-card-game/)**

![Screenshot](screenshot.png)

## How to Play

1. Click any card to flip it and reveal the emoji
2. Click a second card — if the emojis match, both stay face-up
3. If they don't match, both flip back after a moment
4. Find all 8 matching pairs to win
5. Try to finish in as few moves as possible for a 3-star rating

## Tech Stack

- HTML5
- CSS3 (Grid, 3D Transforms, Transitions)
- Vanilla JavaScript (DOM manipulation, createElement, dataset)

## What I Learned

- **Dynamic DOM manipulation** — generating HTML elements entirely from JavaScript instead of writing them by hand
- **CSS Grid** for 2D layouts (vs Flexbox for 1D)
- **CSS 3D Transforms** — `perspective`, `preserve-3d`, `backface-visibility`, `rotateY` for card flip animations
- **Fisher-Yates shuffle** algorithm for fair randomization
- **Array methods** — spread operator, forEach, destructuring
- **Game state management** — tracking flipped cards, matched pairs, moves, and time simultaneously
- **`setTimeout`** vs **`setInterval`** — one-shot delay vs repeating timer

## Project 2 of 12

This is the second project in my [Vibe Coding Game Dev Course](https://github.com/data-massuia) — learning to code by building games with AI assistance.
