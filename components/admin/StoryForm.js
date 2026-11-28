'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from './api';
import Icon from '@/components/Icon';
import { Text, Select, Area } from './Field';
import Loader from '@/components/Loader';

const EMPTY = { name: '', role: '', company: '', quote: '', result: '', photo: '', order: 0, status: 'published' };

export default function StoryForm({ id }) {
  const router = useRouter();
  const [f, setF] = useState(EMPTY);
  const [loading, setLoading] = useState(!!id);
  const [busy, setBusy] = useState(false);
  const [upBusy, setUpBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    if (!id) return;
    api(`/api/admin/stories/${id}`).then(({ item }) => setF({ ...EMPTY, ...item })).catch((e) => setErr(e.message)).finally(() => setLoading(false));
  }, [id]);

  async function upload(file) {
    if (!file) return;
    setUpBusy(true); setErr('');
    try {
      const fd = new FormData(); fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || 'Upload failed');
      setF((p) => ({ ...p, photo: d.url }));
    } catch (e) { setErr(e.message); }
    finally { setUpBusy(false); }
  }

  async function save(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      if (id) await api(`/api/admin/stories/${id}`, { method: 'PUT', body: f }); else await api('/api/admin/stories', { method: 'POST', body: f });
      router.push('/admin/stories'); router.refresh();
    } catch (e2) { setErr(e2.message); setBusy(false); }
  }
  if (loading) return <div className="page-loader"><Loader /></div>;
  return (
    <form className="form" onSubmit={save}>
      <div className="admin-top"><h1>{id ? 'Edit success story' : 'New success story'}</h1><Link href="/admin/stories" className="btn btn-ghost btn-sm"><Icon name="left" size={14} />Back</Link></div>
      {err ? <div className="alert err" style={{ marginBottom: 16 }}>{err}</div> : null}
      <div className="form-card"><div className="form-grid">
        <Text label="Name *" required value={f.name} onChange={set('name')} maxLength={80} />
        <Text label="Role" hint="e.g. Data Analyst" value={f.role} onChange={set('role')} maxLength={100} />
        <Text label="Company (where they got hired)" value={f.company} onChange={set('company')} maxLength={100} />
        <Text label="Result badge" hint="Short, e.g. Hired in 3 weeks or Resume score 52 to 86" value={f.result} onChange={set('result')} maxLength={60} />
        <Area label="Quote *" rows={4} maxLength={400} required value={f.quote} onChange={set('quote')} hint="Use a real testimonial that the person agreed to share." />
        <div className="full">
          <label>Photo (optional)</label>
          <div className="logo-up">
            <div className="logo-box" style={{ borderRadius: '50%' }}>{upBusy ? <span className="spinner dark" /> : f.photo ? <img src={f.photo} alt="Photo preview" /> : <Icon name="user" size={22} />}</div>
            <div className="logo-up-main">
              <div className="logo-up-row">
                <label className="up-btn">
                  <Icon name="upload" size={16} /><span>{upBusy ? 'Uploading…' : f.photo ? 'Change photo' : 'Upload photo'}</span>
                  <input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => upload(e.target.files?.[0])} />
                </label>
                {f.photo ? <button type="button" className="up-clear" onClick={() => set('photo')('')}><Icon name="trash" size={14} />Remove</button> : null}
              </div>
              <input value={f.photo} onChange={(e) => set('photo')(e.target.value)} placeholder="…or paste an image URL" />
              <div className="hint">Without a photo, the person's initials are shown.</div>
            </div>
          </div>
        </div>
        <Text label="Order (lower shows first)" type="number" value={f.order} onChange={set('order')} />
        <Select label="Status" value={f.status} onChange={set('status')} options={['published', 'draft']} />
      </div></div>
      <div className="sticky-actions"><button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : <><Icon name="check" size={15} />Save story</>}</button><Link href="/admin/stories" className="btn btn-ghost">Cancel</Link></div>
    </form>
  );
}
