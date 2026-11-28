'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from './api';
import Icon from '@/components/Icon';
import { Text, Select, Area, Check } from './Field';
import MarkdownEditor from './MarkdownEditor';
import { DEFAULT_PAGES } from '@/lib/defaultPages';
import Loader from '@/components/Loader';

const EMPTY = { title: '', slug: '', content: '', metaDescription: '', showInFooter: true, status: 'published' };

export default function PageForm({ id }) {
  const router = useRouter();
  const [f, setF] = useState(EMPTY);
  const [loading, setLoading] = useState(!!id);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    if (!id) return;
    api(`/api/admin/pages/${id}`).then(({ item }) => setF({ ...EMPTY, ...item })).catch((e) => setErr(e.message)).finally(() => setLoading(false));
  }, [id]);

  const loadDefault = (slug) => { const d = DEFAULT_PAGES[slug]; if (d) setF((p) => ({ ...p, slug, title: d.title, content: d.content, metaDescription: d.metaDescription || '' })); };

  async function save(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      if (id) await api(`/api/admin/pages/${id}`, { method: 'PUT', body: f }); else await api('/api/admin/pages', { method: 'POST', body: f });
      router.push('/admin/pages'); router.refresh();
    } catch (e2) { setErr(e2.message); setBusy(false); }
  }
  if (loading) return <div className="page-loader"><Loader /></div>;
  return (
    <form className="form" onSubmit={save}>
      <div className="admin-top"><h1>{id ? 'Edit page' : 'New page'}</h1><Link href="/admin/pages" className="btn btn-ghost btn-sm"><Icon name="left" size={14} />Back</Link></div>
      {err ? <div className="alert err" style={{ marginBottom: 16 }}>{err}</div> : null}
      {!id ? (
        <div className="notice" style={{ marginBottom: 16 }}>
          Start from a built-in page to customise it:{' '}
          {Object.keys(DEFAULT_PAGES).map((s) => <button key={s} type="button" className="chip" style={{ marginRight: 6 }} onClick={() => loadDefault(s)}>{s}</button>)}
          <div className="hint" style={{ marginTop: 6 }}>A page saved with the same slug overrides the built-in version. Placeholders: {'{{SITE_NAME}}, {{SITE_URL}}, {{EMAIL}}, {{DATE}}'}.</div>
        </div>
      ) : null}
      <div className="form-card"><div className="form-grid">
        <Text label="Title *" required value={f.title} onChange={set('title')} />
        <Text label="URL slug *" required value={f.slug} onChange={set('slug')} placeholder="privacy-policy" hint="Page will live at /your-slug" />
        <MarkdownEditor label="Content *" rows={22} value={f.content} onChange={set('content')} />
        <Area label="Meta description (SEO)" rows={2} maxLength={200} value={f.metaDescription} onChange={set('metaDescription')} />
        <Select label="Status" value={f.status} onChange={set('status')} options={['published', 'draft']} />
        <Check label="Show in footer" checked={f.showInFooter} onChange={set('showInFooter')} />
      </div></div>
      <div className="sticky-actions"><button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : <><Icon name="check" size={15} />Save page</>}</button><Link href="/admin/pages" className="btn btn-ghost">Cancel</Link></div>
    </form>
  );
}
