# Simple Fullstack JavaScript App
**Stack:** Node.js + Express (backend) + Vanilla HTML/CSS/JS (frontend)

## What it is
- A tiny notes app.
- Backend exposes a JSON API: GET /api/notes, POST /api/notes, DELETE /api/notes/:id
- Frontend is a single `index.html` that talks to the API.

## How to run (locally)
1. Install Node.js (v14+ recommended).
2. Unzip the project and open a terminal in the project folder.
3. Run:
   ```
   npm install
   node index.js
   ```
4. Open `frontend/index.html` in your browser (or visit http://localhost:3000 if you enable static serve).

## Notes
- The backend stores notes in memory (reset when server restarts) and also writes `notes.json` when modified.
- This is intentionally minimal for learning and demonstration.