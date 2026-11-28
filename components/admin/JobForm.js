'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from './api';
import { Text, Select, Area, Check, Field } from './Field';
import MarkdownEditor from './MarkdownEditor';
import Icon from '@/components/Icon';
import { CATEGORIES, JOB_TYPES, WORK_MODES, EXP_LEVELS, SALARY_PERIODS } from '@/lib/constants';
import Loader from '@/components/Loader';

const EMPTY = {
  title: '', company: '', companyLogo: '', companyWebsite: '', location: '', workMode: 'On-site', jobType: 'Full Time', category: 'Software & IT',
  experienceLevel: 'Any', experience: '', education: '', skills: '', openings: 1, salaryMin: '', salaryMax: '', salaryCurrency: 'INR', salaryPeriod: 'year', salaryText: '',
  shortDescription: '', description: '', howToApply: '', applyUrl: '', applyEmail: '', source: '', sourceUrl: '', deadline: '', status: 'published', featured: false,
};

export default function JobForm({ id, fromId }) {
  const router = useRouter();
  const [f, setF] = useState(EMPTY);
  const [loading, setLoading] = useState(!!id);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [raw, setRaw] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [upBusy, setUpBusy] = useState(false);
  const [recent, setRecent] = useState([]);
  const [usage, setUsage] = useState({});
  const [showLib, setShowLib] = useState(false);
  const [from, setFrom] = useState(null);
  useEffect(() => { api('/api/admin/upload').then((d) => { setRecent(d.items || []); setUsage(d.usage || {}); }).catch(() => {}); }, []);

  async function upload(file) {
    if (!file) return;
    setUpBusy(true); setMsg(null);
    try {
      const fd = new FormData(); fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      setF((p) => ({ ...p, companyLogo: d.url }));
      setRecent((r) => [d.url, ...r.filter((x) => x !== d.url)]);
    } catch (e) { setMsg({ t: 'err', m: e.message }); }
    finally { setUpBusy(false); }
  }
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    if (!id) return;
    api(`/api/admin/jobs/${id}`).then(({ item }) => {
      setF({ ...EMPTY, ...item, skills: (item.skills || []).join(', '), deadline: item.deadline ? item.deadline.slice(0, 10) : '', salaryMin: item.salaryMin || '', salaryMax: item.salaryMax || '' });
    }).catch((e) => setMsg({ t: 'err', m: e.message })).finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (id || !fromId) return;
    setLoading(true);
    api(`/api/admin/submissions/${fromId}`).then(({ item: r }) => {
      setFrom(r);
      const short = String(r.description || '').replace(/\s+/g, ' ').trim().slice(0, 220);
      setF({
        ...EMPTY, title: r.title, company: r.company, companyWebsite: r.companyWebsite || '', companyLogo: r.companyLogo || '', location: r.location || '',
        workMode: r.workMode, jobType: r.jobType, category: r.category, experienceLevel: r.experienceLevel, experience: r.experience || '', education: r.education || '',
        skills: r.skills || '', openings: r.openings || 1, salaryText: r.salaryText || '', shortDescription: short, description: r.description || '',
        applyUrl: r.applyUrl || '', applyEmail: r.applyEmail || '', deadline: r.deadline ? r.deadline.slice(0, 10) : '', source: 'Submitted by employer', status: 'published',
      });
    }).catch((e) => setMsg({ t: 'err', m: e.message })).finally(() => setLoading(false));
  }, [id, fromId]);

  async function deleteImage(u) {
    const name = u.split('/').pop();
    if (!window.confirm('Delete this image file from the server?')) return;
    try {
      let res = await fetch(`/api/admin/upload?name=${encodeURIComponent(name)}`, { method: 'DELETE' });
      let d = await res.json().catch(() => ({}));
      if (res.status === 409) {
        if (!window.confirm(`${d.used} job(s) use this image. Delete it anyway? Those jobs will show initials instead.`)) return;
        res = await fetch(`/api/admin/upload?name=${encodeURIComponent(name)}&force=1`, { method: 'DELETE' });
        d = await res.json().catch(() => ({}));
      }
      if (!res.ok) throw new Error(d.error || 'Could not delete the image.');
      setRecent((r) => r.filter((x) => x !== u));
      if (f.companyLogo === u) set('companyLogo')('');
    } catch (e) { setMsg({ t: 'err', m: e.message }); }
  }

  async function extract() {
    setAiBusy(true); setMsg(null);
    try {
      const { item } = await api('/api/admin/ai/extract-job', { method: 'POST', body: { text: raw } });
      setF((p) => {
        const next = { ...p };
        Object.entries(item).forEach(([k, v]) => {
          if (v === '' || v == null || (Array.isArray(v) && !v.length) || v === 0) return;
          next[k] = k === 'skills' && Array.isArray(v) ? v.join(', ') : v;
        });
        return next;
      });
      setMsg({ t: 'ok', m: 'Fields filled by AI. Please review everything before publishing.' });
    } catch (e) { setMsg({ t: 'err', m: e.message }); }
    finally { setAiBusy(false); }
  }

  async function save(status) {
    setBusy(true); setMsg(null);
    try {
      const body = { ...f, status: status || f.status };
      const flash = (r) => { try { if (r?.notify?.message) sessionStorage.setItem('vacantra_flash', JSON.stringify({ s: r.notify.status, m: r.notify.message })); } catch {} };
      if (id) flash(await api(`/api/admin/jobs/${id}`, { method: 'PUT', body }));
      else {
        const created = await api('/api/admin/jobs', { method: 'POST', body }); flash(created); const { item } = created;
        if (from && body.status === 'published') await api(`/api/admin/submissions/${from._id}`, { method: 'PUT', body: { status: 'approved', jobId: item._id } }).catch(() => {});
      }
      router.push(from ? '/admin/submissions' : '/admin/jobs');
      router.refresh();
    } catch (e) { setMsg({ t: 'err', m: e.message }); setBusy(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  }

  if (loading) return <div className="page-loader"><Loader /></div>;
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); save(); }}>
      <div className="admin-top"><h1>{id ? 'Edit job' : 'Post a new job'}</h1><Link href="/admin/jobs" className="btn btn-ghost btn-sm"><Icon name="left" size={14} />Back to jobs</Link></div>
      {from ? <div className="notice warn" style={{ marginBottom: 16 }}><b>Reviewing a request</b> from {from.contactName} ({from.contactEmail}{from.contactPhone ? `, ${from.contactPhone}` : ''}). Check every field, add the company logo, then publish. Saving as a draft keeps the request pending.</div> : null}
      {msg ? <div className={`alert ${msg.t}`} role="status" style={{ marginBottom: 16 }}>{msg.m}</div> : null}

      <div className="form-card" style={{ background: 'linear-gradient(135deg,#eef3ff,#fff8e8)' }}>
        <h3><Icon name="sparkle" size={16} />Quick import with AI (optional)</h3>
        <Area label="Paste the job posting text copied from any website" hint="Gemini will fill the fields below. Always review before publishing." rows={5} value={raw} onChange={setRaw} placeholder="Paste the full job text here…" />
        <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: 10 }} disabled={aiBusy || raw.length < 40} onClick={extract}>{aiBusy ? 'Reading…' : 'Auto-fill from text'}</button>
      </div>

      <div className="form-card">
        <h3><Icon name="briefcase" size={16} />Basic details</h3>
        <div className="form-grid">
          <Text label="Job title *" required value={f.title} onChange={set('title')} maxLength={160} />
          <Text label="Company *" required value={f.company} onChange={set('company')} maxLength={120} />
          <Text label="Location" value={f.location} onChange={set('location')} placeholder="Bengaluru, Karnataka" />
          <Select label="Work mode" value={f.workMode} onChange={set('workMode')} options={WORK_MODES} />
          <Select label="Job type" value={f.jobType} onChange={set('jobType')} options={JOB_TYPES} />
          <Select label="Category" value={f.category} onChange={set('category')} options={CATEGORIES} />
          <Select label="Experience level" value={f.experienceLevel} onChange={set('experienceLevel')} options={EXP_LEVELS} />
          <Text label="Experience (text)" value={f.experience} onChange={set('experience')} placeholder="2-4 years" />
          <Text label="Education" value={f.education} onChange={set('education')} placeholder="B.Tech / Any graduate" />
          <Text label="Openings" type="number" min={1} value={f.openings} onChange={set('openings')} />
          <Text full label="Skills (comma separated)" value={f.skills} onChange={set('skills')} placeholder="React, Node.js, MongoDB" />
          <Text label="Company website" value={f.companyWebsite} onChange={set('companyWebsite')} placeholder="https://…" />
          <div className="full">
            <label>Company logo (optional)</label>
            <div className="logo-up">
              <div className="logo-box">{upBusy ? <span className="spinner dark" /> : f.companyLogo ? <img src={f.companyLogo} alt="Logo preview" /> : <Icon name="image" size={22} />}</div>
              <div className="logo-up-main">
                <div className="logo-up-row">
                  <label className="up-btn">
                    <Icon name="upload" size={16} /><span>{upBusy ? 'Uploading…' : f.companyLogo ? 'Change logo' : 'Upload logo'}</span>
                    <input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ''; }} />
                  </label>
                  {f.companyLogo ? <button type="button" className="up-clear" onClick={() => set('companyLogo')('')}><Icon name="trash" size={14} />Remove</button> : null}
                </div>
                <input value={f.companyLogo} onChange={(e) => set('companyLogo')(e.target.value)} placeholder="…or paste an image URL" />
              </div>
            </div>
            <div className="hint">PNG, JPG, WEBP or GIF, max 2 MB. Square images work best. Files are saved in the project’s <b>uploads</b> folder.</div>
            {recent.length ? (
              <div className="logo-pick-wrap">
                <button type="button" className="lib-toggle" onClick={() => setShowLib((v) => !v)} aria-expanded={showLib}>
                  <Icon name="image" size={15} />Uploaded images <span className="lib-n">{recent.length}</span><Icon name="down" size={15} className={`lib-ch${showLib ? ' open' : ''}`} />
                </button>
                {showLib ? (
                  <div className="img-grid">
                    {recent.slice(0, 40).map((u) => {
                      const n = (usage[u] || 0) + (f.companyLogo === u && !usage[u] ? 1 : 0);
                      return (
                        <div key={u} className={`img-tile${f.companyLogo === u ? ' on' : ''}`}>
                          <button type="button" className="img-use" onClick={() => set('companyLogo')(u)} title="Use this image"><img src={u} alt="" loading="lazy" /></button>
                          <button type="button" className="img-del" onClick={() => deleteImage(u)} title="Delete image" aria-label="Delete image"><Icon name="trash" size={12} /></button>
                          {n ? <span className="img-badge" title={`Used by ${n} job${n === 1 ? '' : 's'}`}>{n} {n === 1 ? 'job' : 'jobs'}</span> : null}
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="form-card">
        <h3><Icon name="rupee" size={16} />Salary</h3>
        <div className="form-grid">
          <Text label="Minimum" type="number" min={0} value={f.salaryMin} onChange={set('salaryMin')} hint="Full number, e.g. 600000" />
          <Text label="Maximum" type="number" min={0} value={f.salaryMax} onChange={set('salaryMax')} />
          <Select label="Currency" value={f.salaryCurrency} onChange={set('salaryCurrency')} options={['INR', 'USD', 'EUR', 'GBP', 'AED', 'CAD', 'AUD']} />
          <Select label="Per" value={f.salaryPeriod} onChange={set('salaryPeriod')} options={SALARY_PERIODS} />
          <Text full label="Or custom salary text" value={f.salaryText} onChange={set('salaryText')} placeholder="Not disclosed / As per industry standards" hint="If filled, this is shown instead of the numeric range." />
        </div>
      </div>

      <div className="form-card">
        <h3><Icon name="file" size={16} />Description</h3>
        <div className="form-grid">
          <Area label="Short description * (shown on cards, max 400 chars)" required rows={3} maxLength={400} value={f.shortDescription} onChange={set('shortDescription')} />
          <MarkdownEditor label="Full description *" value={f.description} onChange={set('description')} />
          <MarkdownEditor label="How to apply" rows={5} value={f.howToApply} onChange={set('howToApply')} hint="Optional instructions shown above the Apply button." />
        </div>
      </div>

      <div className="form-card">
        <h3><Icon name="send" size={16} />Apply & source</h3>
        <div className="form-grid">
          <Text label="Apply URL" value={f.applyUrl} onChange={set('applyUrl')} placeholder="https://company.com/careers/123" />
          <Text label="Apply email (if no URL)" type="email" value={f.applyEmail} onChange={set('applyEmail')} />
          <Text label="Original source name" value={f.source} onChange={set('source')} placeholder="Company careers page" />
          <Text label="Original source URL" value={f.sourceUrl} onChange={set('sourceUrl')} />
          <Field label="Application deadline" hint="Leave empty if there is no deadline. The job auto-hides after this date."><input type="date" value={f.deadline} onChange={(e) => set('deadline')(e.target.value)} /></Field>
          <Select label="Status" value={f.status} onChange={set('status')} options={['published', 'draft']} />
          <Check full label="Featured job (shown first with a highlight)" checked={f.featured} onChange={set('featured')} />
        </div>
      </div>

      <div className="sticky-actions">
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : <><Icon name="check" size={15} />{id ? 'Save changes' : 'Publish job'}</>}</button>
        {!id ? <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => save('draft')}>Save as draft</button> : null}
        <Link href="/admin/jobs" className="btn btn-ghost">Cancel</Link>
      </div>
    </form>
  );
}
