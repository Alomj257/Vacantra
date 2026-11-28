'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from './api';
import Icon from '@/components/Icon';
import Loader from '@/components/Loader';
import Dropdown from '@/components/Select';
import { formatDate } from '@/lib/utils';

const dateOnly = (d) => (d ? formatDate(d) : '—');
const jobState = (j) => (j.status === 'draft' ? 'draft' : j.deadline && new Date(j.deadline).setHours(23, 59, 59, 999) < Date.now() ? 'expired' : 'published');

const CONFIG = {
  jobs: {
    title: 'Jobs', newHref: '/admin/jobs/new', newLabel: '+ Post job', status: ['published', 'draft'],
    cols: [
      ['Job', (j) => <div className="job-cell"><span className="job-thumb">{j.companyLogo ? <img src={j.companyLogo} alt="" loading="lazy" /> : (j.company || '?').slice(0, 2).toUpperCase()}</span><div><b>{j.title}</b><div className="muted" style={{ fontSize: '.8rem' }}>{j.company}{j.featured ? ' · ★ Featured' : ''}</div></div></div>],
      ['Location', (j) => j.location || j.workMode],
      ['Deadline', (j) => dateOnly(j.deadline)],
      ['Status', (j) => <span className={`pill ${jobState(j)}`}>{jobState(j)}</span>],
      ['Views', (j) => j.views || 0],
      ['Posted', (j) => dateOnly(j.createdAt)],
    ],
    edit: (r) => `/admin/jobs/${r._id}`, view: (r) => `/jobs/${r.slug}`, toggle: true,
  },
  posts: {
    title: 'Blog posts', newHref: '/admin/posts/new', newLabel: '+ New article', status: ['published', 'draft'],
    cols: [['Title', (r) => <b>{r.title}</b>], ['Category', (r) => r.category], ['Status', (r) => <span className={`pill ${r.status}`}>{r.status}</span>], ['Date', (r) => dateOnly(r.createdAt)]],
    edit: (r) => `/admin/posts/${r._id}`, view: (r) => `/blog/${r.slug}`, toggle: true,
  },
  stories: {
    title: 'Success stories', newHref: '/admin/stories/new', newLabel: '+ New story', status: ['published', 'draft'],
    note: 'Shown in the "Job seeker success stories" section on the home page. Lower order numbers appear first. Replace the seeded sample stories with real ones.',
    cols: [
      ['Person', (r) => <><b>{r.name}</b><div className="muted" style={{ fontSize: '.8rem' }}>{[r.role, r.company].filter(Boolean).join(' at ')}</div></>],
      ['Quote', (r) => <span className="muted">{r.quote.length > 70 ? `${r.quote.slice(0, 70)}…` : r.quote}</span>],
      ['Order', (r) => r.order || 0],
      ['Status', (r) => <span className={`pill ${r.status}`}>{r.status}</span>],
    ],
    edit: (r) => `/admin/stories/${r._id}`, toggle: true,
  },
  pages: {
    title: 'Pages', newHref: '/admin/pages/new', newLabel: '+ New page', status: ['published', 'draft'],
    cols: [['Title', (r) => <b>{r.title}</b>], ['URL', (r) => `/${r.slug}`], ['Status', (r) => <span className={`pill ${r.status}`}>{r.status}</span>], ['Updated', (r) => dateOnly(r.updatedAt)]],
    edit: (r) => `/admin/pages/${r._id}`, view: (r) => `/${r.slug}`, toggle: true,
    seed: true,
    note: 'About, Privacy Policy, Terms, Disclaimer, Cookie Policy and Advertise With Us are editable here. If a page is missing from the list, click "Load default pages" (or run npm run seed:pages). Existing pages are never overwritten.',
  },
  subscribers: {
    title: 'Newsletter subscribers', csv: true,
    cols: [['Email', (r) => <b>{r.email}</b>], ['Source', (r) => r.source], ['Active', (r) => <span className={`pill ${r.active ? 'published' : 'draft'}`}>{r.active ? 'active' : 'unsubscribed'}</span>], ['Joined', (r) => dateOnly(r.createdAt)]],
    activeToggle: true,
  },
  submissions: {
    title: 'Job requests', status: ['pending', 'approved', 'rejected'],
    note: 'Jobs sent from the public "Post a job" form. Open one to review, add the company logo, and publish it. It stays private until you do.',
    cols: [
      ['Job', (r) => (
        <>
          <b>{r.title}</b><div className="muted" style={{ fontSize: '.8rem' }}>{r.company}{r.location ? ` · ${r.location}` : ''}</div>
          <details className="sub-det"><summary>View details</summary>
            <dl className="sub-kv">
              {[['Category', r.category], ['Type', `${r.jobType} · ${r.workMode}`], ['Experience', [r.experienceLevel, r.experience].filter(Boolean).join(' · ')], ['Education', r.education], ['Skills', r.skills], ['Openings', r.openings], ['Salary', r.salaryText], ['Deadline', r.deadline ? dateOnly(r.deadline) : ''], ['Apply link', r.applyUrl], ['Apply email', r.applyEmail], ['Website', r.companyWebsite], ['Logo link', r.companyLogo]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <p style={{ whiteSpace: 'pre-wrap', margin: '8px 0 0' }}>{r.description}</p>
          </details>
        </>
      )],
      ['Submitted by', (r) => <><b style={{ fontWeight: 500 }}>{r.contactName}</b><div className="muted" style={{ fontSize: '.8rem' }}><a href={`mailto:${r.contactEmail}`}>{r.contactEmail}</a>{r.contactPhone ? <><br />{r.contactPhone}</> : null}</div></>],
      ['Status', (r) => <span className={`pill ${r.status}`}>{r.status}</span>],
      ['Received', (r) => dateOnly(r.createdAt)],
    ],
    review: (r) => `/admin/jobs/new?from=${r._id}`, reject: true,
  },
  messages: {
    title: 'Contact messages',
    cols: [
      ['From', (r) => <><b style={{ fontWeight: 500 }}>{r.name}</b><div className="muted" style={{ fontSize: '.8rem' }}><a href={`mailto:${r.email}`}>{r.email}</a></div></>],
      ['Message', (r) => <details><summary style={{ cursor: 'pointer' }}>{r.subject || r.message.slice(0, 60)}</summary><p style={{ whiteSpace: 'pre-wrap', margin: '8px 0 0' }}>{r.message}</p></details>],
      ['Status', (r) => <span className={`pill ${r.read ? 'draft' : 'published'}`}>{r.read ? 'read' : 'new'}</span>],
      ['Received', (r) => dateOnly(r.createdAt)],
    ],
    readToggle: true,
  },
};

export default function ResourceList({ resource }) {
  const cfg = CONFIG[resource];
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [flash, setFlash] = useState(null);
  useEffect(() => { try { const v = sessionStorage.getItem('vacantra_flash'); if (v) { setFlash(JSON.parse(v)); sessionStorage.removeItem('vacantra_flash'); } } catch {} }, []);

  async function loadDefaults() {
    try {
      const r = await api('/api/admin/seed-pages', { method: 'POST' });
      setErr('');
      alert(r.added ? `${r.added} default page(s) added.` : 'All default pages already exist.');
      load();
    } catch (e) { setErr(e.message); }
  }

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const sp = new URLSearchParams({ page, limit: 15 });
      if (q) sp.set('q', q);
      if (status) sp.set('status', status);
      setData(await api(`/api/admin/${resource}?${sp}`));
      setErr('');
    } catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  }, [resource, q, status, page]);

  useEffect(() => { const t = setTimeout(load, q ? 300 : 0); return () => clearTimeout(t); }, [load, q]);

  const patch = async (r, body) => { await api(`/api/admin/${resource}/${r._id}`, { method: 'PUT', body }); load(); };
  const del = async (r) => { if (confirm('Delete permanently? This cannot be undone.')) { await api(`/api/admin/${resource}/${r._id}`, { method: 'DELETE' }); load(); } };

  return (
    <>
      <div className="admin-top">
        <h1>{cfg.title} <span className="muted" style={{ fontSize: '1rem', fontWeight: 500 }}>({data.total})</span></h1>
        <div style={{ display: 'flex', gap: 8 }}>
          {cfg.seed ? <button className="btn btn-outline btn-sm" onClick={loadDefaults}><Icon name="download" size={15} />Load default pages</button> : null}
          {cfg.csv ? <a className="btn btn-outline btn-sm" href="/api/admin/subscribers?format=csv"><Icon name="download" size={15} />Export CSV</a> : null}
          {cfg.newHref ? <Link className="btn btn-primary btn-sm" href={cfg.newHref}><Icon name="plus" size={15} />{cfg.newLabel.replace('+ ', '')}</Link> : null}
        </div>
      </div>
      {cfg.note ? <div className="notice" style={{ marginBottom: 14 }}>{cfg.note}</div> : null}
      <div className="filter-bar form" style={{ marginBottom: 14 }}>
        <input style={{ maxWidth: 320 }} placeholder="Search…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        {cfg.status ? <div style={{ width: 190 }}><Dropdown value={status} emptyLabel="All statuses" onChange={(v) => { setStatus(v); setPage(1); }} options={cfg.status} /></div> : null}
      </div>
      {flash ? <div className={`alert ${['sending', 'none'].includes(flash.s) ? 'ok' : 'err'}`} role="status">{flash.m}</div> : null}
      {err ? <div className="alert err">{err}</div> : null}
      <div className="table-wrap">
        <table className="t">
          <thead><tr>{cfg.cols.map(([h]) => <th key={h}>{h}</th>)}<th /></tr></thead>
          <tbody>
            {data.items.map((r) => (
              <tr key={r._id}>
                {cfg.cols.map(([h, fn]) => <td key={h}>{fn(r)}</td>)}
                <td><div className="actions">
                  {cfg.review && r.status !== 'approved' ? <Link className="btn btn-primary btn-sm" href={cfg.review(r)}><Icon name="check" size={14} />Review & publish</Link> : null}
                  {cfg.reject && r.status === 'pending' ? <button className="ib danger" title="Reject" aria-label="Reject" onClick={() => patch(r, { status: 'rejected' })}><Icon name="x" size={15} /></button> : null}
                  {cfg.edit ? <Link className="ib" href={cfg.edit(r)} title="Edit" aria-label="Edit"><Icon name="edit" size={15} /></Link> : null}
                  {cfg.view && r.status === 'published' ? <a className="ib" href={cfg.view(r)} target="_blank" rel="noreferrer" title="View on site" aria-label="View on site"><Icon name="eye" size={15} /></a> : null}
                  {cfg.toggle ? <button className="ib" title={r.status === 'published' ? 'Unpublish' : 'Publish'} aria-label="Toggle publish" onClick={() => patch(r, { status: r.status === 'published' ? 'draft' : 'published' })}><Icon name={r.status === 'published' ? 'eyeoff' : 'ok'} size={15} /></button> : null}
                  {cfg.activeToggle ? <button className="ib" title={r.active ? 'Deactivate' : 'Activate'} aria-label="Toggle active" onClick={() => patch(r, { active: !r.active })}><Icon name="power" size={15} /></button> : null}
                  {cfg.readToggle ? <button className="ib ok" title={r.read ? 'Mark as new' : 'Mark as read'} aria-label="Toggle read" onClick={() => patch(r, { read: !r.read })}><Icon name="ok" size={15} /></button> : null}
                  <button className="ib danger" title="Delete" aria-label="Delete" onClick={() => del(r)}><Icon name="trash" size={15} /></button>
                </div></td>
              </tr>
            ))}
            {!data.items.length ? <tr><td colSpan={cfg.cols.length + 1} style={{ textAlign: 'center', padding: 36 }} className="muted">{loading ? <Loader inline label="Loading" /> : 'Nothing here yet.'}</td></tr> : null}
          </tbody>
        </table>
      </div>
      {data.pages > 1 ? (
        <div className="pager"><button className="ib" aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(page - 1)}><Icon name="left" size={16} /></button><span className="cur">{page} / {data.pages}</span><button className="ib" aria-label="Next page" disabled={page >= data.pages} onClick={() => setPage(page + 1)}><Icon name="right" size={16} /></button></div>
      ) : null}
    </>
  );
}
