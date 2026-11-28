'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';

const scoreColor = (n) => (n >= 75 ? 'var(--green)' : n >= 50 ? 'var(--sun-dark)' : 'var(--red)');
const LABELS = { formatting: 'Formatting', content: 'Content quality', keywords: 'Keywords', impact: 'Impact & results', clarity: 'Clarity' };

export default function ResumeChecker({ afterForm = null }) {
  const mode = 'upload';
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [role, setRole] = useState('');
  const [jd, setJd] = useState('');
  const [busy, setBusy] = useState(false);
  const [more, setMore] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [over, setOver] = useState(false);
  const input = useRef(null);
  const resultRef = useRef(null);

  function pick(f) {
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) return setError('File is too large (max 5 MB).');
    setError('');
    setFile(f);
  }

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (mode === 'upload' && !file) return setError('Please choose a resume file first.');
    if (mode === 'paste' && text.trim().length < 150) return setError('Please paste your full resume text (at least a few lines).');
    setBusy(true);
    setResult(null);
    try {
      const fd = new FormData();
      if (mode === 'upload') fd.append('file', file); else fd.append('text', text);
      fd.append('role', role);
      fd.append('jobDescription', jd);
      const res = await fetch('/api/resume', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Analysis failed');
      setResult(data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const analyzeBtn = <button className="btn btn-primary rc-analyze" disabled={busy}>{busy ? <><span className="spinner" /> Analyzing…</> : <><Icon name="sparkle" size={15} /> Analyze resume</>}</button>;
  const a = result?.analysis;
  return (
    <div className="stack">
      <form className="card rc-card form" onSubmit={submit}>
        <div className="rc-head">
          <span className="rc-ic"><Icon name="file" size={20} /></span>
          <h2>Upload your resume</h2>
        </div>
        <div className="rc-body">
          <div
            className={`drop${over ? ' over' : ''}${file ? ' has-file' : ''}`}
            onClick={() => input.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files?.[0]); }}
            role="button" tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && input.current?.click()}
          >
            <span className="drop-ic"><Icon name={file ? 'check' : 'upload'} size={24} /></span>
            <b>{file ? file.name : 'Drop your resume here, or click to browse'}</b>
            <span className="muted" style={{ fontSize: '.82rem' }}>{file ? `${(file.size / 1024).toFixed(0)} KB · click to change` : 'PDF, DOCX or TXT · up to 5 MB'}</span>
            <input ref={input} type="file" hidden accept=".pdf,.docx,.txt,application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(e) => pick(e.target.files?.[0])} />
          </div>

          <div className="rc-actions">
            <button type="button" className="rc-toggle" onClick={() => setMore((v) => !v)} aria-expanded={more}><Icon name={more ? 'x' : 'plus'} size={14} />{more ? 'Hide job details' : <>Add job details<span className="opt"> (optional)</span></>}</button>
            {!more ? analyzeBtn : null}
          </div>
          {more ? (
            <>
              <div className="rc-fields">
                <div><label htmlFor="role">Target role</label><input id="role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Frontend Developer" maxLength={120} /></div>
                <div><label htmlFor="jd">Job description</label><textarea id="jd" rows={3} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job description for a match score" maxLength={6000} /></div>
              </div>
              <div className="rc-actions end">{analyzeBtn}</div>
            </>
          ) : null}
          {error ? <div className="alert err" role="alert">{error}</div> : null}
          <div className="rc-safe"><Icon name="shield" size={14} />Free · no sign-up · file not stored</div>
        </div>
      </form>
      {afterForm}

      {a ? (
        <div ref={resultRef} className="stack" style={{ scrollMarginTop: 90 }}>
          <div className="rep-hero">
            <div className="score-ring" style={{ '--v': a.overallScore, '--c': scoreColor(a.overallScore) }}><span>{Math.round(a.overallScore)}<small>Overall</small></span></div>
            <div className="score-ring" style={{ '--v': a.atsScore, '--c': scoreColor(a.atsScore), width: 110, height: 110 }}><span style={{ fontSize: '2rem' }}>{Math.round(a.atsScore)}<small>ATS</small></span></div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <h2>Your resume report</h2>
              {a.detectedRole ? <div className="rep-chip">Best fit: {a.detectedRole}</div> : null}
              <p>{a.summary}</p>
            </div>
          </div>

          <div className="res-grid">
            <div className="card pad rep-card">
              <h3 className="rep-h"><Icon name="chart" size={18} />Score breakdown</h3>
              <div className="stack" style={{ gap: 12 }}>
                {Object.entries(a.sectionScores || {}).map(([k, v]) => (
                  <div key={k}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.88rem', fontWeight: 500, marginBottom: 4 }}><span>{LABELS[k] || k}</span><span>{Math.round(v)}</span></div><div className="bar"><i style={{ width: `${Math.max(2, Math.min(100, v))}%`, background: scoreColor(v) }} /></div></div>
                ))}
              </div>
              {a.jobMatch?.score != null ? <div className="notice" style={{ marginTop: 16 }}><b>Job match: {Math.round(a.jobMatch.score)}%</b><br />{a.jobMatch.notes}</div> : null}
            </div>
            <div className="card pad rep-card">
              <h3 className="rep-h"><Icon name="check" size={18} />Strengths</h3>
              <ul className="list-clean">{(a.strengths || []).map((s, i) => <li key={i}><Icon name="check" size={18} style={{ color: 'var(--green)', flex: 'none', marginTop: 3 }} />{s}</li>)}</ul>
            </div>
          </div>

          <div className="card pad rep-card">
            <h3 className="rep-h"><Icon name="trend" size={18} />What to improve</h3>
            <ul className="imp-list imp2-list">
              {(a.improvements || []).map((it, i) => (
                <li key={i} className={`imp2 ${it.priority}`}>
                  <span className="imp2-ic"><Icon name={it.priority === 'high' ? 'alert' : it.priority === 'low' ? 'check' : 'zap'} size={16} /></span>
                  <div><span className="imp2-tag">{it.priority} priority</span><b>{it.issue}</b><p>{it.fix}</p></div>
                </li>
              ))}
            </ul>
          </div>

          {a.missingKeywords?.length ? (
            <div className="card pad rep-card"><h3 className="rep-h"><Icon name="search" size={18} />Missing keywords</h3><div className="tags">{a.missingKeywords.map((k) => <span key={k} className="tag" style={{ background: 'var(--sun-soft)', color: '#9a6200' }}>{k}</span>)}</div></div>
          ) : null}

          {a.rewriteExamples?.length ? (
            <div className="card pad rep-card">
              <h3 className="rep-h"><Icon name="sparkle" size={18} />Suggested rewrites</h3>
              <div className="stack">
                {a.rewriteExamples.map((r, i) => (
                  <div key={i} className="res-grid">
                    <div className="notice warn"><b>Before</b><br />{r.before}</div>
                    <div className="notice" style={{ background: '#e8f7ee', borderColor: '#bfe8cf' }}><b>After</b><br />{r.after}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {a.atsTips?.length ? <div className="card pad rep-card"><h3 className="rep-h"><Icon name="zap" size={18} />ATS tips</h3><ul className="list-clean">{a.atsTips.map((t, i) => <li key={i}><Icon name="zap" size={16} style={{ color: 'var(--cobalt)', flex: 'none', marginTop: 4 }} />{t}</li>)}</ul></div> : null}

          {result.jobs?.length ? (
            <div className="card pad rep-card">
              <h3 className="rep-h"><Icon name="briefcase" size={18} />Jobs that match your skills</h3>
              <div className="mj-list">
                {result.jobs.map((j) => (
                  <Link key={j.slug} href={`/jobs/${j.slug}`} className="mj">
                    <span className="mj-av">{(j.company || j.title || '?').slice(0, 2).toUpperCase()}</span>
                    <span className="mj-t"><b>{j.title}</b><small>{j.company}{j.location ? ` · ${j.location}` : ''}</small></span>
                    <Icon name="arrow" size={16} />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
          <p className="muted" style={{ fontSize: '.82rem' }}>AI feedback is a guide, not a guarantee. Always review suggestions and keep your resume truthful.</p>
        </div>
      ) : null}
    </div>
  );
}
