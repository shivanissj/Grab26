import { useEffect, useState, useCallback } from 'react'; import { Search } from 'lucide-react'; import { io } from 'socket.io-client'; import { api } from '../api';
export default function DataPage({ module, cols, actions }) {
  const [q, setQ] = useState(''), [status, setStatus] = useState(''), [page, setPage] = useState(1), [d, setD] = useState(null), [msg, setMsg] = useState('');
  const load = useCallback(() => api.get('/' + module, { params: { q, status, page } }).then((r) => setD(r.data)).catch(() => setD({ items: [], total: 0, pages: 0 })), [module, q, status, page]);
  useEffect(() => { setD(null); const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);
  useEffect(() => { const s = io(); s.on('update', (u) => u.module === module && load()); return () => s.close(); }, [module, load]);
  const act = async (row, s) => {
    let reason, reference;
    if (/Reject|Suspend/.test(s)) { reason = prompt('Reason for ' + s + ':'); if (!reason) return; } else if (!confirm(`Change status to "${s}"?`)) return;
    if (module === 'vendor-payments' && s === 'Completed') { reference = prompt('Verified payment reference:'); if (!reference) return; }
    try { await api.patch(`/${module}/${row._id}/status`, { status: s, reason, reference }); setMsg(`${s} saved`); load(); } catch (e) { setMsg(e.response?.data?.message || 'Update failed'); }
  };
  return (<div className="space-y-4">
    <h1 className="font-serif text-2xl text-dark capitalize">{module.replace('-', ' ')}</h1>
    <div className="flex flex-wrap gap-2"><div className="card flex items-center px-3 gap-2 flex-1 min-w-[200px]"><Search size={16} className="text-mute" /><input className="bg-transparent py-2 flex-1 outline-none" placeholder="Search…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} /></div>
      <select className="card px-3" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All statuses</option>{actions.map((a) => <option key={a}>{a}</option>)}<option>Pending</option></select></div>
    {msg && <p className="text-sm text-bur" role="status">{msg}</p>}
    <div className="card overflow-x-auto"><table className="w-full text-sm"><thead className="bg-beige text-left text-mute"><tr>{cols.map((c) => <th key={c} className="p-3 font-medium">{c}</th>)}<th className="p-3">Actions</th></tr></thead>
      <tbody>{!d ? Array.from({ length: 5 }).map((_, i) => <tr key={i}><td colSpan={cols.length + 1} className="p-3"><div className="h-5 bg-beige animate-pulse rounded" /></td></tr>)
        : d.items.length === 0 ? <tr><td colSpan={cols.length + 1} className="p-10 text-center text-mute">Nothing here yet. New records from the Grab26 website will appear automatically.</td></tr>
        : d.items.map((r) => <tr key={r._id} className="border-t border-gold/20">{cols.map((c) => <td key={c} className="p-3">{String(r[c] ?? '—')}</td>)}
          <td className="p-3"><select className="border rounded px-2 py-1" value="" onChange={(e) => e.target.value && act(r, e.target.value)}><option value="">Update…</option>{actions.map((a) => <option key={a}>{a}</option>)}</select></td></tr>)}</tbody></table></div>
    <div className="flex justify-between items-center text-sm"><span className="text-mute">{d?.total ?? 0} records</span>
      <div className="flex gap-2"><button className="btn" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button><button className="btn" disabled={!d || page >= d.pages} onClick={() => setPage(page + 1)}>Next</button></div></div>
  </div>);
}
