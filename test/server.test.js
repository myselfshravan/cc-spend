const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { createServer, isLocalHost } = require('../src/server');

function get(port, urlPath, host) {
  return new Promise((resolve, reject) => {
    const req = http.get({ host: '127.0.0.1', port, path: urlPath, headers: { host } }, res => {
      let body = '';
      res.on('data', c => (body += c));
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });
    req.on('error', reject);
  });
}

test('isLocalHost accepts loopback names and rejects everything else', () => {
  for (const h of ['localhost', 'localhost:3456', '127.0.0.1:8080', '[::1]:3456', 'LOCALHOST']) {
    assert.strictEqual(isLocalHost(h), true, h);
  }
  for (const h of ['evil.example', 'evil.example:3456', '127.0.0.1.evil.example', 'localhost.evil.example', '', undefined]) {
    assert.strictEqual(isLocalHost(h), false, String(h));
  }
});

test('server refuses DNS-rebound requests and serves localhost', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cc-spend-server-'));
  fs.mkdirSync(path.join(dir, 'projects'));
  const server = createServer({ dirs: [dir] }).listen(0, '127.0.0.1');
  await new Promise(r => server.once('listening', r));
  const { port } = server.address();
  try {
    const rebound = await get(port, '/api/data', `attacker.example:${port}`);
    assert.strictEqual(rebound.status, 403);

    const local = await get(port, '/api/data', `localhost:${port}`);
    assert.strictEqual(local.status, 200);
    const report = JSON.parse(local.body);
    assert.ok(Array.isArray(report.sessions));
  } finally {
    server.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
