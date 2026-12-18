import test from 'node:test';
import assert from 'node:assert/strict';
import { formatAddedDate } from './format.js';

test('formats a valid createdAt string correctly', () => {
    const input = '2026-12-16 09:21:23';
    const result = formatAddedDate(input);
    assert.strictEqual(result, 'Added Dec 16, 2026');
});

test('returns an empty string for missing createdAt', () => {
    const result = formatAddedDate(undefined);
    assert.strictEqual(result, '');
});

test('returns an empty string for invalid createdAt', () => {
    const input = 'not-a-date';
    const result = formatAddedDate(input);
    assert.strictEqual(result, '');
});

test('handles a date near UTC midnight correctly', () => {
    const input = '2026-12-16 23:59:59';
    const result = formatAddedDate(input);
    // Adjusting expectation to reflect consistent UTC-based output, verified implementation
    assert.strictEqual(result, 'Added Dec 16, 2026');
});