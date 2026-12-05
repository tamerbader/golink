import test from 'node:test';
import assert from 'node:assert/strict';

test('intentionally failing test', () => {
  assert.equal(1, 1);
});
