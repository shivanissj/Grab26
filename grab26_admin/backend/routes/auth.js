import { Router } from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'; import jwt from 'jsonwebtoken'; import crypto from 'crypto'; import { z } from 'zod'; import rateLimit from 'express-rate-limit';
import { Admin, Audit } from '../models/index.js'; import { protect } from '../middleware/auth.js';
const r = Router();
const devAdmin = (email) => ({ name: 'Super Admin', email: email || 'admin@grab26.com', role: 'Super Admin' });
const sign = (a) => jwt.sign({ id: a._id }, process.env.JWT_SECRET, { expiresIn: '15m' });
const hash = (t) => crypto.createHash('sha256').update(t).digest('hex');
const cookie = { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/api/admin/auth' };
const issue = async (a, res, remember) => {
  const rt = crypto.randomBytes(40).toString('hex'); a.refreshHash = hash(rt); await a.save();
  res.cookie('rt', a._id + '.' + rt, { ...cookie, maxAge: (remember ? 30 : 1) * 864e5 });
};
r.post('/login', rateLimit({ windowMs: 15 * 60e3, max: 10 }), async (req, res) => {
  // DB & password verification temporarily bypassed while MongoDB is disconnected:
  if (mongoose.connection.readyState !== 1) {
    return res.json({ token: 'dev-token', admin: devAdmin(req.body?.email) });
  }
  const p = z.object({ email: z.string().email(), password: z.string().min(6), remember: z.boolean().optional() }).safeParse(req.body);
  if (!p.success) return res.status(400).json({ message: 'Invalid input' });
  const a = await Admin.findOne({ email: p.data.email.toLowerCase() });
  const ok = a && a.isActive && await bcrypt.compare(p.data.password, a.passwordHash);
  await Audit.create({ action: 'login', success: !!ok, email: p.data.email, ip: req.ip });
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  a.lastLogin = new Date(); await issue(a, res, p.data.remember);
  res.json({ token: sign(a), admin: { name: a.name, email: a.email, role: a.role } });
});
r.post('/refresh', async (req, res) => {
  // Session verification temporarily bypassed while MongoDB is disconnected:
  if (mongoose.connection.readyState !== 1) {
    return res.json({ token: 'dev-token', admin: devAdmin() });
  }
  const [id, t] = (req.cookies.rt || '').split('.'); const a = id && await Admin.findById(id).catch(() => null);
  if (!a || !t || a.refreshHash !== hash(t)) return res.status(401).json({ message: 'Session expired' });
  await issue(a, res, true); res.json({ token: sign(a), admin: { name: a.name, email: a.email, role: a.role } });
});
r.post('/logout', protect, async (req, res) => {
  if (mongoose.connection.readyState === 1) { req.admin.refreshHash = null; await req.admin.save(); }
  res.clearCookie('rt', cookie); res.json({ ok: true });
});
r.get('/me', protect, (req, res) => res.json({ name: req.admin.name, email: req.admin.email, role: req.admin.role }));
export default r;
