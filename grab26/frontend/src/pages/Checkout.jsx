import { useEffect, useState } from 'react'; import { useNavigate, Link } from 'react-router-dom'; import { api, useStore } from '../store'; import { Summary } from './Cart';
const blank = { name: '', phone: '', line: '', city: '', state: '', zip: '', country: 'India' };
const loadRzp = () => new Promise(r => { if (window.Razorpay) return r(); const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = r; document.body.appendChild(s); });
export default function Checkout() {
  const { cart, user, clear, say } = useStore(), nav = useNavigate(), [saved, setSaved] = useState([]), [addr, setAddr] = useState({ ...blank, name: user?.name || '', phone: user?.phone || '' }), [delivery, setDelivery] = useState('standard'), [pay, setPay] = useState('razorpay'), [busy, setBusy] = useState(false);
  const pct = +sessionStorage.getItem('g26pct') || 0, coupon = sessionStorage.getItem('g26code');
  useEffect(() => { if (user) api.get('/me/addresses').then(r => { setSaved(r.data.data); if (r.data.data[0]) setAddr(r.data.data[0]); }); }, [user]);
  if (!user) return <div className="py-20 text-center"><p>Please log in to checkout.</p><Link to="/login?next=/checkout" className="btn inline-block mt-4">Log in</Link></div>;
  if (!cart.length) return <div className="py-20 text-center"><p>Your cart is empty.</p></div>;
  const ch = k => e => setAddr({ ...addr, [k]: e.target.value }), done = o => { clear(); sessionStorage.removeItem('g26pct'); nav('/order-success/' + o.orderId); };
  const place = async () => {
    if (!addr.name || !addr.phone || !addr.line || !addr.city || !addr.state || !addr.zip) return say('Please complete the shipping address');
    setBusy(true);
    try {
      if (!addr._id) await api.post('/me/addresses', addr).catch(() => {});
      const { data } = await api.post('/orders', { items: cart.map(i => ({ product: i._id, qty: i.qty, color: i.color, size: i.size })), address: { ...addr, email: user.email }, delivery, paymentMethod: pay, coupon });
      if (pay === 'cod') return done(data.order);
      await loadRzp();
      new window.Razorpay({ key: data.razorpay.key, amount: data.razorpay.amount, currency: 'INR', name: 'Grab26', order_id: data.razorpay.orderId, prefill: { name: addr.name, email: user.email, contact: addr.phone }, theme: { color: '#5D0E1D' },
        handler: async r => { try { await api.post('/orders/verify', r); done(data.order); } catch { say('Payment verification failed'); setBusy(false); } }, modal: { ondismiss: () => setBusy(false) } }).open();
    } catch (e) { say(e.response?.data?.message || 'Could not place order'); setBusy(false); }
  };
  return <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-[1fr_340px] gap-6"><div className="space-y-5">
    <section className="card p-5"><h2 className="font-semibold mb-3">1. Shipping Address</h2>
      {saved.length > 0 && <div className="flex gap-2 flex-wrap mb-3">{saved.map(a => <button key={a._id} onClick={() => setAddr(a)} className={addr._id === a._id ? 'btn !py-1.5' : 'btn-o !py-1.5'}>{a.line.slice(0, 18)}…</button>)}<button className="btn-o !py-1.5" onClick={() => setAddr(blank)}>+ New</button></div>}
      <div className="grid sm:grid-cols-2 gap-3">{[['name', 'Full name'], ['phone', 'Phone'], ['line', 'Address'], ['city', 'City'], ['state', 'State'], ['zip', 'Postal code'], ['country', 'Country']].map(([k, l]) => <input key={k} className="inp" placeholder={l} value={addr[k] || ''} onChange={ch(k)} />)}</div></section>
    <section className="card p-5"><h2 className="font-semibold mb-3">2. Delivery</h2>{[['standard', 'Standard (3–5 days) — free above ₹999'], ['express', 'Express (1–2 days) — ₹149']].map(([k, l]) => <label key={k} className="flex gap-2 py-1 text-sm"><input type="radio" checked={delivery === k} onChange={() => setDelivery(k)} />{l}</label>)}</section>
    <section className="card p-5"><h2 className="font-semibold mb-3">3. Payment</h2>{[['razorpay', 'Pay online (Razorpay)'], ['cod', 'Cash on Delivery']].map(([k, l]) => <label key={k} className="flex gap-2 py-1 text-sm"><input type="radio" checked={pay === k} onChange={() => setPay(k)} />{l}</label>)}</section></div>
    <div className="card p-5 h-fit space-y-4"><h2 className="font-semibold">4. Order Review</h2>{cart.map(i => <p key={i._id + i.color + i.size} className="text-sm flex justify-between"><span>{i.name} × {i.qty}</span><span>₹{i.price * i.qty}</span></p>)}
      <Summary cart={cart} pct={pct} delivery={delivery} /><button className="btn w-full" disabled={busy} onClick={place}>{busy ? 'Processing…' : pay === 'cod' ? 'Place Order' : 'Pay Now'}</button></div></div>;
}
