import { useEffect, useState } from 'react'; import { Routes, Route, Navigate, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Store, IndianRupee, LifeBuoy, Package, ShoppingCart, Percent, Wallet, Undo2, Bell, BarChart3, Settings, LogOut, Menu, X } from 'lucide-react';
import axios from 'axios'; import { api, setToken } from './api'; import Login from './pages/Login'; import Dashboard from './pages/Dashboard'; import DataPage from './pages/DataPage'; import Commissions from './pages/Commissions'; import Reports from './pages/Reports';
const S = (a) => ['Pending', 'Active', 'Rejected', 'Suspended'];
const nav = [
  ['/', 'Dashboard', LayoutDashboard], ['/vendors', 'Vendor Management', Store], ['/revenue', 'Revenue', IndianRupee], ['/tickets', 'Tickets & Support', LifeBuoy],
  ['/products', 'Product Management', Package], ['/orders', 'Order Management', ShoppingCart], ['/commissions', 'Commission Management', Percent], ['/vendor-payments', 'Vendor Payments', Wallet],
  ['/returns', 'Returns & Refunds', Undo2], ['/notifications', 'Notifications', Bell], ['/reports', 'Reports & Analytics', BarChart3], ['/settings', 'Admin Settings', Settings]];
const cfg = {
  vendors: { cols: ['companyName', 'name', 'email', 'phone', 'rating', 'status'], actions: ['Active', 'Rejected', 'Suspended'] },
  products: { cols: ['name', 'vendorName', 'category', 'price', 'stock', 'status'], actions: ['Approved', 'Rejected', 'Disabled'] },
  orders: { cols: ['orderId', 'customerName', 'vendorName', 'total', 'paymentStatus', 'status'], actions: ['Processing', 'Ready to Ship', 'Shipped', 'Delivered', 'Cancelled'] },
  tickets: { cols: ['subject', 'email', 'category', 'priority', 'status'], actions: ['In Progress', 'Waiting for Response', 'Resolved', 'Closed'] },
  returns: { cols: ['orderId', 'customerName', 'reason', 'status'], actions: ['Approved', 'Rejected', 'Item Received', 'Inspection Completed', 'Refund Pending'] },
  refunds: { cols: ['orderId', 'amount', 'status'], actions: ['Processing', 'Refunded'] },
  'vendor-payments': { cols: ['vendorName', 'netPayable', 'reference', 'status'], actions: ['Processing', 'Completed', 'Failed', 'On Hold'] },
  notifications: { cols: ['title', 'type', 'status'], actions: ['Read'] }
};
export default function App() {
  const [admin, setAdmin] = useState(null), [ready, setReady] = useState(false), [open, setOpen] = useState(false), nv = useNavigate();
  useEffect(() => { axios.post('/api/admin/auth/refresh', {}, { withCredentials: true }).then(({ data }) => { setToken(data.token); setAdmin(data.admin); }).catch(() => {}).finally(() => setReady(true)); }, []);
  if (!ready) return <div className="p-10 text-mute">Loading…</div>;
  if (!admin) return <Routes><Route path="*" element={<Login onLogin={(a) => { setAdmin(a); nv('/'); }} />} /></Routes>;
  const logout = async () => { await api.post('/auth/logout').catch(() => {}); setToken(null); setAdmin(null); nv('/login'); };
  return (
    <div className="min-h-screen flex">
      <aside className={`fixed lg:static z-30 inset-y-0 left-0 w-64 bg-dark text-white flex flex-col transition-transform ${open ? '' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 font-serif text-2xl flex justify-between">Grab26<button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
        <nav className="flex-1 overflow-y-auto px-3 space-y-1">{nav.map(([to, l, I]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `flex gap-3 items-center px-3 py-2.5 rounded-lg text-sm ${isActive ? 'bg-bur' : 'hover:bg-white/10'}`}><I size={18} />{l}</NavLink>)}</nav>
        <button onClick={logout} className="m-3 flex gap-3 px-3 py-2.5 text-sm hover:bg-white/10 rounded-lg"><LogOut size={18} />Logout</button>
      </aside>
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-20 bg-cream/95 border-b border-gold/30 px-4 py-3 flex items-center gap-3">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <span className="ml-auto text-sm">{admin.name} <span className="text-mute">({admin.role})</span></span>
        </header>
        <main className="p-4 lg:p-6">
          <Routes>
            <Route path="/" element={<Dashboard name={admin.name} />} />
            {Object.keys(cfg).map((k) => <Route key={k} path={'/' + k} element={<DataPage module={k} {...cfg[k]} />} />)}
            <Route path="/refunds" element={<DataPage module="refunds" {...cfg.refunds} />} />
            <Route path="/commissions" element={<Commissions />} />
            <Route path="/revenue" element={<Reports title="Revenue" />} /><Route path="/reports" element={<Reports title="Reports & Analytics" />} />
            <Route path="/settings" element={<div className="card p-6">Signed in as {admin.email}</div>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
