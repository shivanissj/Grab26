import { useEffect, useState } from 'react'; import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts'; import { api } from '../api';
const COL = ['#800020', '#C9A46A', '#D49A9A', '#EADCC8', '#4A0015'];
const L = { vendors: 'Total Vendors', activeVendors: 'Active Vendors', products: 'Total Products', pendingProducts: 'Pending Approvals', orders: 'Total Orders', customers: 'Customers', sales: 'Total Sales (₹)', commission: 'Commission Revenue (₹)', pendingPay: 'Pending Vendor Payments (₹)', openTickets: 'Open Tickets' };
export default function Dashboard({ name }) {
  const [range, setRange] = useState('30d'), [d, setD] = useState(null);
  useEffect(() => {
    setD(null);
    api.get('/dashboard/overview', { params: { range } })
      .then((r) => setD(r.data))
      .catch(() => setD({ cards: { vendors: 0, activeVendors: 0, products: 0, pendingProducts: 0, orders: 0, customers: 0, sales: 0, commission: 0, pendingPay: 0, openTickets: 0 }, salesSeries: [], statusDist: [] }));
  }, [range]);
  return (<div className="space-y-5">
    <div className="flex flex-wrap justify-between gap-3"><div><h1 className="font-serif text-2xl lg:text-3xl text-dark">Welcome back, {name}</h1><p className="text-mute text-sm">Here is what is happening in your marketplace.</p></div>
      <select value={range} onChange={(e) => setRange(e.target.value)} className="card px-3 py-2 text-sm"><option value="today">Today</option><option value="7d">Last 7 days</option><option value="30d">Last 30 days</option></select></div>
    {!d ? <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">{Array.from({ length: 10 }).map((_, i) => <div key={i} className="card h-24 animate-pulse" />)}</div> : <>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">{Object.entries(d.cards).map(([k, v]) => <div key={k} className="card p-4"><div className="font-serif text-2xl text-bur">{Number(v).toLocaleString('en-IN')}</div><div className="text-xs text-mute mt-1">{L[k]}</div></div>)}</div>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="card p-4 lg:col-span-2"><h2 className="font-semibold mb-2">Sales and commission</h2>{d.salesSeries.length ? <ResponsiveContainer width="100%" height={260}><AreaChart data={d.salesSeries}><XAxis dataKey="_id" fontSize={11} /><YAxis fontSize={11} /><Tooltip /><Area dataKey="sales" stroke="#800020" fill="#80002022" /><Area dataKey="commission" stroke="#C9A46A" fill="#C9A46A33" /></AreaChart></ResponsiveContainer> : <p className="text-mute py-16 text-center">No paid orders in this period.</p>}</div>
        <div className="card p-4"><h2 className="font-semibold mb-2">Order status</h2>{d.statusDist.length ? <ResponsiveContainer width="100%" height={260}><PieChart><Pie data={d.statusDist} dataKey="value" nameKey="_id" innerRadius={55} outerRadius={90}>{d.statusDist.map((_, i) => <Cell key={i} fill={COL[i % 5]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer> : <p className="text-mute py-16 text-center">No orders yet.</p>}</div>
      </div></>}
  </div>);
}
