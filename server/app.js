import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBookmark, deleteBookmark, listBookmarks } from './store.js';

const DIST_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');

export function createApp(db) {
  const app = express();
  app.use(express.json());

  app.get('/api/bookmarks', (req, res) => {
    res.json(listBookmarks(db));
  });

  app.post('/api/bookmarks', (req, res) => {
    const { title, url } = req.body ?? {};
    if (typeof title !== 'string' || !title.trim()) {
      res.status(400).json({ error: 'title is required' });
      return;
    }
    if (typeof url !== 'string' || !url.trim()) {
      res.status(400).json({ error: 'url is required' });
      return;
    }
    res.status(201).json(createBookmark(db, { title: title.trim(), url: url.trim() }));
  });

  app.delete('/api/bookmarks/:id', (req, res) => {
    deleteBookmark(db, Number(req.params.id));
    res.status(204).end();
  });

  app.use('/api', (req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  if (fs.existsSync(DIST_DIR)) {
    app.use(express.static(DIST_DIR));
    app.use((req, res) => res.sendFile(path.join(DIST_DIR, 'index.html')));
  }

  return app;
}
