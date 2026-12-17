require('dotenv').config();
const path = require('path');
const express = require('express'), mongoose = require('mongoose'), helmet = require('helmet'), cors = require('cors'), cookies = require('cookie-parser'), rate = require('express-rate-limit'), sanitize = require('express-mongo-sanitize');
const uploadMod = require('./routes/uploadRoutes.js');
const uploadRoutes = uploadMod.default || uploadMod;
const app = express();
app.use(helmet({ crossOriginResourcePolicy: false }), cors({ origin: process.env.CLIENT_URL, credentials: true }), express.json({ limit: '1mb' }), cookies(), sanitize());
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/api', rate({ windowMs: 15 * 60 * 1000, max: 600 }));
app.use('/api/auth', rate({ windowMs: 15 * 60 * 1000, max: 40 }), require('./routes/auth'));
app.use('/api', require('./routes/catalog'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/me', require('./routes/user'));
app.use('/api/upload', uploadRoutes);
app.use('/api', (q, s) => s.status(404).json({ success: false, message: 'Not found' }));
app.use((e, q, s, n) => { console.error(e); s.status(500).json({ success: false, message: 'Server error' }); });
// MongoDB connection temporarily commented out until collections are created:
// mongoose.connect(process.env.MONGO_URI).then(() => app.listen(process.env.PORT || 5000, () => console.log('Grab26 API running'))).catch(e => { console.error(e.message); process.exit(1); });
app.listen(process.env.PORT || 5000, () => console.log('Grab26 API running (MongoDB disabled)'));