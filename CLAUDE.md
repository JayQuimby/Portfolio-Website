# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A personal portfolio website for Jack Quimby. The React migration is **complete**. The current theme is a terminal emulator ("JackOS v3.4.0") — users interact with a fake Linux shell that boots and displays resume sections as command output, with a matrix rain easter egg and special commands like `hire-me` and `hack`.

The Flask backend serves the Vite-built React bundle and exposes a JSON API backed by `data.yaml`.

## Running the App

```bash
# Backend (Flask API, serves built frontend)
cd src && python app.py          # http://localhost:5000

# Frontend dev server (proxies /api to Flask)
cd frontend && npm run dev       # http://localhost:5173

# Production (Docker, multi-stage build; needs external "edge" network)
docker compose up --build        # no published ports; Traefik routes to portfolio:8000
```

The container runs on the external `edge` network, listens on port 8000 (not published), as non-root with a read-only rootfs. See compose.yaml.

## Architecture

### Backend (Flask)
- `src/app.py` — Flask entry point; serves `static/dist/index.html` (Vite build output) on `/`, registers API blueprint, exposes `guni_app` for Gunicorn
- `src/api/routes.py` — All API endpoints as a Blueprint mounted at `/api`
  - Endpoints: `/api/about`, `/api/education`, `/api/experience`, `/api/projects`, `/api/hobbies`, `/api/all`
  - All endpoints read from `src/static/data.yaml` via PyYAML with `@lru_cache` (singleton)
  - Response shape: `{ success: bool, data: {...} }`
- `src/static/data.yaml` — **Single source of truth** for all portfolio content
- `requirements.txt` — pinned flask, pyyaml, gunicorn (flask-cors removed; SPA is same-origin)

### Frontend (React + Vite)
Located in `frontend/`. Built with `npm run build`; output goes to `frontend/dist/`, which Docker copies to `src/static/dist/`.

**Stack:** React 18.3, Vite 5.4, Framer Motion 11.3

**Entry point:** `frontend/src/App.jsx` → renders `<TerminalScreen />`

**Key files:**
- `frontend/src/ui/TerminalScreen.jsx` — main terminal UI; handles boot sequence, section rendering, command dispatch, hire-me/hack animated sequences, matrix rain overlay, nav rail
- `frontend/src/hooks/useTerminal.js` — terminal state (entries, history, theme, matrix toggle)
- `frontend/src/hooks/usePortfolioData.js` — fetches `/api/all`, caches client-side
- `frontend/src/data/commands.js` — formatters (`formatAbout`, `formatEducation`, etc.) that convert API data to terminal line arrays
- `frontend/src/data/apiClient.js` — fetch wrapper for API calls
- `frontend/src/ui/MatrixRain.jsx` — canvas-based matrix rain easter egg
- `frontend/src/ui/CommandInput.jsx` — command input with history navigation
- `frontend/src/styles/` — global.css, terminal.css, variables.css, card.css, nav.css

**Terminal sections** (rendered on boot via `load --all`):
- About → `whoami`
- Education → `cat education.json`
- Experience → `cat experience.json`
- Projects → `cat projects.json`
- Hobbies → `cat hobbies.txt`
- Contact → `cat contact.txt`

**Special commands:** `hire-me` (animated credential check), `hack` (fake pentest), `matrix` (rain overlay), `theme <name>`, `clear`, `help`, `go <section>`

**Unused scene files:** `frontend/src/scenes/` (SceneCanvas, ServerRack, CameraRig, component parts) and `frontend/src/data/stops.config.js` are a previous 3D server-rack iteration — not currently wired into `App.jsx`.

### Docker Build
Multi-stage `Dockerfile`:
1. `node:20-slim` — installs deps, runs `npm run build` in `frontend/`
2. `python:3.9-slim` — copies `src/` and the Vite `dist/` into `static/dist/`; runs Gunicorn on port 54088

## Data Structure

`data.yaml` sections under `profile:`:
- `About_Me` — freeform text string
- `Education` — list of objects (institution, degree, field_of_study, start_date, end_date, gpa, coursework, etc.)
- `Professional_Experience` — list of objects (company, title, location, start_date, end_date, responsibilities, achievements, technologies)
- `Personal_Projects` — list of objects (name, description, role, technologies, repository, live_demo, etc.)
- `Hobbies` — list of objects (name, description)
- `contact` — list of contact items
