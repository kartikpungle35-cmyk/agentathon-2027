import jwt from 'jsonwebtoken';
import { db } from '../repositories/dataLayer.js';

function getJwtSecret() {
  return process.env.JWT_SECRET || 'agentathon_2027_dev_jwt_secret_change_in_prod';
}

export function signToken(user) {
  return jwt.sign(
    {
      sub: user._id,
      role: user.role,
      email: user.email,
      teamId: user.teamId || null
    },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

export async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authentication required.' });
    }
    const token = authHeader.slice(7).trim();

    let decoded;
    try {
      decoded = jwt.verify(token, getJwtSecret());
    } catch {
      return res.status(401).json({ error: 'Invalid or expired session token.' });
    }

    const user = await db.users.findById(decoded.sub);
    if (!user) {
      return res.status(401).json({ error: 'Account no longer exists.' });
    }
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required.' });
  }
  next();
}
