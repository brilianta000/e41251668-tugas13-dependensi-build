const test = require('node:test');
const assert = require('node:assert/strict');
const { getHealthPayload } = require('../src/app');

test('should return service health payload when health is requested', () => {
  const result = getHealthPayload();

  assert.deepEqual(result, {
    status: 'ok',
    service: 'dependency-build-app'
  });
});
