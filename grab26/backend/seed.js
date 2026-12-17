require('dotenv').config(); const m = require('mongoose'), bcrypt = require('bcryptjs'); const { User, Category, Product, Coupon } = require('./models');
const img = s => ({ url: `https://picsum.photos/seed/${s}/600/600` });
const cats = ['Electronics', 'Fashion', 'Home & Living', 'Beauty & Care', 'Sports', 'Kids & Toys', 'Accessories'];
const items = [['Premium Wireless Noise Cancelling Headphones', 'SonicPro', 0, 7999, 4999, 4.8, ['Burgundy', 'Beige', 'Black'], []], ['Smart Watch Series 10', 'TimeX', 0, 15999, 12999, 4.6, ['Black', 'Silver'], []],
['Elegant Leather Handbag', 'Maison', 1, 4999, 3999, 4.5, ['Burgundy', 'Tan'], []], ['Stylish Running Sneakers', 'Stride', 1, 3999, 2999, 4.4, ['Red', 'White'], ['7', '8', '9', '10']], ['Luxury Sunglasses', 'Aura', 6, 2999, 1999, 4.6, ['Black', 'Brown'], []],
['Ceramic Vase Set', 'Casa', 2, 2499, 1499, 4.3, [], []], ['Velvet Cushion Cover', 'Casa', 2, 999, 599, 4.2, ['Burgundy'], []], ['Rose Face Serum', 'Glow', 3, 1299, 899, 4.7, [], []], ['Yoga Mat Pro', 'FlexFit', 4, 1999, 1299, 4.5, [], []],
['Wooden Building Blocks', 'PlayWell', 5, 1499, 999, 4.6, [], []], ['Silk Scarf', 'Maison', 6, 1799, 1199, 4.1, ['Beige'], []], ['Bluetooth Speaker', 'SonicPro', 0, 3499, 2499, 4.4, ['Black'], []]];
(async () => {
  await m.connect(process.env.MONGO_URI); await Promise.all([Category.deleteMany(), Product.deleteMany(), Coupon.deleteMany()]);
  const c = await Category.insertMany(cats.map(n => ({ name: n, slug: n.toLowerCase().replace(/[^a-z]+/g, '-'), image: `https://picsum.photos/seed/c${n}/300/300` })));
  await Product.insertMany(items.map(([name, brand, ci, op, price, rating, colors, sizes], i) => ({ name, brand, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), description: `${name} by ${brand}. Premium quality, built to last.`, category: c[ci]._id, price, originalPrice: op, images: [img(name), img(name + '2'), img(name + '3')], stock: 25, colors, sizes, rating, numReviews: 50 + i * 37, sold: i * 11, featured: i < 8, bestSeller: i % 3 === 0 })));
  await Coupon.create({ code: 'GRAB10', percent: 10, minAmount: 500 });
  if (!(await User.findOne({ role: 'admin' }))) await User.create({ name: 'Admin', email: 'admin@grab26.com', password: await bcrypt.hash('Admin@123', 12), role: 'admin' });
  console.log('Seeded. Admin: admin@grab26.com / Admin@123'); process.exit();
})();
