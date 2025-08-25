import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();
const seedPath = path.join(__dirname, '..', 'data', 'seed.json');

let DB = JSON.parse(fs.readFileSync(seedPath, 'utf-8'));

// Utils
const daysTo = (dateStr) => Math.ceil((new Date(dateStr) - new Date()) / 86400000);

// GET /api/storage (list)
router.get('/storage', (req, res) => {
  res.json({ items: DB.items });
});

// GET /api/storage/:id
router.get('/storage/:id', (req, res) => {
  const item = DB.items.find(i => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'not found' });
  res.json({ item });
});

// GET /api/storage/filter
router.get('/storage/filter', (req, res) => {
  const { query = '', category = '', storage = '' } = req.query;
  const q = String(query).toLowerCase();
  const out = DB.items.filter(i => {
    const qok = !q || i.name.toLowerCase().includes(q) || i.storageType.toLowerCase().includes(q);
    const cok = !category || i.category === category;
    const sok = !storage || i.storageType === storage;
    return qok && cok && sok;
  });
  res.json({ items: out });
});

// POST /api/storage/output
router.post('/storage/output', (req, res) => {
  const { id, amount, destination } = req.body || {};
  if (!id || !amount || !destination) return res.status(400).json({ error: 'id, amount, destination required' });
  const item = DB.items.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: 'not found' });
  if (amount <= 0) return res.status(400).json({ error: 'amount must be > 0' });
  if (amount > item.quantity) return res.status(400).json({ error: 'amount exceeds available quantity' });
  item.quantity -= amount;
  const today = new Date().toISOString().slice(0,10);
  item.outputs.push({ date: today, amount, destination });
  item.history.push({ date: today, delta: -amount, note: `record output → ${destination}` });
  res.status(201).json({ item });
});

// PUT /api/storage/:id (update fields)
router.put('/storage/:id', (req, res) => {
  const { id } = req.params;
  const idx = DB.items.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  const allowed = ['name','category','storageType','temperatureC','status','quantity','unit','expiresOn'];
  for (const k of allowed) {
    if (k in req.body) DB.items[idx][k] = req.body[k];
  }
  const item = DB.items[idx];
  const today = new Date().toISOString().slice(0,10);
  DB.items[idx].history.push({ date: today, delta: 0, note: 'fields updated' });
  res.json({ item });
});

// GET /api/storage/trends
router.get('/storage/trends', (_req, res) => {
  const labels = DB.items.map(i => i.name);
  const data = DB.items.map(i => i.quantity);
  res.json({ labels, data });
});

// GET /api/alerts
router.get('/alerts', (_req, res) => {
  const alerts = DB.items.filter(i => daysTo(i.expiresOn) <= 14).map(i => ({
    id: i.id, name: i.name, expiresInDays: daysTo(i.expiresOn)
  }));
  res.json({ alerts });
});

export default router;
