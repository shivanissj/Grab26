import 'dotenv/config'; import express from 'express'; import http from 'http'; import cors from 'cors'; import cookieParser from 'cookie-parser'; import mongoose from 'mongoose'; import { Server } from 'socket.io';
import auth from './routes/auth.js'; import admin from './routes/admin.js';
const app = express(), srv = http.createServer(app), origin = process.env.CLIENT_URL;
const io = new Server(srv, { cors: { origin, credentials: true } }); app.set('io', io);
app.use(cors({ origin, credentials: true }), express.json(), cookieParser());
app.use('/api/admin/auth', auth); app.use('/api/admin', admin);
app.use((e, _q, res, _n) => res.status(500).json({ message: e.message }));
// MongoDB connection temporarily commented out until collections are created:
// await mongoose.connect(process.env.MONGO_URI);
srv.listen(process.env.PORT || 5001, () => console.log(`Grab26 admin API running on ${process.env.PORT || 5001} (MongoDB disabled)`));
