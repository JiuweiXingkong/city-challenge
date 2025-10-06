import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, config.jwtSecret);
    req.user = payload; // { userId, username, isAdmin }
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

export function issueToken({ userId, username }) {
  const adminSet = new Set(
    config.adminUsersCsv
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  );
  const isAdmin = adminSet.has(username);
  return jwt.sign({ userId, username, isAdmin }, config.jwtSecret, { expiresIn: '7d' });
}

export function requireAdmin(req, res, next) {
  if (!req.user?.isAdmin) return res.status(403).json({ message: 'Forbidden' });
  next();
}
