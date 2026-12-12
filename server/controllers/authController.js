import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { db } from '../repositories/dataLayer.js';
import { signToken } from '../middleware/auth.js';
import {
  ALLOWED_DOMAINS,
  isNonEmptyString,
  isValidEmail,
  sanitizeMembers
} from '../middleware/validate.js';

async function generateUniqueTeamCode() {
  for (let i = 0; i < 8; i += 1) {
    const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    const code = `AGT-2027-${suffix}`;
    const existing = await db.teams.findByCode(code);
    if (!existing) return code;
  }
  return `AGT-2027-${Date.now().toString().slice(-5)}`;
}

function publicUser(user) {
  if (!user) return null;
  const { passwordHash: _ignored, ...safe } = user;
  return safe;
}

export async function registerTeam(req, res, next) {
  try {
    const settings = await db.settings.get();
    if (!settings.registrationOpen) {
      return res.status(403).json({ error: 'Team registration is currently closed.' });
    }

    const {
      teamName,
      institution,
      domainInterest,
      leaderName,
      leaderEmail,
      leaderPhone,
      password,
      members
    } = req.body || {};

    if (!isNonEmptyString(teamName, 2)) {
      return res.status(400).json({ error: 'Team name must be at least 2 characters.' });
    }
    if (!isNonEmptyString(institution, 2)) {
      return res.status(400).json({ error: 'Institution or organization name is required.' });
    }
    if (!ALLOWED_DOMAINS.includes(domainInterest)) {
      return res.status(400).json({ error: 'Please select a valid target domain.' });
    }
    if (!isNonEmptyString(leaderName, 2)) {
      return res.status(400).json({ error: 'Team lead full name is required.' });
    }
    if (!isValidEmail(leaderEmail)) {
      return res.status(400).json({ error: 'Valid team lead email is required.' });
    }
    if (!isNonEmptyString(leaderPhone, 7)) {
      return res.status(400).json({ error: 'Valid phone number is required.' });
    }
    if (!isNonEmptyString(password, 8)) {
      return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    }

    const cleanMembers = sanitizeMembers(members);
    for (const member of cleanMembers) {
      if (!member.fullName || !isValidEmail(member.email)) {
        return res.status(400).json({
          error: 'Each additional team member must include a name and valid email.'
        });
      }
    }

    const existingUser = await db.users.findByEmail(leaderEmail);
    if (existingUser) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const existingTeam = await db.teams.findByName(teamName);
    if (existingTeam) {
      return res.status(409).json({ error: 'A team with this name is already registered.' });
    }

    const teamCode = await generateUniqueTeamCode();
    const team = await db.teams.create({
      teamCode,
      teamName: teamName.trim(),
      institution: institution.trim(),
      domainInterest,
      leader: {
        fullName: leaderName.trim(),
        email: leaderEmail.trim().toLowerCase(),
        phone: leaderPhone.trim(),
        role: 'Team Lead'
      },
      members: cleanMembers,
      status: 'registered'
    });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await db.users.create({
      fullName: leaderName.trim(),
      email: leaderEmail.trim().toLowerCase(),
      passwordHash,
      role: 'participant',
      teamId: team._id
    });

    const token = signToken(user);
    return res.status(201).json({ token, user: publicUser(user), team });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const rawEmail = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!isValidEmail(rawEmail) || !isNonEmptyString(password, 1)) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await db.users.findByEmail(rawEmail);
    if (!user) {
      const memberTeam = await db.teams.findByMemberEmail(rawEmail);
      if (memberTeam) {
        return res.status(401).json({
          error:
            "This email is registered as a team member. Please sign in with your Team Lead's email address."
        });
      }
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const team = user.teamId ? await db.teams.findById(user.teamId) : null;
    const submission = team ? await db.submissions.findByTeamId(team._id) : null;
    const token = signToken(user);
    return res.json({ token, user: publicUser(user), team, submission });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res, next) {
  try {
    const team = req.user.teamId ? await db.teams.findById(req.user.teamId) : null;
    const submission = team ? await db.submissions.findByTeamId(team._id) : null;
    return res.json({
      user: publicUser(req.user),
      team,
      submission
    });
  } catch (err) {
    next(err);
  }
}
