import mongoose from 'mongoose';

let connectPromise = null;
let localFallbackActive = false;
let lastDbError = '';
let disconnectHookAttached = false;

export function isStrictProduction() {
  return process.env.VERCEL === '1' || process.env.STRICT_DB === 'true';
}

export function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

export function getDbError() {
  return lastDbError;
}

export async function connectDB() {
  if (isMongoConnected()) {
    return { mode: 'mongodb' };
  }

  const strict = isStrictProduction();
  if (!strict && localFallbackActive) {
    return { mode: 'local-fallback' };
  }

  const uri = (process.env.MONGODB_URI || '').trim();
  if (!uri) {
    lastDbError = 'MONGODB_URI environment variable is not set.';
    if (strict) {
      return { mode: 'unconfigured', error: lastDbError };
    }
    localFallbackActive = true;
    console.log('[DB] No MONGODB_URI configured. Using local JSON persistence (server/data/local-db.json).');
    return { mode: 'local-fallback' };
  }

  if (!disconnectHookAttached) {
    disconnectHookAttached = true;
    mongoose.connection.on('disconnected', () => {
      connectPromise = null;
    });
  }

  if (!connectPromise) {
    connectPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: strict ? 5000 : 1500,
        bufferCommands: false
      })
      .then(() => {
        connectPromise = null;
        lastDbError = '';
        localFallbackActive = false;
        console.log('[DB] Connected to MongoDB.');
        return { mode: 'mongodb' };
      })
      .catch((err) => {
        connectPromise = null;
        lastDbError = err.message || 'MongoDB connection failed.';
        if (strict) {
          console.error(`[DB] Strict MongoDB connection failed: ${lastDbError}`);
          return { mode: 'unconfigured', error: lastDbError };
        }
        localFallbackActive = true;
        console.warn(`[DB] MongoDB unavailable (${lastDbError}). Using local JSON persistence.`);
        return { mode: 'local-fallback' };
      });
  }

  return connectPromise;
}
