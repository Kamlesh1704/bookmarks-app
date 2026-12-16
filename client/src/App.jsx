import { useEffect, useState } from 'react';
import { addBookmark, fetchBookmarks, removeBookmark } from './api.js';

export default function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    fetchBookmarks().then(setBookmarks);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const created = await addBookmark({ title, url });
    setBookmarks((prev) => [created, ...prev]);
    setTitle('');
    setUrl('');
  }

  async function handleRemove(id) {
    await removeBookmark(id);
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  }

  function formatDate(dateString) {
    try {
      const date = new Date(dateString + 'Z'); // Treat as UTC
      return date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '';
    }
  }

  return (
    <main className="container">
      <h1>Bookmarks</h1>
      <form className="add-form" onSubmit={handleSubmit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
        <button type="submit">Add</button>
      </form>
      <ul className="list">
        {bookmarks.map((b) => (
          <li key={b.id}>
            <a href={b.url} target="_blank" rel="noreferrer">
              {b.title}
            </a>
            {b.created_at && (
              <p className="date">Added {formatDate(b.created_at)}</p>
            )}
            <button type="button" onClick={() => handleRemove(b.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      {bookmarks.length === 0 && <p className="empty">No bookmarks yet.</p>}
    </main>
  );
}