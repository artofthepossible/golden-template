'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC = path.join(__dirname, 'public');
const STATUSES = ['new', 'in-review', 'resolved'];
const PRIORITIES = ['low', 'medium', 'high'];
const disputes = [
  { id: 1, title: 'Duplicate card charge', priority: 'high', status: 'new' },
  { id: 2, title: 'ATM did not dispense cash', priority: 'medium', status: 'in-review' },
];

function send(res, code, body, type = 'application/json') {
  res.writeHead(code, { 'Content-Type': type });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 10_000) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}

function createServer() {
  return http.createServer(async (req, res) => {
    if (req.url === '/healthz') return send(res, 200, { ok: true });
    if (req.url === '/api/disputes' && req.method === 'GET') return send(res, 200, disputes);
    if (req.url === '/api/disputes' && req.method === 'POST') {
      try {
        const b = await readBody(req);
        const title = String(b.title || '').trim();
        const priority = PRIORITIES.includes(b.priority) ? b.priority : 'medium';
        if (!title || title.length > 120) return send(res, 400, { error: 'title required (max 120 chars)' });
        const d = { id: disputes.length + 1, title, priority, status: 'new' };
        disputes.push(d);
        return send(res, 201, d);
      } catch { return send(res, 400, { error: 'invalid JSON' }); }
    }
    const file = req.url === '/' ? 'index.html' : path.basename(req.url);
    const full = path.join(PUBLIC, file);
    if (full.startsWith(PUBLIC) && fs.existsSync(full)) {
      return send(res, 200, fs.readFileSync(full), file.endsWith('.html') ? 'text/html' : 'text/plain');
    }
    send(res, 404, { error: 'not found' });
  });
}

if (require.main === module) {
  const port = process.env.PORT || 8080;
  createServer().listen(port, () => console.log(`listening on ${port}`));
}
module.exports = { createServer, STATUSES };
