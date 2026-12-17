import { Router } from 'express';
import mongoose from 'mongoose';
import { Vendor, Product, Customer, Order, Ticket, Return, Refund, Payout, Notification, Commission, Audit } from '../models/index.js';
import { protect, allow } from '../middleware/auth.js';
const r = Router(); r.use(protect);
const dbReady = () => mongoose.connection.readyState === 1;
const range = (q) => { const d = { today: 1, '7d': 7, '30d': 30 }[q.range] || 30; return { $gte: new Date(Date.now() - d * 864e5) }; };
const sum = async (M, match, f) => (await M.aggregate([{ $match: match }, { $group: { _id: null, t: { $sum: '$' + f } } }]))[0]?.t || 0;

r.get('/dashboard/overview', async (req, res) => {
  if (!dbReady()) {
    return res.json({
      cards: { vendors: 0, activeVendors: 0, products: 0, pendingProducts: 0, orders: 0, customers: 0, sales: 0, commission: 0, pendingPay: 0, openTickets: 0 },
      salesSeries: [],
      statusDist: []
    });
  }
  const createdAt = range(req.query), paid = { createdAt, paymentStatus: 'paid' };
  const [vendors, activeVendors, products, pendingProducts, orders, customers, sales, commission, openTickets, pendingPay] = await Promise.all([
    Vendor.countDocuments(), Vendor.countDocuments({ status: 'Active' }), Product.countDocuments(), Product.countDocuments({ status: 'Pending' }),
    Order.countDocuments({ createdAt }), Customer.countDocuments(), sum(Order, paid, 'total'), sum(Order, paid, 'commissionAmount'),
    Ticket.countDocuments({ status: { $in: ['Open', 'In Progress'] } }), sum(Payout, { status: 'Pending' }, 'netPayable')]);
  const salesSeries = await Order.aggregate([{ $match: paid }, { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, sales: { $sum: '$total' }, commission: { $sum: '$commissionAmount' } } }, { $sort: { _id: 1 } }]);
  const statusDist = await Order.aggregate([{ $match: { createdAt } }, { $group: { _id: '$status', value: { $sum: 1 } } }]);
  res.json({ cards: { vendors, activeVendors, products, pendingProducts, orders, customers, sales, commission, pendingPay, openTickets }, salesSeries, statusDist });
});

// Generic list/status modules: search, filter, sort, pagination, audit-logged status changes
const mods = {
  vendors: { M: Vendor, search: ['companyName', 'name', 'email'], roles: ['Admin'] },
  products: { M: Product, search: ['name', 'vendorName'], roles: ['Admin'] },
  orders: { M: Order, search: ['orderId', 'customerName'], roles: ['Admin'] },
  tickets: { M: Ticket, search: ['subject', 'email'], roles: ['Admin', 'Support Admin'] },
  returns: { M: Return, search: ['orderId', 'customerName'], roles: ['Admin', 'Support Admin'] },
  refunds: { M: Refund, search: ['orderId'], roles: ['Admin', 'Finance Admin'] },
  'vendor-payments': { M: Payout, search: ['vendorName', 'reference'], roles: ['Admin', 'Finance Admin'] },
  notifications: { M: Notification, search: ['title'], roles: ['Admin'] }
};
const mask = (v) => { const o = v.toObject ? v.toObject() : v; ['pan', 'aadhaar'].forEach((k) => { if (o[k]) o[k] = String(o[k]).replace(/.(?=.{4})/g, '•'); }); delete o.passwordHash; return o; };
for (const [name, c] of Object.entries(mods)) {
  r.get('/' + name, async (req, res) => {
    if (!dbReady()) return res.json({ items: [], total: 0, pages: 0 });
    const { page = 1, limit = 10, q, status, sort = '-createdAt' } = req.query, f = {};
    if (status) f.status = status;
    if (q) f.$or = c.search.map((k) => ({ [k]: new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') }));
    const [items, total] = await Promise.all([c.M.find(f).sort(sort).skip((page - 1) * limit).limit(+limit), c.M.countDocuments(f)]);
    res.json({ items: items.map(mask), total, pages: Math.ceil(total / limit) });
  });
  r.get('/' + name + '/:id', async (req, res) => {
    if (!dbReady()) return res.status(404).json({ message: 'Database not connected yet' });
    const d = await c.M.findById(req.params.id); d ? res.json(mask(d)) : res.status(404).json({ message: 'Not found' });
  });
  r.patch('/' + name + '/:id/status', allow(...c.roles), async (req, res) => {
    if (!dbReady()) return res.status(503).json({ message: 'Database not connected yet' });
    const { status, reason } = req.body; if (!status) return res.status(400).json({ message: 'status required' });
    if (/reject|suspend/i.test(status) && !reason) return res.status(400).json({ message: 'Reason required' });
    if (name === 'vendor-payments' && status === 'Completed' && !req.body.reference) return res.status(400).json({ message: 'Verified payment reference required' });
    const d = await c.M.findByIdAndUpdate(req.params.id, { status, ...(reason && { statusReason: reason }), ...(req.body.reference && { reference: req.body.reference }), $push: { statusHistory: { status, by: req.admin.email, at: new Date() } } }, { new: true });
    await Audit.create({ action: name + '.status', target: req.params.id, status, reason, by: req.admin.email });
    req.app.get('io').emit('update', { module: name, id: req.params.id, status }); res.json(mask(d));
  });
}
r.get('/commissions', async (_q, res) => {
  if (!dbReady()) return res.json({ default: 10, vendors: [] });
  return res.json({ default: (await Commission.findOne({ vendor: null }))?.rate ?? 10, vendors: await Commission.find({ vendor: { $ne: null } }) });
});
r.patch('/commissions/settings', allow('Finance Admin'), async (req, res) => {
  if (!dbReady()) return res.status(503).json({ message: 'Database not connected yet' });
  const rate = Number(req.body.rate); if (!(rate >= 0 && rate <= 100)) return res.status(400).json({ message: 'Rate must be 0-100' });
  const v = req.body.vendor || null; await Commission.findOneAndUpdate({ vendor: v }, { rate, vendor: v }, { upsert: true });
  await Audit.create({ action: 'commission.update', rate, vendor: v, by: req.admin.email }); res.json({ ok: true }); // applies to future orders only
});
r.get('/reports/sales', async (req, res) => {
  if (!dbReady()) return req.query.csv ? res.type('text/csv').send('vendor,orders,gross,commission\n') : res.json([]);
  const rows = await Order.aggregate([{ $match: { createdAt: range(req.query), paymentStatus: 'paid' } }, { $group: { _id: '$vendorName', orders: { $sum: 1 }, gross: { $sum: '$total' }, commission: { $sum: '$commissionAmount' } } }, { $sort: { gross: -1 } }]);
  if (req.query.csv) { res.type('text/csv').send('vendor,orders,gross,commission\n' + rows.map((x) => [x._id, x.orders, x.gross, x.commission].join(',')).join('\n')); } else res.json(rows);
});
export default r;
