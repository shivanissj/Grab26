import 'dotenv/config'; import mongoose from 'mongoose'; import bcrypt from 'bcryptjs'; import { Admin } from './models/index.js';
await mongoose.connect(process.env.MONGO_URI);
const [email, pw] = [process.argv[2], process.argv[3]]; if (!email || !pw) throw new Error('Usage: npm run seed -- email password');
await Admin.create({ name: 'Super Admin', email, passwordHash: await bcrypt.hash(pw, 12), role: 'Super Admin' }); console.log('Created'); process.exit();
