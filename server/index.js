import fs from 'node:fs';
import path from 'node:path';
import { createApp } from './app.js';
import { openDb } from './db.js';

const dbFile = process.env.DB_FILE ?? 'data/bookmarks.db';
fs.mkdirSync(path.dirname(dbFile), { recursive: true });

const app = createApp(openDb(dbFile));
const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => {
  console.log(`bookmarks-app listening on http://localhost:${port}`);
});
