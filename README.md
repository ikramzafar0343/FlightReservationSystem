# Flight Reservation System (Avion)

Premium travel booking landing page built with React, Vite, and Tailwind CSS.

## Project structure

```
Frontend/          # React + Vite application
render.yaml        # Render deployment blueprint
```

## Local development

```bash
cd Frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Production build

```bash
cd Frontend
npm run build
npm run preview
```

## Deploy on Render

1. Push this repository to GitHub.
2. In [Render](https://render.com), go to **New → Blueprint**.
3. Connect the repository: `ikramzafar0343/FlightReservationSystem`.
4. Render reads `render.yaml` and creates a **Static Site** service.
5. Click **Apply** — Render runs `npm ci` and `npm run build` in `Frontend/`, then publishes `Frontend/dist`.

Alternatively: **New → Static Site**, set:

| Setting | Value |
|---------|--------|
| Build Command | `cd Frontend && npm ci && npm run build` |
| Publish Directory | `Frontend/dist` |

## Tech stack

- React 19 + Vite 8
- Tailwind CSS v4
- Framer Motion
- React Icons
