'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from './api';
import Icon from '@/components/Icon';
import { Text, Select, Area } from './Field';
import MarkdownEditor from './MarkdownEditor';
import { POST_CATEGORIES } from '@/lib/constants';
import Loader from '@/components/Loader';

const EMPTY = { title: '', excerpt: '', content: '', category: 'Career Growth', tags: '', author: 'Vacantra Editorial Team', metaDescription: '', status: 'published' };

export default function PostForm({ id }) {
  const router = useRouter();
  const [f, setF] = useState(EMPTY);
  const [loading, setLoading] = useState(!!id);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    if (!id) return;
    api(`/api/admin/posts/${id}`).then(({ item }) => setF({ ...EMPTY, ...item, tags: (item.tags || []).join(', ') })).catch((e) => setErr(e.message)).finally(() => setLoading(false));
  }, [id]);

  async function save(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const r = id ? await api(`/api/admin/posts/${id}`, { method: 'PUT', body: f }) : await api('/api/admin/posts', { method: 'POST', body: f });
      try { if (r?.notify?.message) sessionStorage.setItem('vacantra_flash', JSON.stringify({ s: r.notify.status, m: r.notify.message })); } catch {}
      router.push('/admin/posts'); router.refresh();
    } catch (e2) { setErr(e2.message); setBusy(false); }
  }
  if (loading) return <div className="page-loader"><Loader /></div>;
  return (
    <form className="form" onSubmit={save}>
      <div className="admin-top"><h1>{id ? 'Edit article' : 'New article'}</h1><Link href="/admin/posts" className="btn btn-ghost btn-sm"><Icon name="left" size={14} />Back</Link></div>
      {err ? <div className="alert err" style={{ marginBottom: 16 }}>{err}</div> : null}
      <div className="form-card"><div className="form-grid">
        <Text full label="Title *" required value={f.title} onChange={set('title')} maxLength={180} />
        <Select label="Category" value={f.category} onChange={set('category')} options={POST_CATEGORIES} />
        <Text label="Author" value={f.author} onChange={set('author')} />
        <Area label="Excerpt (shown on cards, max 400 chars)" rows={3} maxLength={400} value={f.excerpt} onChange={set('excerpt')} />
        <MarkdownEditor label="Content *" rows={20} value={f.content} onChange={set('content')} />
        <Text label="Tags (comma separated)" value={f.tags} onChange={set('tags')} />
        <Select label="Status" value={f.status} onChange={set('status')} options={['published', 'draft']} />
        <Area label="Meta description (SEO, max 200)" rows={2} maxLength={200} value={f.metaDescription} onChange={set('metaDescription')} />
      </div></div>
      <div className="sticky-actions"><button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : <><Icon name="check" size={15} />Save article</>}</button><Link href="/admin/posts" className="btn btn-ghost">Cancel</Link></div>
    </form>
  );
}
