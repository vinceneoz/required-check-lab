const assert = require('node:assert/strict');
const { test } = require('node:test');
const volumes = require('../sample.json');

test('Simulated October total is 123 units', () => {
  const total = volumes.reduce((sum, volume) => sum + volume, 0);
  assert.equal(total, 123, 'October total should be 123 units');
});
