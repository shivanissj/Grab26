const r = require('express').Router(), mongoose = require('mongoose'), { Product, Category, Coupon } = require('../models'), { protect, allow } = require('../middleware/auth');
const dbReady = () => mongoose.connection.readyState === 1;
r.get('/categories', async (q, s) => s.json({ success: true, data: dbReady() ? await Category.find().sort('name') : [] }));
r.get('/products', async (q, s) => {
  if (!dbReady()) return s.json({ success: true, data: [], total: 0, pages: 0, page: 1 });
  const { q: term, category, brand, minPrice, maxPrice, rating, discount, inStock, sort, featured, bestSeller, page = 1, limit = 12 } = q.query;
  const f = {};
  if (term) { const rx = new RegExp(String(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'); const cats = await Category.find({ name: rx }).select('_id'); f.$or = [{ name: rx }, { brand: rx }, { description: rx }, { category: { $in: cats.map(c => c._id) } }]; }
  if (category) { const c = await Category.findOne({ slug: String(category) }); f.category = c ? c._id : null; }
  if (brand) f.brand = { $in: String(brand).split(',') };
  if (minPrice || maxPrice) f.price = { ...(minPrice && { $gte: +minPrice }), ...(maxPrice && { $lte: +maxPrice }) };
  if (rating) f.rating = { $gte: +rating };
  if (inStock === 'true') f.stock = { $gt: 0 };
  if (featured === 'true') f.featured = true; if (bestSeller === 'true') f.bestSeller = true;
  if (discount) f.$expr = { $gte: [{ $multiply: [{ $divide: [{ $subtract: ['$originalPrice', '$price'] }, { $max: ['$originalPrice', 1] }] }, 100] }, +discount] };
  const sorts = { 'price-asc': { price: 1 }, 'price-desc': { price: -1 }, newest: { createdAt: -1 }, selling: { sold: -1 }, rating: { rating: -1 }, popular: { numReviews: -1 } };
  const L = Math.min(+limit || 12, 48), P = Math.max(+page || 1, 1);
  const [data, total] = await Promise.all([Product.find(f).populate('category', 'name slug').sort(sorts[sort] || { createdAt: -1 }).skip((P - 1) * L).limit(L), Product.countDocuments(f)]);
  s.json({ success: true, data, total, pages: Math.ceil(total / L), page: P });
});
r.get('/brands', async (q, s) => s.json({ success: true, data: dbReady() ? await require('../models').Product.distinct('brand') : [] }));
r.get('/products/:id', async (q, s) => {
  if (!dbReady()) return s.status(404).json({ success: false, message: 'Database not connected yet' });
  const p = await Product.findOne(/^[a-f\d]{24}$/i.test(q.params.id) ? { _id: q.params.id } : { slug: q.params.id }).populate('category', 'name slug');
  if (!p) return s.status(404).json({ success: false, message: 'Product not found' });
  const related = await Product.find({ category: p.category?._id, _id: { $ne: p._id } }).limit(4);
  s.json({ success: true, data: p, related });
});
r.post('/products', protect, allow('admin', 'vendor'), async (q, s) => {
  const b = q.body; b.slug = (b.name + '-' + Date.now()).toLowerCase().replace(/[^a-z0-9]+/g, '-'); b.vendor = q.user._id;
  s.status(201).json({ success: true, data: await Product.create(b) });
});
r.put('/products/:id', protect, allow('admin', 'vendor'), async (q, s) => {
  const f = { _id: q.params.id }; if (q.user.role === 'vendor') f.vendor = q.user._id;
  const p = await Product.findOneAndUpdate(f, q.body, { new: true, runValidators: true }); p ? s.json({ success: true, data: p }) : s.status(404).json({ success: false, message: 'Not found' });
});
r.delete('/products/:id', protect, allow('admin', 'vendor'), async (q, s) => {
  const f = { _id: q.params.id }; if (q.user.role === 'vendor') f.vendor = q.user._id;
  await Product.findOneAndDelete(f); s.json({ success: true });
});
r.post('/coupons/validate', async (q, s) => {
  const c = await Coupon.findOne({ code: String(q.body.code || '').toUpperCase(), active: true });
  if (!c) return s.status(404).json({ success: false, message: 'Invalid coupon code' });
  if (q.body.subtotal < c.minAmount) return s.status(400).json({ success: false, message: `Minimum order ₹${c.minAmount} required` });
  s.json({ success: true, percent: c.percent });
});
module.exports = r;
