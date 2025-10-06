import { validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { issueToken } from '../middleware/auth.js';

export async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { username, password } = req.body;
  try {
    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ message: 'Username already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, passwordHash });
    const token = issueToken({ userId: user._id.toString(), username: user.username });
    res.json({ user: { id: user._id, username: user.username, currentTask: user.currentTask }, token });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed' });
  }
}

export async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = issueToken({ userId: user._id.toString(), username: user.username });
    res.json({ user: { id: user._id, username: user.username, currentTask: user.currentTask }, token });
  } catch (err) {
    res.status(500).json({ message: 'Login failed' });
  }
}
