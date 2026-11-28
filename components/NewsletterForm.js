'use client';
import { useState } from 'react';
import Icon from './Icon';

export default function NewsletterForm({ source = 'website' }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState({ type: '', msg: '' });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setState({ type: '', msg: '' });
    try {
      const res = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, source }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setState({ type: 'ok', msg: data.message });
      setEmail('');
    } catch (err) {
      setState({ type: 'err', msg: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="news-wrap">
      <div className="news-form">
        <label htmlFor={`nl-${source}`} className="sr-only">Email address</label>
        <input id={`nl-${source}`} type="email" required placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        <button className="btn btn-sun" disabled={busy}>{busy ? 'Subscribing…' : <>Subscribe <Icon name="arrow" size={16} /></>}</button>
      </div>
      <div className={`news-msg ${state.type}`} role="status">{state.msg}</div>
    </form>
  );
}
