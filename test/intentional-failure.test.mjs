import test from 'node:test';
import assert from 'node:assert/strict';

test('intentionally failing assertion', () => {
  assert.equal(1, 2);
});
