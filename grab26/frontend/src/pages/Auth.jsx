import { useState } from 'react'; import { Link, useNavigate, useSearchParams } from 'react-router-dom'; import { api, useStore } from '../store';
export default function Auth({ register }) {
  const { setUser, say } = useStore(), nav = useNavigate(), [sp] = useSearchParams(), [f, setF] = useState({ name: '', email: '', phone: '', password: '', confirm: '' }), [busy, setBusy] = useState(false);
  const ch = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async e => { e.preventDefault(); if (register && f.password !== f.confirm) return say('Passwords do not match'); setBusy(true);
    try { const r = await api.post(register ? '/auth/register' : '/auth/login', f); setUser(r.data.user); nav(sp.get('next') || '/'); } catch (x) { say(x.response?.data?.message || 'Something went wrong'); } setBusy(false); };
  return <form onSubmit={submit} className="card max-w-md mx-auto my-12 p-6 space-y-3"><h1 className="font-serif text-2xl text-burg">{register ? 'Create your account' : 'Welcome back'}</h1>
    {register && <><input className="inp" placeholder="Full name" value={f.name} onChange={ch('name')} required /><input className="inp" placeholder="Phone number" value={f.phone} onChange={ch('phone')} /></>}
    <input className="inp" type="email" placeholder="Email" value={f.email} onChange={ch('email')} required /><input className="inp" type="password" placeholder="Password" value={f.password} onChange={ch('password')} required minLength={6} />
    {register && <input className="inp" type="password" placeholder="Confirm password" value={f.confirm} onChange={ch('confirm')} required />}
    <button className="btn w-full" disabled={busy}>{register ? 'Sign up' : 'Log in'}</button>
    <p className="text-sm text-muted">{register ? <>Have an account? <Link className="underline text-burg" to="/login">Log in</Link></> : <>New here? <Link className="underline text-burg" to="/register">Create an account</Link></>}</p></form>;
}
