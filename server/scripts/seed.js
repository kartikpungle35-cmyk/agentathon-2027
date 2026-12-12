import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from '../config/db.js';
import { ensureSeedData } from '../services/seedService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function run() {
  await connectDB();
  await ensureSeedData();
  console.log('[SEED] Database initialization complete.');
  process.exit(0);
}

run().catch((err) => {
  console.error('[SEED] Failed:', err);
  process.exit(1);
});
