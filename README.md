# Bookmarks

A small full-stack app for saving links. Express + SQLite on the server, React + Vite on the client.

## Run it

```bash
npm ci
npm run dev        # API on :3001, UI on :5173
```

## Checks

```bash
npm run lint
npm test           # API tests against an in-memory SQLite database
npm run build      # builds the client into dist/
```

## Layout

- `server/`: Express app (`app.js`), SQL queries (`store.js`), database and migrations (`db.js`, `migrations/`)
- `client/`: React UI
- Schema changes go in a new numbered file in `server/migrations/`; they are applied at startup.
