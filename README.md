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
