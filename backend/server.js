// Tasty Bites API. Uses only Node built-ins, so no npm install is needed.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { menu } from '../react-app/src/data/menu.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(HERE, '../react-app/dist');
const DATA = join(HERE, 'data');
const PORT = process.env.PORT || 4000;
const ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10000) throw new Error('Request too large');
  }
  return JSON.parse(raw);
}

// Saves are queued so two requests cannot overwrite each other.
let queue = Promise.resolve();
function save(file, record) {
  const job = queue.then(async () => {
    await mkdir(DATA, { recursive: true });
    const path = join(DATA, file);
    let list = [];
    try {
      list = JSON.parse(await readFile(path, 'utf8'));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    const saved = { id: list.length + 1, ...record, createdAt: new Date().toISOString() };
    await writeFile(path, JSON.stringify([...list, saved], null, 2));
    return saved;
  });
  queue = job.catch(() => {});
  return job;
}

const text = (value) => (typeof value === 'string' ? value.trim() : '');

async function reservation(body, res) {
  const name = text(body.name);
  const email = text(body.email);
  const date = text(body.date);
  const guests = Number(body.guests);
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isInteger(guests) || guests < 1 || guests > 12) {
    return send(res, 400, { error: 'Please check your details.' });
  }
  const saved = await save('reservations.json', { name, email, date, guests, notes: text(body.notes) });
  return send(res, 201, { id: saved.id });
}

async function order(body, res) {
  const lines = Array.isArray(body.items) ? body.items : [];
  const items = [];
  for (const line of lines) {
    const dish = menu.find((d) => d.id === line?.id);
    if (!dish || !Number.isInteger(line.qty) || line.qty < 1 || line.qty > 50) {
      return send(res, 400, { error: 'Invalid order.' });
    }
    items.push({ id: dish.id, name: dish.name, qty: line.qty, price: dish.price });
  }
  if (items.length === 0) return send(res, 400, { error: 'Your order is empty.' });
  // Total is calculated here, never trusted from the browser.
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);
  const saved = await save('orders.json', { items, total });
  return send(res, 201, { id: saved.id, total });
}

async function serveFile(pathname, res) {
  const file = resolve(DIST, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(DIST + sep)) return send(res, 404, { error: 'Not found' });
  try {
    const content = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(content);
  } catch {
    send(res, 404, { error: 'Not found' });
  }
}

createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', ORIGIN);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && pathname === '/api/health') return send(res, 200, { ok: true });
    if (req.method === 'GET' && pathname === '/api/menu') return send(res, 200, menu);
    if (req.method === 'POST' && (pathname === '/api/reservations' || pathname === '/api/orders')) {
      let body;
      try {
        body = await readBody(req);
      } catch {
        return send(res, 400, { error: 'Invalid request.' });
      }
      const handler = pathname === '/api/orders' ? order : reservation;
      return await handler(body || {}, res);
    }
    if (req.method === 'GET') return await serveFile(pathname, res);
    return send(res, 404, { error: 'Not found' });
  } catch (error) {
    console.error(error);
    return send(res, 500, { error: 'Server error' });
  }
}).listen(PORT, () => console.log('Tasty Bites running on http://localhost:' + PORT));
