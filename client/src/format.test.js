import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatAddedDate } from './format.js';

test('formatAddedDate: valid SQLite format', () => {
  assert.equal(
    formatAddedDate('2026-12-16 09:21:23', 'en-US'),
    'Added Dec 16, 2026'
  );
});

test('formatAddedDate: valid ISO with Z', () => {
  assert.equal(
    formatAddedDate('2026-12-16T09:21:23Z', 'en-US'),
    'Added Dec 16, 2026'
  );
});

test('formatAddedDate: valid ISO with offset', () => {
  assert.equal(
    formatAddedDate('2026-12-16T09:21:23+02:00', 'en-US'),
    'Added Dec 16, 2026'
  );
});

test('formatAddedDate: undefined input', () => {
  assert.equal(formatAddedDate(undefined, 'en-US'), '');
});

test('formatAddedDate: null input', () => {
  assert.equal(formatAddedDate(null, 'en-US'), '');
});

test('formatAddedDate: empty string input', () => {
  assert.equal(formatAddedDate('', 'en-US'), '');
});

test('formatAddedDate: invalid date string', () => {
  assert.equal(formatAddedDate('abc', 'en-US'), '');
});

test('formatAddedDate: placeholder date', () => {
  assert.equal(
    formatAddedDate('0000-00-00 00:00:00', 'en-US'),
    ''
  );
});

test('formatAddedDate: future date', () => {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 2);
  const futureDateString = futureDate.toISOString();
  assert.equal(formatAddedDate(futureDateString, 'en-US'), '');
});

test('formatAddedDate: UTC midnight edge case', () => {
  assert.equal(
    formatAddedDate('2026-12-16T23:59:59Z', 'en-US'),
    'Added Dec 16, 2026'
  );
  assert.equal(
    formatAddedDate('2026-12-16T00:00:00Z', 'en-US'),
    'Added Dec 16, 2026'
  );
});