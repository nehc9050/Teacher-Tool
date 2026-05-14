# practicePal

practicePal is a barebones music-practice web app scaffolded with a React + Vite frontend and a simple Rust + Axum backend.

## Project layout

- `frontend/` — React, Vite, npm, Tailwind CSS, and shadcn-style UI components.
- `backend/` — Rust + Axum API placeholder.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The app renders a home page with dropdown sections for tools, instrument exercises, ear training, and harmonic exercises. Dropdown rows include checkboxes; tool rows render tool components, while exercise rows link to placeholder exercise pages.

## Backend

```bash
cd backend
cargo run
```

The backend currently exposes placeholder routes:

- `GET /` — service message
- `GET /health` — health check
