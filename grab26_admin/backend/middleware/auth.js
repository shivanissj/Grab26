import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { Admin } from '../models/index.js';

export const protect = async (req, res, next) => {
  // Verification temporarily bypassed while MongoDB is disconnected:
  if (mongoose.connection.readyState !== 1) {
    req.admin = { _id: 'dev-admin', name: 'Super Admin', email: 'admin@grab26.com', role: 'Super Admin', isActive: true };
    return next();
  }
  try {
    const t = (req.headers.authorization || '').replace('Bearer ', '');
    const { id } = jwt.verify(t, process.env.JWT_SECRET);
    const a = await Admin.findById(id);
    if (!a || !a.isActive) return res.status(401).json({ message: 'Unauthorized' });
    req.admin = a; next();
  } catch { res.status(401).json({ message: 'Unauthorized' }); }
};
export const allow = (...roles) => (req, res, next) => {
  if (mongoose.connection.readyState !== 1) return next();
  return req.admin.role === 'Super Admin' || roles.includes(req.admin.role) ? next() : res.status(403).json({ message: 'Forbidden' });
};
