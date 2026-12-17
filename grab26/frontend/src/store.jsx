import { createContext, useContext, useEffect, useState } from 'react'; import axios from 'axios';
export const api = axios.create({ baseURL: '/api', withCredentials: true });
const Ctx = createContext(); export const useStore = () => useContext(Ctx);
const load = () => { try { return JSON.parse(localStorage.getItem('g26cart')) || []; } catch { return []; } };
export function Store({ children }) {
  const [user, setUser] = useState(null), [ready, setReady] = useState(false), [cart, setCart] = useState(load), [toast, setToast] = useState('');
  useEffect(() => { api.get('/auth/me').then(r => setUser(r.data.user)).catch(() => {}).finally(() => setReady(true)); }, []);
  useEffect(() => localStorage.setItem('g26cart', JSON.stringify(cart)), [cart]);
  const say = m => { setToast(m); setTimeout(() => setToast(''), 2500); };
  const key = i => i._id + i.color + i.size;
  const add = (p, qty = 1, color, size) => { setCart(c => { const k = p._id + color + size, f = c.find(i => key(i) === k); const q = Math.min((f?.qty || 0) + qty, p.stock);
    return f ? c.map(i => key(i) === k ? { ...i, qty: q } : i) : [...c, { _id: p._id, name: p.name, price: p.price, image: p.images[0]?.url, stock: p.stock, qty, color, size }]; }); say('Added to cart'); };
  const setQty = (i, qty) => setCart(c => c.map(x => key(x) === key(i) ? { ...x, qty: Math.max(1, Math.min(qty, x.stock)) } : x));
  const remove = i => setCart(c => c.filter(x => key(x) !== key(i)));
  const logout = async () => { await api.post('/auth/logout'); setUser(null); };
  return <Ctx.Provider value={{ user, setUser, ready, cart, add, setQty, remove, clear: () => setCart([]), logout, say, count: cart.reduce((a, i) => a + i.qty, 0) }}>
    {children}{toast && <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-burg text-beige-light px-5 py-2.5 rounded-lg text-sm shadow-lg z-50">{toast}</div>}</Ctx.Provider>;
}
