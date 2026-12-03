'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../server');

function withServer(fn) {
  return new Promise((resolve, reject) => {
    const s = createServer().listen(0, async () => {
      try { await fn(`http://127.0.0.1:${s.address().port}`); resolve(); }
      catch (e) { reject(e); } finally { s.close(); }
    });
  });
}

test('health check', () => withServer(async (base) => {
  const r = await fetch(`${base}/healthz`);
  assert.strictEqual(r.status, 200);
}));

test('create and list disputes', () => withServer(async (base) => {
  const r = await fetch(`${base}/api/disputes`, { method: 'POST',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Test', priority: 'low' }) });
  assert.strictEqual(r.status, 201);
  const list = await (await fetch(`${base}/api/disputes`)).json();
  assert.ok(list.some(d => d.title === 'Test'));
}));

test('rejects empty title', () => withServer(async (base) => {
  const r = await fetch(`${base}/api/disputes`, { method: 'POST',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: '' }) });
  assert.strictEqual(r.status, 400);
}));
