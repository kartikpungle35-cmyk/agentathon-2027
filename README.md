# AGENTATHON 2027 — Full MERN Stack Web Application

**Experimental Brutalism** hackathon platform built with **HTML5, CSS3, JavaScript, React.js (Vite), Node.js, Express.js, and MongoDB (Mongoose)** following a clean MVC architecture.

---

## Project Structure (MERN MVC)

```text
web/
├── index.html                  # Direct-open standalone entry (double-click opens website immediately)
├── start-website.bat           # One-click Windows launcher for full Node + Express + MongoDB mode
├── assets/                     # Standalone bundle (app.bundle.js / app.bundle.css) + editorial photos
├── scripts/
│   └── build-standalone.mjs    # Builds root index.html + ./assets/ alongside client/dist/
├── client/                     # React.js + HTML + CSS + JS frontend
│   ├── index.html
│   ├── public/assets/          # 8 art-directed visual assets
│   └── src/
│       ├── components/         # Reusable common + all 17 homepage sections
│       ├── config/             # Centralized event configuration & editable placeholders
│       ├── context/            # AuthContext & EventContext
│       ├── hooks/              # Scroll reveal hook
│       ├── pages/              # Home + all 7 functional portal/admin screens
│       ├── services/           # Live Express API client + file:// offline localStorage fallback
│       ├── styles/             # tokens.css, base.css, animations.css, homepage.css, portal.css
│       └── utils/              # Asset path resolver (works on http:// and file://)
└── server/                     # Node.js + Express + MongoDB (MVC) backend
    ├── config/                 # db.js (Mongoose connector) + localStore.js (dev JSON fallback)
    ├── controllers/            # authController, teamController, submissionController, publicController, adminController
    ├── middleware/             # JWT auth & request validation
    ├── models/                 # Mongoose schemas: User, Team, Submission, Announcement, ContactMessage, EventSettings
    ├── repositories/           # Data access layer supporting MongoDB and fallback mode
    ├── routes/                 # Thin Express routers mapped to /api/*
    ├── scripts/seed.js         # Initializes admin user, EventSettings placeholders, and launch notice
    └── index.js                # Express app entry + static serving of client/dist
```

---

## Two Ways to Open & Run

### 1. Direct Open (`index.html`)
Double-click **`index.html`** in the project root folder. It loads the full React website immediately in any browser (`file://`) with zero build or server steps required:
- If the Node/Express server (`http://localhost:5000`) is running, `index.html` automatically syncs with your live backend API & database.
- If the Node server is not running, interactive portals (Registration, Login, Dashboard, Round 1 Submission, Contact, Admin) cleanly fall back to browser `localStorage`.

### 2. Full MERN Stack Mode (`start-website.bat` or Terminal)
Double-click **`start-website.bat`** or run:
```bash
npm start
```
Then open **`http://localhost:5000`**.

For active React + backend development with live reload:
```bash
# Terminal 1 — Express API (port 5000)
npm run dev:server

# Terminal 2 — React Vite Dev Server (port 5173)
npm run dev:client
```

---

## Editing & Rebuilding After Future Changes

Whenever you update any React component, CSS stylesheet, or HTML/JS file inside `client/`:
```bash
npm run build
```
This rebuilds **both** `client/dist/` (served by Express) **and** root `index.html` + `assets/` (for direct opening).

---

## Deploying Live to Vercel + MongoDB Atlas

See [DEPLOY_VERCEL.md](./DEPLOY_VERCEL.md) for the complete step-by-step beginner guide covering MongoDB Atlas setup, GitHub push, and setting your own `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `MONGODB_URI`, and `JWT_SECRET` in Vercel Environment Variables.

---

## MongoDB Configuration (`server/.env`)

- `MONGODB_URI` defaults to `mongodb://127.0.0.1:27017/agentathon` (or paste your **MongoDB Atlas** `mongodb+srv://...` connection string).
- If local `mongod` is not installed/running on the machine, the backend automatically switches to `server/data/local-db.json` so every endpoint remains operational without crashing.
- Default local Admin credentials (configurable in `server/.env`):
  - **Email**: `admin@agentathon.org`
  - **Password**: `AgentathonAdmin!2027`
