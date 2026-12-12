import { db } from '../repositories/dataLayer.js';
import {
  ALLOWED_DOMAINS,
  isNonEmptyString,
  isValidEmail,
  sanitizeMembers
} from '../middleware/validate.js';

export async function getMyTeam(req, res, next) {
  try {
    if (!req.user.teamId) {
      return res.status(404).json({ error: 'No team linked to this account.' });
    }
    const team = await db.teams.findById(req.user.teamId);
    if (!team) {
      return res.status(404).json({ error: 'Team not found.' });
    }
    return res.json({ team });
  } catch (err) {
    next(err);
  }
}

export async function updateMyTeam(req, res, next) {
  try {
    if (!req.user.teamId) {
      return res.status(404).json({ error: 'No team linked to this account.' });
    }
    const existing = await db.teams.findById(req.user.teamId);
    if (!existing) {
      return res.status(404).json({ error: 'Team not found.' });
    }

    const { institution, domainInterest, leaderPhone, members } = req.body || {};
    const patch = {};

    if (institution !== undefined) {
      if (!isNonEmptyString(institution, 2)) {
        return res.status(400).json({ error: 'Institution name must be at least 2 characters.' });
      }
      patch.institution = institution.trim();
    }

    if (domainInterest !== undefined) {
      if (!ALLOWED_DOMAINS.includes(domainInterest)) {
        return res.status(400).json({ error: 'Invalid domain selected.' });
      }
      patch.domainInterest = domainInterest;
    }

    if (leaderPhone !== undefined) {
      if (!isNonEmptyString(leaderPhone, 7)) {
        return res.status(400).json({ error: 'Valid contact phone is required.' });
      }
      patch.leader = { ...existing.leader, phone: leaderPhone.trim() };
    }

    if (members !== undefined) {
      const cleanMembers = sanitizeMembers(members);
      for (const m of cleanMembers) {
        if (!m.fullName || !isValidEmail(m.email)) {
          return res.status(400).json({ error: 'Each member requires a full name and valid email.' });
        }
      }
      patch.members = cleanMembers;
    }

    const updated = await db.teams.updateById(existing._id, patch);
    return res.json({ team: updated });
  } catch (err) {
    next(err);
  }
}
