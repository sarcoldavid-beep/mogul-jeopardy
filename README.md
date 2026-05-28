# Mogul Jeopardy

Real-time local party trivia game (Jeopardy / Mogul Money style) with:

- **Host display** (`/host`) — TV/laptop board
- **Admin phone** (`/admin`) — producer controls
- **Player phones** (`/player`) — buzzers + final wagers

## Stack

- Next.js
- Tailwind CSS
- Socket.IO (custom Node server)

## Run locally

```bash
npm install
npm run dev
```

Open:

- Admin: http://localhost:3000/admin
- Host: http://localhost:3000/host
- Player: http://localhost:3000/player

For phones on the same Wi‑Fi, use your computer's LAN IP instead of `localhost` (e.g. `http://192.168.1.x:3000/admin`).

## Edit questions

All game content lives in one file:

`data/gameData.ts`

## Production

```bash
npm run build
npm start
```

## Deploy on Render

1. Push this repo to GitHub (already at `kyria56/mogul-jeopardy`).
2. Go to [render.com](https://render.com) → **New +** → **Blueprint** (or **Web Service**).
3. Connect GitHub and select `mogul-jeopardy`.
4. If using **Blueprint**, Render reads `render.yaml` automatically.
5. If using **Web Service** manually:
   - **Build Command:** `npm install --include=dev && npm run build`
   - **Start Command:** `npm start`
   - **Instance type:** Free (or paid for always-on)
6. Deploy. When live, open:
   - `https://YOUR-SERVICE.onrender.com/admin`
   - `https://YOUR-SERVICE.onrender.com/host`
   - `https://YOUR-SERVICE.onrender.com/player`

Phones and laptops use the same Render URL (not `localhost`).
