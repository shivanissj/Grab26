import { useEffect, useState } from 'react'; import { api } from '../api';
export default function Reports({ title }) {
  const [range, setRange] = useState('30d'), [rows, setRows] = useState(null);
  useEffect(() => { setRows(null); api.get('/reports/sales', { params: { range } }).then((r) => setRows(r.data)).catch(() => setRows([])); }, [range]);
  const csv = async () => { const { data } = await api.get('/reports/sales', { params: { range, csv: 1 }, responseType: 'blob' }); const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = 'sales-report.csv'; a.click(); };
  return (<div className="space-y-4"><div className="flex flex-wrap justify-between gap-2"><h1 className="font-serif text-2xl text-dark">{title}</h1>
    <div className="flex gap-2 print:hidden"><select className="card px-3" value={range} onChange={(e) => setRange(e.target.value)}><option value="today">Today</option><option value="7d">7 days</option><option value="30d">30 days</option></select><button className="btn" onClick={csv}>Export CSV</button><button className="btn" onClick={() => window.print()}>Print</button></div></div>
    <div className="card overflow-x-auto"><table className="w-full text-sm"><thead className="bg-beige text-left text-mute"><tr><th className="p-3">Vendor</th><th>Orders</th><th>Gross sales</th><th>Commission</th><th>Vendor payable</th></tr></thead>
      <tbody>{!rows ? <tr><td className="p-4">Loading…</td></tr> : rows.length === 0 ? <tr><td colSpan={5} className="p-10 text-center text-mute">No paid orders in this period.</td></tr> : rows.map((r) => <tr key={r._id} className="border-t border-gold/20"><td className="p-3">{r._id}</td><td>{r.orders}</td><td>₹{r.gross}</td><td>₹{r.commission}</td><td>₹{r.gross - r.commission}</td></tr>)}</tbody></table></div></div>);
}
