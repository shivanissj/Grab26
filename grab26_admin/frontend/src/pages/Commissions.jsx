import { useEffect, useState } from 'react'; import { api } from '../api';
export default function Commissions() {
  const [d, setD] = useState(null), [rate, setRate] = useState(''), [msg, setMsg] = useState('');
  const load = () => api.get('/commissions').then((r) => { setD(r.data); setRate(r.data.default); }).catch(() => { setD({ default: 10, vendors: [] }); setRate(10); }); useEffect(() => { load(); }, []);
  const save = async () => { if (!confirm(`Set default commission to ${rate}%? Applies to future orders only.`)) return;
    try { await api.patch('/commissions/settings', { rate }); setMsg('Commission saved'); load(); } catch (e) { setMsg(e.response?.data?.message || 'Failed'); } };
  return (<div className="space-y-4"><h1 className="font-serif text-2xl text-dark">Commission management</h1>
    <div className="card p-5 max-w-md space-y-3"><label className="text-sm text-mute">Default commission (%)</label><input type="number" className="w-full border rounded-lg p-2.5" value={rate} onChange={(e) => setRate(e.target.value)} />
      <button className="btn" onClick={save}>Save rate</button>{msg && <p className="text-sm text-bur">{msg}</p>}
      <p className="text-xs text-mute">Existing orders keep the rate they were created with.</p></div></div>);
}
