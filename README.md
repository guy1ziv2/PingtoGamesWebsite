# Tabletop designer portfolio — Eleventy starter

A responsive, multi-page portfolio inspired by the broad structure of the reference site:
- welcoming homepage with featured work and recent writing
- published games catalogue
- prototypes seeking a publisher
- about page
- blog index and individual posts
- contact page
- shared navigation, footer, metadata and styling

All game names, descriptions, articles, links and profile details in this starter are fictional placeholders. Replace them with your own material.

## Requirements

- Node.js 18 or newer (Node 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm start
```

Eleventy serves the site at `http://localhost:8080`.

Create a production build:

```bash
npm run build
```

The generated static website is written to `_site/`. Upload the contents of that directory to any static host.

## Where to edit

| What | File / folder |
|---|---|
| Your name, tagline, social links, email | `src/_data/site.json` |
| Homepage intro and featured sections | `src/index.njk` |
| Published games | `src/games/*.md` |
| Publisher-facing prototypes | `src/prototypes/*.md` |
| Blog posts | `src/blog/*.md` |
| About page | `src/about.njk` |
| Contact page | `src/contact.njk` |
| Colours, layout, responsive styles | `src/assets/css/site.css` |
| Shared header and footer | `src/_includes/partials/` |
| Shared page layout and game/post layouts | `src/_includes/layouts/` |

## Adding a game

Create a Markdown file in `src/games/`, for example `my-new-game.md`:

```yaml
---
layout: layouts/game.njk
title: My New Game
subtitle: A short, memorable hook for the game
year: 2026
players: "2–4 players"
time: "30 minutes"
age: "8+"
category: "Family strategy"
cover: "/assets/images/game-placeholder.svg"
summary: "A short description for the catalogue card."
permalink: "/games/my-new-game/"
tags:
  - games
---
Write the longer game description here. You can use **Markdown**.
```

## Adding a prototype

Add a Markdown file to `src/prototypes/`. Use the same front matter fields as a game, plus `status` and `order`. Prototype pages are generated automatically and appear in the prototypes collection.

## Images

The project includes a simple SVG placeholder image. Replace it with your own images and update each content file's `cover` field. Keep image files in `src/assets/images/`.

## Customisation notes

The design uses a warm off-white background, dark ink typography, bright accent colours, rounded image panels and generous spacing. It is an original implementation, not a copy of the reference site's source code or assets.
