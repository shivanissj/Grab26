# Grab26 – Burgundy & Beige E-commerce (MERN)

## Run locally
1. **MongoDB**: create a free Atlas cluster → Database Access user → Network Access (allow your IP) → copy the connection string.
2. `cd backend && cp .env.example .env` (fill values) `&& npm i && npm run seed && npm run dev`
3. `cd frontend && npm i && npm run dev` → http://localhost:5173
- Admin login after seeding: `admin@grab26.com` / `Admin@123` (change it). Test coupon: `GRAB10`.

## Services
- **Razorpay**: dashboard → Test Mode → API Keys → put key id/secret in `.env`. Test card 4111 1111 1111 1111.
- **SendGrid**: create API key (Mail Send), verify a Single Sender, set `SENDGRID_API_KEY` and `EMAIL_FROM`. Without a key, emails are logged and skipped.

## What is implemented
Auth (bcrypt + httpOnly JWT cookie, roles), real MongoDB search/filter/sort/pagination (URL-synced), product page with variants and stock checks, cart (localStorage) with server-validated coupons, checkout with **server-side price recalculation**, Razorpay order creation + HMAC signature verification, COD, stock reduction, order emails, wishlist, addresses, order history, admin/vendor product CRUD API, Helmet, rate limiting, Mongo sanitization.

## Not yet built
Cloudinary upload endpoints, admin/vendor dashboard UI + Recharts analytics, reviews/Q&A, password reset and email verification, newsletter, support tickets, notifications, shipped/delivered emails, webhook. Order status and admin APIs exist (`PUT /api/orders/:id/status`, `GET /api/orders/admin/all`).
