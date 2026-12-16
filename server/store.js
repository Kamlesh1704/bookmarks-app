export function listBookmarks(db) {
  return db.prepare('SELECT id, title, url, created_at FROM bookmarks ORDER BY created_at DESC, id DESC').all();
}

export function createBookmark(db, { title, url }) {
  const info = db.prepare('INSERT INTO bookmarks (title, url) VALUES (?, ?)').run(title, url);
  return db.prepare('SELECT id, title, url, created_at FROM bookmarks WHERE id = ?').get(info.lastInsertRowid);
}

export function deleteBookmark(db, id) {
  return db.prepare('DELETE FROM bookmarks WHERE id = ?').run(id).changes;
}
