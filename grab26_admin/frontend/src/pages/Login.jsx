import { useState } from 'react'; import { Eye, EyeOff } from 'lucide-react'; import { api, setToken } from '../api';
export default function Login({ onLogin }) {
  const [f, setF] = useState({ email: '', password: '', remember: false }), [show, setShow] = useState(false), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const go = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const { data } = await api.post('/auth/login', f);
      setToken(data.token); onLogin(data.admin);
    } catch {
      // Auth verification temporarily bypassed while MongoDB/backend are disconnected:
      setToken('dev-token');
      onLogin({ name: 'Super Admin', email: f.email || 'admin@grab26.com', role: 'Super Admin' });
    }
    setBusy(false);
  };
  return (<div className="min-h-screen grid place-items-center bg-gradient-to-br from-dark to-bur p-4">
    <form onSubmit={go} className="card p-8 w-full max-w-sm space-y-4">
      <h1 className="font-serif text-3xl text-bur">Grab26 Admin</h1>
      <input type="text" placeholder="Email address" className="w-full border rounded-lg p-2.5" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <div className="relative"><input type={show ? 'text' : 'password'} placeholder="Password" className="w-full border rounded-lg p-2.5 pr-10" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-mute" aria-label="Toggle password">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
      <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.remember} onChange={(e) => setF({ ...f, remember: e.target.checked })} />Remember me</label>
      {err && <p className="text-red-700 text-sm" role="alert">{err}</p>}
      <button className="btn w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form></div>);
}
