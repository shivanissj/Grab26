const r = require('express').Router(), mongoose = require('mongoose'), crypto = require('crypto'), Razorpay = require('razorpay');
const { Product, Coupon, Order } = require('../models'), { protect, allow } = require('../middleware/auth'), email = require('../services/email');
const dbReady = () => mongoose.connection.readyState === 1;
const rzp = () => new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
async function reserve(o) { for (const i of o.items) await Product.updateOne({ _id: i.product }, { $inc: { stock: -i.qty, sold: i.qty } }); }
// Server recalculates every price: client totals are never trusted.
r.post('/', protect, async (q, s) => {
  try {
    const { items, address, delivery = 'standard', paymentMethod, coupon } = q.body;
    if (!items?.length || !address?.line) return s.status(400).json({ success: false, message: 'Cart and address required' });
    const lines = []; let subtotal = 0;
    for (const it of items) {
      const p = await Product.findById(it.product); const qty = Math.max(1, +it.qty | 0);
      if (!p) return s.status(400).json({ success: false, message: 'A product no longer exists' });
      if (p.stock < qty) return s.status(400).json({ success: false, message: `Only ${p.stock} left of ${p.name}` });
      subtotal += p.price * qty; lines.push({ product: p._id, name: p.name, image: p.images[0]?.url, price: p.price, qty, color: it.color, size: it.size });
    }
    let discount = 0; if (coupon) { const c = await Coupon.findOne({ code: coupon.toUpperCase(), active: true }); if (c && subtotal >= c.minAmount) discount = Math.round(subtotal * c.percent / 100); }
    const shipping = delivery === 'express' ? 149 : subtotal - discount >= 999 ? 0 : 49, total = subtotal - discount + shipping;
    const order = await Order.create({ orderId: 'GRB' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10), user: q.user._id, items: lines, address, subtotal, discount, shipping, total, coupon, delivery, paymentMethod });
    if (paymentMethod === 'cod') { await reserve(order); email.orderConfirmation(q.user.email, order); return s.status(201).json({ success: true, order }); }
    const ro = await rzp().orders.create({ amount: total * 100, currency: 'INR', receipt: order.orderId });
    order.razorpayOrderId = ro.id; await order.save();
    s.status(201).json({ success: true, order, razorpay: { orderId: ro.id, amount: ro.amount, key: process.env.RAZORPAY_KEY_ID } });
  } catch (e) { console.error(e); s.status(500).json({ success: false, message: 'Could not place order' }); }
});
r.post('/verify', protect, async (q, s) => {
  const { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sig } = q.body;
  const o = await Order.findOne({ razorpayOrderId: oid, user: q.user._id }); if (!o) return s.status(404).json({ success: false, message: 'Order not found' });
  const exp = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(oid + '|' + pid).digest('hex');
  if (exp !== sig) { o.paymentStatus = 'failed'; await o.save(); return s.status(400).json({ success: false, message: 'Payment verification failed' }); }
  if (o.paymentStatus !== 'paid') { o.paymentStatus = 'paid'; o.razorpayPaymentId = pid; o.status = 'Processing'; await o.save(); await reserve(o); email.orderConfirmation(q.user.email, o); }
  s.json({ success: true, order: o });
});
r.get('/my-orders', protect, async (q, s) => s.json({ success: true, data: dbReady() ? await Order.find({ user: q.user._id }).sort('-createdAt') : [] }));
r.get('/admin/all', protect, allow('admin'), async (q, s) => s.json({ success: true, data: dbReady() ? await Order.find().sort('-createdAt').limit(100).populate('user', 'name email') : [] }));
r.get('/:id', protect, async (q, s) => {
  const o = await Order.findOne({ orderId: q.params.id, ...(q.user.role === 'admin' ? {} : { user: q.user._id }) });
  o ? s.json({ success: true, data: o }) : s.status(404).json({ success: false, message: 'Order not found' });
});
r.put('/:id/status', protect, allow('admin'), async (q, s) => {
  const o = await Order.findOneAndUpdate({ orderId: q.params.id }, { status: q.body.status }, { new: true, runValidators: true }); s.json({ success: true, data: o });
});
module.exports = r;
