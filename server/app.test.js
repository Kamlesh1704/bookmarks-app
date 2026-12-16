import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app.js';
import { openDb } from './db.js';

describe('bookmarks API', () => {
  let server;
  let base;

  before(async () => {
    server = createApp(openDb(':memory:')).listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    base = `http://localhost:${server.address().port}`;
  });

  after(() => {
    server.close();
  });

  const post = (body) =>
    fetch(`${base}/api/bookmarks`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

  it('starts empty', async () => {
    const res = await fetch(`${base}/api/bookmarks`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), []);
  });

  it('creates a bookmark and trims the input', async () => {
    const res = await post({ title: '  Node docs ', url: ' https://nodejs.org ' });
    assert.equal(res.status, 201);
    const created = await res.json();
    assert.equal(created.title, 'Node docs');
    assert.equal(created.url, 'https://nodejs.org');
    assert.ok(created.id);
  });

  it('rejects a missing title', async () => {
    const res = await post({ url: 'https://example.com' });
    assert.equal(res.status, 400);
  });

  it('rejects a missing url', async () => {
    const res = await post({ title: 'No url' });
    assert.equal(res.status, 400);
  });

  it('lists the newest bookmark first', async () => {
    await post({ title: 'Older', url: 'https://older.example' });
    await post({ title: 'Newer', url: 'https://newer.example' });
    const list = await (await fetch(`${base}/api/bookmarks`)).json();
    assert.equal(list[0].title, 'Newer');
  });

  it('deletes a bookmark', async () => {
    const created = await (await post({ title: 'Temp', url: 'https://temp.example' })).json();
    const res = await fetch(`${base}/api/bookmarks/${created.id}`, { method: 'DELETE' });
    assert.equal(res.status, 204);
    const list = await (await fetch(`${base}/api/bookmarks`)).json();
    assert.ok(!list.some((b) => b.id === created.id));
  });
});
