'use client';
import { useState } from 'react';

export default function ContactForm({ defaultSubject = '', placeholder = '', submitLabel = 'Send message', title = 'Send us a message', sub = 'Fill in the form and we will reply by email.' }) {
  const [f, setF] = useState({ name: '', email: '', subject: defaultSubject, message: '', website: '' });
  const [st, setSt] = useState({ type: '', msg: '' });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setSt({ type: '', msg: '' });
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      setSt({ type: 'ok', msg: d.message });
      setF({ name: '', email: '', subject: defaultSubject, message: '', website: '' });
    } catch (err) { setSt({ type: 'err', msg: err.message || 'Failed to send' }); }
    finally { setBusy(false); }
  }
  return (
    <div className="card form-panel">
      <div className="form-panel-head"><h2>{title}</h2><p>{sub}</p></div>
      <form className="form" onSubmit={submit}>
      <div className="form-grid">
        <div><label htmlFor="c-n">Your name</label><input id="c-n" required value={f.name} onChange={set('name')} maxLength={100} /></div>
        <div><label htmlFor="c-e">Email</label><input id="c-e" type="email" required value={f.email} onChange={set('email')} /></div>
        <div className="full"><label htmlFor="c-s">Subject</label><input id="c-s" value={f.subject} onChange={set('subject')} maxLength={160} /></div>
        <div className="full"><label htmlFor="c-m">Message</label><textarea id="c-m" required rows={4} placeholder={placeholder} value={f.message} onChange={set('message')} maxLength={4000} /></div>
        <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" name="website" />
      </div>
      {st.msg ? <div className={`alert ${st.type}`} style={{ marginTop: 10 }} role="status">{st.msg}</div> : null}
      <button className="btn btn-primary" style={{ marginTop: 12 }} disabled={busy}>{busy ? 'Sending…' : submitLabel}</button>
      </form>
    </div>
  );
}
