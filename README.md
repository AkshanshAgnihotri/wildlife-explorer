# Wildlife Explorer

A full-stack wildlife discovery and community sighting platform. Users can browse species profiles, search and filter the catalog, create an account, save favorites, submit sightings, and view GPS-tagged observations on an interactive map. New and updated sightings are broadcast to connected clients in real time.

## Features

- Wildlife catalog with detailed species profiles and habitat/conservation information
- Search and category/habitat/status filtering
- User registration and login with JWT authentication and bcrypt password hashing
- Favorites and community field notes / wildlife sightings
- Interactive Leaflet map using OpenStreetMap tiles
- Real-time sighting events with Socket.IO
- Responsive React interface

## Tech stack

- **Frontend:** React 18, Vite, React Router, Leaflet, React Leaflet
- **Backend:** Node.js, Express, Socket.IO
- **Database:** SQLite (`better-sqlite3`)
- **Authentication:** JWT, bcryptjs

## Run locally

Requirements: Node.js 18+ and npm.

1. Install backend dependencies from the project root:

   ```bash
   npm ci
   ```

2. Create the local environment file (PowerShell):

   ```powershell
   Copy-Item .env.example .env
   ```

3. Set `JWT_SECRET` in `.env` to a private random value. Never commit `.env`.

4. Install frontend dependencies:

   ```bash
   npm --prefix client ci
   ```

5. Start the backend and frontend in separate terminals:

   ```bash
   npm run dev
   ```

   ```bash
   npm run dev:client
   ```

6. Open `http://localhost:5173`. Vite proxies `/api` and `/socket.io` to the Express server on port 3000.

## Production build

```bash
npm run build
npm start
```

Express serves the built React app from `client/dist` and exposes the API and Socket.IO on the same origin. The health endpoint is `/api/health`.

## Deploy on Render

This repository includes `render.yaml` for a one-service Render deployment. In Render, choose **New → Blueprint** and connect this GitHub repository. Render uses the build and start commands in the Blueprint and creates a generated `JWT_SECRET`.

The included Blueprint uses Render's **Free** web-service plan and stores SQLite at `/tmp/wildlife.db` so the demo can start without a paid disk. This is appropriate for a portfolio preview, not durable user data: Render Free services have an ephemeral filesystem and can spin down after inactivity, so accounts, favorites, and submitted sightings can reset after a restart or spin-down. For persistent SQLite data, use a paid Render service with a persistent disk mounted at `/var/data` and set `DB_PATH=/var/data/wildlife.db` in the service environment. See [Render persistent disks](https://render.com/docs/disks) and [free service limitations](https://render.com/docs/free).

## Data, secrets, and image attribution

- `wildlife.db`, SQLite WAL/SHM files, `.env`, and `client/.env.local` are local runtime files and are ignored by Git. The repository contains seed data in `src/data/seedAnimals.js` and species profile content in `src/data/animalProfiles.js`; an empty database is initialized and seeded when the server starts.
- Never publish passwords, JWT secrets, real user databases, or private API keys.
- Keep image/source credits and OpenStreetMap attribution visible. Map tile availability depends on the tile provider and user network.
