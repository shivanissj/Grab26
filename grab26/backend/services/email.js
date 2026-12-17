const sg = require('@sendgrid/mail'); if (process.env.SENDGRID_API_KEY) sg.setApiKey(process.env.SENDGRID_API_KEY);
const wrap = (t, body) => `<div style="font-family:Arial;background:#FFF8F0;padding:24px"><div style="max-width:560px;margin:auto;background:#fff;border:1px solid #E8D9CF;border-radius:12px"><div style="background:#650F20;color:#F5E8DA;padding:18px;font-size:22px;font-weight:bold">Grab26</div><div style="padding:24px;color:#292020"><h2 style="color:#650F20">${t}</h2>${body}</div></div></div>`;
async function send(to, subject, title, body) {
  if (!process.env.SENDGRID_API_KEY) return console.log('[email skipped]', subject, to);
  try { await sg.send({ to, from: process.env.EMAIL_FROM, subject, html: wrap(title, body) }); } catch (e) { console.error('Email failed:', e.message); }
}
exports.welcome = u => send(u.email, 'Welcome to Grab26', `Welcome, ${u.name}!`, '<p>Your account is ready. Happy shopping.</p>');
exports.orderConfirmation = (email, o) => send(email, `Order ${o.orderId} confirmed`, 'Thanks for your order',
  `<p>Order <b>${o.orderId}</b> · Total <b>₹${o.total}</b> · ${o.paymentMethod === 'cod' ? 'Cash on Delivery' : o.paymentStatus}</p>` + o.items.map(i => `<p>${i.name} × ${i.qty}</p>`).join(''));
