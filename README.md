<p align="center">
  <img src="src/assets/auditforge_logo.png" alt="AuditForge" width="170">
</p>

<h1 align="center">AuditForge — Presentation &amp; Presenter Console</h1>

<p align="center"><b>An animated React slide deck for AuditForge, with a dual-screen presenter console.</b></p>

<p align="center">
  <a href="https://louay-ouledali.web.app/projects/auditforge"><img src=".github/live-presentation.svg" alt="Watch the live presentation" width="380"></a>
</p>

---

## Overview

This is the presentation system built for AuditForge: a React + Vite slide deck with an animated node-map that travels between the platform's services, full-screen demo videos, and a Framer Motion motion design throughout — paired with a **presenter console** that drives the *real* animated deck (not screenshots) across two screens while showing your speaker notes on a separate panel.

It is designed for live delivery on a projector: large, high-contrast typography and a single, clear focal point per slide.

## Features

- **Animated deck** — node-map transitions between services, motion-designed slides, and full-screen demo videos that are preloaded into memory so playback never stalls mid-talk.
- **Presenter console** (`presenter.html`) — a dual-screen control surface:
  - a live, animated mirror of the deck (the real app, not images),
  - a "say this" monologue panel beside it,
  - a jump bar, talk timer, blackout, adjustable note font size, and demo playback controls,
  - an **Open Audience** button that launches the full-screen deck on the projector.
- **Single source of truth** — the console owns the slide index and drives every window over a `BroadcastChannel`, so the projector and the live view stay in sync.
- **Live note editing** — edit the monologue for any slide from the console; changes persist and update the master notes.

## Getting started

```bash
npm install
npm run dev        # deck at http://localhost:5173
```

### Presenter console
- **Windows:** run `presenter/START_PRESENTER.bat`
- **Any OS:** `npm run dev -- --open /presenter.html`

Open the console, then click **Open Audience** to put the full-screen deck on your second screen (the projector). See `presenter/HOW_TO_USE.txt` for the screen-setup flow.

### Roles
The same app renders differently based on a `?role=` URL parameter: `live` (the console's embedded mirror), `audience` (the full-screen projector view), or unset (a standalone, keyboard-driven deck).

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Tech stack

| Area | Technology |
|------|------------|
| Framework | React 19, Vite, TypeScript |
| Motion | Framer Motion |
| Sync | `BroadcastChannel` (console ↔ deck/audience) |

## Project structure

```
src/              deck app — slides, node map, video slide, state machine
public/           static assets, demo videos, generated presenter data
presenter.html    presenter console (Vite entry)
presenter/        launcher (START_PRESENTER.bat) + how-to
build-presenter.cjs  regenerates public/presenter-data.js from speaker notes
                     (needs your own monologue/ folder, not included)
```

---

<p align="center"><sub>© 2026 Louay Ouledali</sub></p>
