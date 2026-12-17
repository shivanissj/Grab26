const m = require('mongoose'); const S = m.Schema, ID = S.Types.ObjectId;
const User = m.model('User', new S({
  name: { type: String, required: true, trim: true }, phone: String,
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['customer', 'vendor', 'admin'], default: 'customer' },
  wishlist: [{ type: ID, ref: 'Product' }],
  addresses: [{ name: String, phone: String, line: String, city: String, state: String, zip: String, country: { type: String, default: 'India' } }],
}, { timestamps: true }));
const Category = m.model('Category', new S({ name: String, slug: { type: String, unique: true }, image: String }, { timestamps: true }));
const pS = new S({
  name: { type: String, required: true }, slug: { type: String, unique: true }, description: String, brand: String,
  category: { type: ID, ref: 'Category', index: true }, price: { type: Number, required: true, min: 0 }, originalPrice: Number,
  images: [{ url: String, publicId: String }], stock: { type: Number, default: 0, min: 0 },
  colors: [String], sizes: [String], rating: { type: Number, default: 0 }, numReviews: { type: Number, default: 0 },
  sold: { type: Number, default: 0 }, featured: Boolean, bestSeller: Boolean, vendor: { type: ID, ref: 'User' },
}, { timestamps: true });
pS.index({ name: 'text', brand: 'text', description: 'text' });
const Product = m.model('Product', pS);
const Coupon = m.model('Coupon', new S({ code: { type: String, unique: true, uppercase: true }, percent: Number, minAmount: { type: Number, default: 0 }, active: { type: Boolean, default: true } }, { timestamps: true }));
const Order = m.model('Order', new S({
  orderId: { type: String, unique: true }, user: { type: ID, ref: 'User', index: true },
  items: [{ product: { type: ID, ref: 'Product' }, name: String, image: String, price: Number, qty: Number, color: String, size: String }],
  address: Object, subtotal: Number, discount: Number, shipping: Number, total: Number, coupon: String,
  delivery: { type: String, enum: ['standard', 'express'] }, paymentMethod: { type: String, enum: ['razorpay', 'cod'] },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  status: { type: String, enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Returned'], default: 'Pending' },
  razorpayOrderId: String, razorpayPaymentId: String,
}, { timestamps: true }));
module.exports = { User, Category, Product, Coupon, Order };
