'use client';
import { useState } from 'react';
import Logo from '@/components/Logo';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      window.location.href = '/admin';
    } catch (e2) { setErr(e2.message); setBusy(false); }
  }
  return (
    <div className="login-wrap">
      <form className="login-card form" onSubmit={submit}>
        <div style={{ marginBottom: 22 }}><Logo tagline href={null} /></div>
        <h1 style={{ fontSize: "1.35rem" }}>Admin sign in</h1>
        <p className="muted" style={{ fontSize: '.86rem' }}>Manage jobs, articles, pages, ads and subscribers.</p>
        {err ? <div className="alert err" role="alert" style={{ marginBottom: 14 }}>{err}</div> : null}
        <div style={{ marginBottom: 14 }}><label htmlFor="e">Email</label><input id="e" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div style={{ marginBottom: 18 }}><label htmlFor="p">Password</label><input id="p" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <button className="btn btn-primary" style={{ width: '100%' }} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}
