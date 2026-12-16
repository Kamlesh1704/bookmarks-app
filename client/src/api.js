export async function fetchBookmarks() {
  const res = await fetch('/api/bookmarks');
  return res.json();
}

export async function addBookmark(input) {
  const res = await fetch('/api/bookmarks', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  });
  return res.json();
}

export async function removeBookmark(id) {
  await fetch(`/api/bookmarks/${id}`, { method: 'DELETE' });
}
