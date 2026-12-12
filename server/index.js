import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';

import app from './app.js';
import { connectDB } from './config/db.js';
import { ensureSeedData } from './services/seedService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const PORT = Number(process.env.PORT) || 5000;

// Serve production React build locally when present
const clientDist = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(path.join(clientDist, 'index.html'))) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return res.sendFile(path.join(clientDist, 'index.html'));
  });
}

async function start() {
  const status = await connectDB();
  if (status.mode !== 'unconfigured') {
    await ensureSeedData();
  }
  app.listen(PORT, () => {
    console.log(`[SERVER] AGENTATHON running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('[FATAL] Failed to start server:', err);
  process.exit(1);
});
