'use client';
import { useState } from 'react';
import Select from '@/components/Select';
import Icon from '@/components/Icon';
import { CATEGORIES, JOB_TYPES, WORK_MODES, EXP_LEVELS } from '@/lib/constants';

const EMPTY = {
  contactName: '', contactEmail: '', contactPhone: '', company: '', companyWebsite: '', companyLogo: '',
  title: '', category: 'Software & IT', jobType: 'Full Time', workMode: 'On-site', location: '', experienceLevel: 'Any', experience: '', education: '', skills: '', openings: 1,
  salaryText: '', description: '', applyUrl: '', applyEmail: '', deadline: '', website_hp: '',
};

function Section({ n, title, sub, children }) {
  return (
    <fieldset className="pj-sec">
      <legend><span className="pj-n">{n}</span><span><b>{title}</b><small>{sub}</small></span></legend>
      <div className="form-grid">{children}</div>
    </fieldset>
  );
}

export default function JobSubmitForm() {
  const [f, setF] = useState(EMPTY);
  const [st, setSt] = useState({ type: '', msg: '' });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e?.target ? e.target.value : e }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setSt({ type: '', msg: '' });
    try {
      const res = await fetch('/api/jobs/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      setDone(true); setF(EMPTY);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) { setSt({ type: 'err', msg: err.message || 'Could not send. Please try again.' }); }
    finally { setBusy(false); }
  }

  if (done) {
    return (
      <div className="card pj-done" role="status">
        <span className="pj-check"><Icon name="check" size={34} strokeWidth={3} /></span>
        <h2>Job sent for review</h2>
        <p>Thank you! Our team will check the details and publish the listing once it is approved. If we need anything else, we will email you.</p>
        <button type="button" className="btn btn-primary" onClick={() => setDone(false)}><Icon name="plus" size={15} />Post another job</button>
      </div>
    );
  }

  return (
    <form className="card form-panel form pj-form" onSubmit={submit}>
      <div className="form-panel-head"><h2>Tell us about the job</h2><p>Fields marked * are required. Nothing goes live until our admin team approves it.</p></div>
      <div className="pj-body">
        <Section n="1" title="About you" sub="So we can reach you if we have questions">
          <div><label htmlFor="pj-cn">Your name *</label><input id="pj-cn" required maxLength={100} value={f.contactName} onChange={set('contactName')} autoComplete="name" /></div>
          <div><label htmlFor="pj-ce">Your email *</label><input id="pj-ce" type="email" required value={f.contactEmail} onChange={set('contactEmail')} autoComplete="email" /></div>
          <div className="full"><label htmlFor="pj-cp">Phone / WhatsApp</label><input id="pj-cp" maxLength={30} value={f.contactPhone} onChange={set('contactPhone')} autoComplete="tel" placeholder="Optional" /></div>
        </Section>

        <Section n="2" title="Company" sub="Who is hiring?">
          <div><label htmlFor="pj-co">Company name *</label><input id="pj-co" required maxLength={120} value={f.company} onChange={set('company')} /></div>
          <div><label htmlFor="pj-cw">Company website</label><input id="pj-cw" inputMode="url" placeholder="company.com" value={f.companyWebsite} onChange={set('companyWebsite')} /></div>
          <div className="full"><label htmlFor="pj-cl">Company logo link</label><input id="pj-cl" inputMode="url" placeholder="Optional. Link to your logo image, or email it to us" value={f.companyLogo} onChange={set('companyLogo')} /></div>
        </Section>

        <Section n="3" title="Job details" sub="What is the role?">
          <div className="full"><label htmlFor="pj-t">Job title *</label><input id="pj-t" required maxLength={160} value={f.title} onChange={set('title')} placeholder="e.g. Senior React Developer" /></div>
          <div><label htmlFor="pj-cat">Category</label><Select id="pj-cat" value={f.category} onChange={set('category')} options={CATEGORIES} /></div>
          <div><label htmlFor="pj-jt">Job type</label><Select id="pj-jt" value={f.jobType} onChange={set('jobType')} options={JOB_TYPES} /></div>
          <div><label htmlFor="pj-wm">Work mode</label><Select id="pj-wm" value={f.workMode} onChange={set('workMode')} options={WORK_MODES} /></div>
          <div><label htmlFor="pj-l">Location</label><input id="pj-l" maxLength={160} value={f.location} onChange={set('location')} placeholder="City, State" /></div>
          <div><label htmlFor="pj-el">Experience level</label><Select id="pj-el" value={f.experienceLevel} onChange={set('experienceLevel')} options={EXP_LEVELS} /></div>
          <div><label htmlFor="pj-ex">Experience required</label><input id="pj-ex" maxLength={60} value={f.experience} onChange={set('experience')} placeholder="2-4 years" /></div>
          <div><label htmlFor="pj-ed">Education</label><input id="pj-ed" maxLength={120} value={f.education} onChange={set('education')} placeholder="Any graduate" /></div>
          <div><label htmlFor="pj-o">Openings</label><input id="pj-o" type="number" min={1} max={999} value={f.openings} onChange={set('openings')} /></div>
          <div className="full"><label htmlFor="pj-sk">Skills (comma separated)</label><input id="pj-sk" maxLength={400} value={f.skills} onChange={set('skills')} placeholder="React, Node.js, MongoDB" /></div>
          <div className="full"><label htmlFor="pj-sal">Salary</label><input id="pj-sal" maxLength={120} value={f.salaryText} onChange={set('salaryText')} placeholder="e.g. ₹6–9 LPA, or Not disclosed" /></div>
          <div className="full"><label htmlFor="pj-d">Job description *</label><textarea id="pj-d" required rows={7} maxLength={8000} value={f.description} onChange={set('description')} placeholder="Responsibilities, requirements, benefits…" /></div>
        </Section>

        <Section n="4" title="How to apply" sub="Where should candidates go?">
          <div><label htmlFor="pj-au">Apply link</label><input id="pj-au" inputMode="url" placeholder="company.com/careers/123" value={f.applyUrl} onChange={set('applyUrl')} /></div>
          <div><label htmlFor="pj-ae">Or apply email</label><input id="pj-ae" type="email" value={f.applyEmail} onChange={set('applyEmail')} /></div>
          <div className="full"><label htmlFor="pj-dl">Last date to apply</label><input id="pj-dl" type="date" value={f.deadline} onChange={set('deadline')} /></div>
        </Section>

        <input tabIndex={-1} autoComplete="off" value={f.website_hp} onChange={set('website_hp')} style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" name="website_hp" />
        {st.msg ? <div className={`alert ${st.type}`} role="alert">{st.msg}</div> : null}
        <button className="btn btn-primary btn-block pj-submit" disabled={busy}>{busy ? <><span className="spinner" />Sending…</> : <><Icon name="send" size={16} />Submit job for review</>}</button>
        <p className="muted pj-fine">By submitting you confirm this is a genuine opening and that you have the right to share it.</p>
      </div>
    </form>
  );
}
