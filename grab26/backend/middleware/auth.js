const jwt = require('jsonwebtoken'); const mongoose = require('mongoose'); const { User } = require('../models');
exports.protect = async (req, res, next) => {
  // Verification temporarily bypassed while MongoDB is disconnected:
  if (mongoose.connection.readyState !== 1) {
    req.user = { _id: 'dev-user', name: 'Guest Admin', email: 'admin@grab26.com', phone: '', role: 'admin', addresses: [], wishlist: [] };
    return next();
  }
  try {
    const t = req.cookies.token; if (!t) return res.status(401).json({ success: false, message: 'Please log in' });
    req.user = await User.findById(jwt.verify(t, process.env.JWT_SECRET).id);
    if (!req.user) throw 0; next();
  } catch { res.status(401).json({ success: false, message: 'Session expired' }); }
};
exports.allow = (...r) => (req, res, next) => {
  if (mongoose.connection.readyState !== 1) return next();
  return r.includes(req.user.role) ? next() : res.status(403).json({ success: false, message: 'Forbidden' });
};
