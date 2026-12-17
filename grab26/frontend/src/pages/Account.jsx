import { useEffect, useState } from 'react'; import { Link, Navigate, useParams, useNavigate } from 'react-router-dom'; import { api, useStore } from '../store'; import ProductCard from '../components/ProductCard';
const tabs = [['', 'My Profile'], ['orders', 'My Orders'], ['wishlist', 'Wishlist'], ['addresses', 'Addresses']];
export default function Account() {
  const { tab = '' } = useParams(), { user, ready, logout } = useStore(), nav = useNavigate(), [d, setD] = useState(null);
  useEffect(() => { setD(null); const u = { orders: '/orders/my-orders', wishlist: '/me/wishlist', addresses: '/me/addresses' }[tab]; if (u && user) api.get(u).then(r => setD(r.data.data)); }, [tab, user]);
  if (!ready) return null; if (!user) return <Navigate to="/login" />;
  const rm = async id => { await api.delete('/me/wishlist/' + id); setD(d.filter(p => p._id !== id)); };
  const rmA = async id => { const r = await api.delete('/me/addresses/' + id); setD(r.data.data); };
  return <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-[200px_1fr] gap-6">
    <aside className="card p-3 h-fit flex md:block overflow-x-auto gap-1">{tabs.map(([k, l]) => <Link key={k} to={'/account' + (k && '/' + k)} className={`block px-3 py-2 rounded-lg text-sm whitespace-nowrap ${k === tab ? 'bg-burg text-beige-light' : 'hover:bg-beige-light'}`}>{l}</Link>)}
      {user.role === 'admin' && <Link to="/account/orders" className="hidden" />}<button className="px-3 py-2 text-sm text-left" onClick={async () => { await logout(); nav('/'); }}>Logout</button></aside>
    <div className="card p-5">
      {tab === '' && <div className="space-y-1 text-sm"><h1 className="font-serif text-2xl text-burg mb-3">My Profile</h1><p><b>Name:</b> {user.name}</p><p><b>Email:</b> {user.email}</p><p><b>Phone:</b> {user.phone || '—'}</p><p><b>Role:</b> {user.role}</p></div>}
      {tab === 'orders' && <div className="space-y-3"><h1 className="font-serif text-2xl text-burg">My Orders</h1>{!d ? 'Loading…' : d.length === 0 ? <p className="text-muted">No orders yet.</p> : d.map(o => <div key={o._id} className="border border-line rounded-xl p-4 text-sm flex flex-wrap justify-between gap-2">
        <div><b>#{o.orderId}</b><p className="text-muted">{new Date(o.createdAt).toLocaleDateString()} · {o.items.map(i => i.name).join(', ').slice(0, 60)}</p></div>
        <div className="text-right"><b>₹{o.total}</b><p><span className="bg-beige-light px-2 py-0.5 rounded text-xs">{o.status}</span> <span className="text-xs text-muted">{o.paymentMethod === 'cod' ? 'COD' : o.paymentStatus}</span></p></div></div>)}</div>}
      {tab === 'wishlist' && <div><h1 className="font-serif text-2xl text-burg mb-3">Wishlist</h1>{!d ? 'Loading…' : d.length === 0 ? <p className="text-muted">Nothing saved yet.</p> : <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">{d.map(p => <div key={p._id}><ProductCard p={p} /><button className="text-xs underline text-muted mt-1" onClick={() => rm(p._id)}>Remove</button></div>)}</div>}</div>}
      {tab === 'addresses' && <div className="space-y-3"><h1 className="font-serif text-2xl text-burg">Addresses</h1>{!d ? 'Loading…' : d.length === 0 ? <p className="text-muted">Addresses you use at checkout are saved here.</p> : d.map(a => <div key={a._id} className="border border-line rounded-xl p-3 text-sm flex justify-between"><span>{a.name}, {a.line}, {a.city}, {a.state} {a.zip}</span><button className="underline text-muted" onClick={() => rmA(a._id)}>Delete</button></div>)}</div>}
    </div></div>;
}
