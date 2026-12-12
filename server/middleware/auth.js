import jwt from 'jsonwebtoken';
import { db } from '../repositories/dataLayer.js';

export function signToken(user) {
  const secret = process.env.JWT_SECRET || 'agentathon_2027_dev_jwt_secret_change_in_prod';
  return jwt.sign(
    {
      sub: user._id,
      role: user.role,
      email: user.email,
      teamId: user.teamId || null
    },
    secret,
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
    const secret = process.env.JWT_SECRET || 'agentathon_2027_dev_jwt_secret_change_in_prod';
    const decoded = jwt.verify(token, secret);
    const user = await db.users.findById(decoded.sub);
    if (!user) {
      return res.status(401).json({ error: 'Account no longer exists.' });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session token.' });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required.' });
  }
  next();
}
