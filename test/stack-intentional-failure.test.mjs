import test from 'node:test';
import assert from 'node:assert/strict';

test('stack layer 2: intentionally failing assertion', () => {
  assert.equal(1, 2);
});
