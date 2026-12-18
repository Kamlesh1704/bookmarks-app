import { useEffect, useState } from 'react';
import { addBookmark, fetchBookmarks, removeBookmark } from './api.js';
import { formatAddedDate } from './format.js';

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

  return (
    <main className="container">
      <h1>Bookmarks</h1>
      <form className="add-form" onSubmit={handleSubmit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
        <button type="submit">Add</button>
      </form>
      <ul className="list">
        {bookmarks.map((b) => {
          const addedDate = formatAddedDate(b.created_at);
          const isoDate = b.created_at.includes(' ') ? new Date(b.created_at.replace(' ', 'T') + 'Z').toISOString() : new Date(b.created_at).toISOString();
          return (
            <li key={b.id}>
              <a href={b.url} target="_blank" rel="noreferrer">
                {b.title}
              </a>
              {addedDate && (
                <time dateTime={isoDate} title={b.created_at}>
                  {addedDate}
                </time>
              )}
              <button type="button" onClick={() => handleRemove(b.id)}>
                Delete
              </button>
            </li>
          );
        })}
      </ul>
      {bookmarks.length === 0 && <p className="empty">No bookmarks yet.</p>}
    </main>
  );
}