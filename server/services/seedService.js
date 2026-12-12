import bcrypt from 'bcryptjs';
import { db } from '../repositories/dataLayer.js';

let seededKey = '';

export async function ensureSeedData() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@agentathon.org').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'AgentathonAdmin!2027';
  const currentKey = `${adminEmail}:${adminPassword}`;

  if (seededKey === currentKey) {
    return;
  }

  // Ensure singleton settings document exists
  await db.settings.get();

  // Ensure default/configured admin account exists and stays in sync with ADMIN_PASSWORD
  const existingAdmin = await db.users.findByEmail(adminEmail);
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await db.users.create({
      fullName: 'AGENTATHON Coordinator',
      email: adminEmail,
      passwordHash,
      role: 'admin',
      teamId: null
    });
    console.log(`[SEED] Created admin account: ${adminEmail}`);
  } else if (existingAdmin.role === 'admin') {
    const passwordMatches = await bcrypt.compare(adminPassword, existingAdmin.passwordHash);
    if (!passwordMatches) {
      const nextHash = await bcrypt.hash(adminPassword, 10);
      await db.users.updatePasswordById(existingAdmin._id, nextHash);
      console.log(`[SEED] Synced updated ADMIN_PASSWORD for: ${adminEmail}`);
    }
  }

  // Ensure at least one neutral official announcement exists on fresh start
  const allAnnouncements = await db.announcements.listAll();
  if (allAnnouncements.length === 0) {
    await db.announcements.create({
      title: 'AGENTATHON 2027 Portal Live',
      body: 'Team registrations and Round 1 architecture proposals are open. Round 1 online evaluation is scheduled around 15 January 2027, followed by the tentative one-day offline finale between 26 and 28 January 2027. Any unconfirmed event logistics are marked as Awaiting Confirmation and will be updated here once finalized.',
      category: 'general',
      pinned: true,
      published: true,
      authorId: 'system'
    });
    console.log('[SEED] Created initial official announcement.');
  }

  seededKey = currentKey;
}
