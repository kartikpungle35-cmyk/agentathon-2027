import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { connectDB, getDbError, isMongoConnected, isStrictProduction } from './config/db.js';
import { ensureSeedData } from './services/seedService.js';
import authRoutes from './routes/authRoutes.js';
import teamRoutes from './routes/teamRoutes.js';
import submissionRoutes from './routes/submissionRoutes.js';
import publicRoutes from './routes/publicRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
  })
);
app.use(
  cors({
    origin: true,
    credentials: true
  })
);
app.use(express.json({ limit: '1mb' }));

// Health check runs non-blocking DB status verification
app.get('/api/health', async (_req, res) => {
  await connectDB();
  const connected = isMongoConnected();
  const strict = isStrictProduction();

  if (connected) {
    try {
      await ensureSeedData();
    } catch (err) {
      console.warn('[HEALTH] Seed check skipped:', err.message);
    }
  }

  res.status(strict && !connected ? 503 : 200).json({
    ok: connected || !strict,
    service: 'agentathon-api',
    dbMode: connected ? 'mongodb' : strict ? 'unconfigured' : 'local-fallback',
    ...(strict && !connected ? { error: getDbError() } : {}),
    timestamp: new Date().toISOString()
  });
});

// Ensure MongoDB (in Vercel/strict mode) or local JSON store + seed data is ready before handling API routes
app.use('/api', async (_req, res, next) => {
  try {
    const status = await connectDB();
    if (status.mode === 'unconfigured' || (isStrictProduction() && !isMongoConnected())) {
      return res.status(503).json({
        error:
          'Database not configured or temporarily disconnected. Verify MONGODB_URI in Vercel Environment Variables (and allow 0.0.0.0/0 in MongoDB Atlas Network Access), then retry.',
        details: status.error || getDbError()
      });
    }
    await ensureSeedData();
    next();
  } catch (err) {
    next(err);
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);

app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error.'
  });
});

export default app;
