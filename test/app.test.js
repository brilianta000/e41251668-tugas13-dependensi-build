const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, getRootPayload, getHealthPayload } = require('../src/app');

test('should return root payload with service metadata', () => {
  const result = getRootPayload();

  assert.deepEqual(result, {
    message: 'Aplikasi Standar Pengelolaan Dependensi dan Build berjalan normal',
    service: 'e41251668-tugas13-dependensi-build',
    version: '1.0.0'
  });
});

test('should return service health payload when health is requested', () => {
  const result = getHealthPayload();

  assert.deepEqual(result, {
    status: 'ok',
    service: 'e41251668-tugas13-dependensi-build'
  });
});

test('should serve HTTP 200 JSON on / and /health endpoints', async () => {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const srv = app.listen(0, () => resolve(srv));
  });

  try {
    const { port } = server.address();
    const rootRes = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(rootRes.status, 200);
    const rootJson = await rootRes.json();
    assert.equal(rootJson.version, '1.0.0');

    const healthRes = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.status, 'ok');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
