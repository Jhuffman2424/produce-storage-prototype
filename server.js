import express from 'express';
import cors from 'cors';
import storageRouter from './routes/storage.js';

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'produce-storage-backend', time: new Date().toISOString() });
});

// Business routes
app.use('/api', storageRouter);

// Fallback
app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
