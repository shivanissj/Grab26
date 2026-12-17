# Grab26 Admin
1. `cp .env.example backend/.env` and set MONGO_URI (same DB as the Grab26 website), JWT_SECRET.
2. `cd backend && npm i && npm run seed -- admin@grab26.com 'StrongPass#1' && npm start`
3. `cd frontend && npm i && npm run dev` → http://localhost:5173
Models use `strict:false` on shared collections (vendors, products, orders…), so existing website data is reused untouched.
Orders are expected to carry: orderId, customerName, vendorName, total, paymentStatus, status, commissionAmount (snapshot).
