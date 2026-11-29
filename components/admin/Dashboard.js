'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from './api';
import Icon from '@/components/Icon';
import { formatDate } from '@/lib/utils';

const day = (d) => d.toISOString().slice(0, 10);
const SRC = { whatsapp: 'WhatsApp', search: 'Search engines', direct: 'Direct / unknown', facebook: 'Facebook', instagram: 'Instagram', telegram: 'Telegram', x: 'X (Twitter)', linkedin: 'LinkedIn', youtube: 'YouTube', other: 'Other sites' };

function Skeleton() {
  return <div className="dx"><div className="dx-hero sk" /><div className="dx-stats">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="dx-stat sk" />)}</div><div className="dx-cols"><div className="dx-card sk" style={{ height: 260 }} /><div className="dx-card sk" style={{ height: 260 }} /></div></div>;
}

export default function Dashboard() {
  const [s, setS] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { api('/api/admin/stats').then(setS).catch((e) => setErr(e.message)); }, []);
  if (err) return <div className="alert err">{err}. Check that MONGODB_URI is set and reachable.</div>;
  if (!s) return <Skeleton />;

  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const todo = (s.pending || 0) + (s.unread || 0);

  const stats = [
    ['Live jobs', s.published, 'briefcase', 'blue', '/admin/jobs'],
    ['Job views', s.views, 'eye', 'green', null],
    ['Subscribers', s.subscribers, 'users', 'amber', '/admin/subscribers'],
    ['Articles', s.posts, 'news', 'violet', '/admin/posts'],
  ];

  // last 14 days of new jobs
  const map = Object.fromEntries((s.activity || []).map((a) => [a._id, a.n]));
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (13 - i)); return { k: day(d), n: map[day(d)] || 0, d }; });
  const max = Math.max(1, ...days.map((d) => d.n));
  const total14 = days.reduce((a, d) => a + d.n, 0);
  const topMax = Math.max(1, ...(s.topViewed || []).map((j) => j.views || 0));

  const actions = [
    ['/admin/jobs/new', 'Post a job', 'plus'], ['/admin/posts/new', 'Write article', 'edit'], ['/admin/pages', 'Edit pages', 'file'],
    ['/admin/settings', 'Settings & ads', 'settings'], ['/', 'View website', 'up'],
  ];

  return (
    <div className="dx">
      <section className="dx-hero">
        <div>
          <h1>{greet}, admin</h1>
          <p>{todo ? <>You have <b>{s.pending || 0}</b> job {s.pending === 1 ? 'request' : 'requests'} and <b>{s.unread || 0}</b> unread {s.unread === 1 ? 'message' : 'messages'} waiting.</> : 'You are all caught up. Nothing needs your attention.'}</p>
        </div>
        <div className="dx-hero-actions">
          <Link href="/admin/jobs/new" className="btn btn-sun"><Icon name="plus" size={15} />Post a job</Link>
          {s.pending ? <Link href="/admin/submissions" className="btn dx-ghost"><Icon name="send" size={15} />Review requests</Link> : null}
        </div>
      </section>

      <div className="dx-stats">
        {stats.map(([l, v, ic, tone, href]) => {
          const Card = href ? Link : 'div';
          return <Card key={l} href={href || undefined} className={`dx-stat ${tone}`}><span className="ic"><Icon name={ic} size={20} /></span><div><small>{l}</small><b>{Number(v || 0).toLocaleString('en-IN')}</b></div></Card>;
        })}
      </div>

      {s.visitors ? (
        <section className="dx-card dx-vis">
          <header><h3>Website visitors</h3><span>Unique visitors, anonymous. One person counts once per day.</span></header>
          <div className="dx-vis-top four">
            {[['Today', s.visitors.today], ['Last 7 days', s.visitors.d7], ['Last 30 days', s.visitors.d30], ['All time', s.visitors.total]].map(([l, n]) => (
              <div key={l} className="vtile"><small>{l}</small><b>{Number(n || 0).toLocaleString('en-IN')}</b></div>
            ))}
          </div>
          <div className="dx-vis-body">
            <div>
              <div className="dx-vis-sub">Last 14 days</div>
              <div className="dx-bars vis" role="img" aria-label="Unique visitors per day, last 14 days">
                {(() => { const mx = Math.max(1, ...s.visitors.daily.map((d) => d.n)); return s.visitors.daily.map((d) => (
                  <div key={d.day} className="dx-bar" title={`${d.n} visitors on ${d.day}`}>
                    <i style={{ height: `${Math.max(d.n ? 10 : 4, (d.n / mx) * 100)}%` }} className={d.n ? 'on' : ''} />
                    <small>{d.day.slice(8)}</small>
                  </div>
                )); })()}
              </div>
            </div>
            <div>
              <div className="dx-vis-sub">Where visitors come from (30 days)</div>
              {s.visitors.sources.length ? (
                <ul className="dx-src">
                  {s.visitors.sources.map((r) => (
                    <li key={r._id}>
                      <span>{SRC[r._id] || r._id}</span><em>{r.n}</em>
                      <div className="bar"><i style={{ width: `${Math.max(4, (r.n / s.visitors.sources[0].n) * 100)}%` }} /></div>
                    </li>
                  ))}
                </ul>
              ) : <p className="muted" style={{ margin: 0 }}>Visits will appear here once people start browsing the site.</p>}
            </div>
          </div>
        </section>
      ) : null}

      <div className="dx-attn">
        <Link href="/admin/submissions" className={`dx-a${s.pending ? ' on' : ''}`}><Icon name="send" size={16} /><span>Job requests</span><b>{s.pending || 0}</b></Link>
        <Link href="/admin/messages" className={`dx-a${s.unread ? ' on' : ''}`}><Icon name="inbox" size={16} /><span>Unread messages</span><b>{s.unread || 0}</b></Link>
        <Link href="/admin/jobs" className="dx-a"><Icon name="edit" size={16} /><span>Draft jobs</span><b>{s.drafts || 0}</b></Link>
        <Link href="/admin/jobs" className="dx-a"><Icon name="clock" size={16} /><span>Expired jobs</span><b>{s.expired || 0}</b></Link>
      </div>

      <div className="dx-cols">
        <section className="dx-card chart">
          <header><h3>Jobs posted</h3><span>{total14} in the last 14 days</span></header>
          <div className="dx-bars" role="img" aria-label="Jobs posted per day, last 14 days">
            {days.map((d) => (
              <div key={d.k} className="dx-bar" title={`${d.n} on ${formatDate(d.d)}`}>
                <i style={{ height: `${Math.max(d.n ? 12 : 4, (d.n / max) * 100)}%` }} className={d.n ? 'on' : ''} />
                <small>{d.d.getDate()}</small>
              </div>
            ))}
            {total14 === 0 ? <div className="dx-empty">No jobs posted in the last 14 days</div> : null}
          </div>
        </section>

        <section className="dx-card">
          <header><h3>Most viewed jobs</h3><Link href="/admin/jobs">All jobs</Link></header>
          {s.topViewed?.length ? (
            <ol className="dx-rank">
              {s.topViewed.map((j, i) => (
                <li key={j._id}>
                  <span className="n">{i + 1}</span>
                  <div><b>{j.title}</b><small>{j.company}</small><div className="bar"><i style={{ width: `${Math.max(6, ((j.views || 0) / topMax) * 100)}%` }} /></div></div>
                  <em>{j.views || 0}</em>
                </li>
              ))}
            </ol>
          ) : <p className="muted">No views yet.</p>}
        </section>
      </div>

      <div className="dx-cols three">
        <section className="dx-card">
          <header><h3>Recently posted</h3><Link href="/admin/jobs">View all</Link></header>
          {s.recent?.length ? <ul className="dx-list">{s.recent.map((j) => <li key={j._id}><div><Link href={`/admin/jobs/${j._id}`}><b>{j.title}</b></Link><small>{j.company}</small></div><span className={`pill ${j.status}`}>{j.status}</span></li>)}</ul> : <p className="muted">No jobs yet.</p>}
        </section>
        <section className="dx-card">
          <header><h3>New job requests</h3><Link href="/admin/submissions">Review</Link></header>
          {s.requests?.length ? <ul className="dx-list">{s.requests.map((r) => <li key={r._id}><div><b>{r.title}</b><small>{r.company}</small></div><small>{formatDate(r.createdAt)}</small></li>)}</ul> : <p className="muted">No pending requests.</p>}
        </section>
        <section className="dx-card">
          <header><h3>Latest messages</h3><Link href="/admin/messages">Inbox</Link></header>
          {s.messages?.length ? <ul className="dx-list">{s.messages.map((m) => <li key={m._id}><div><b>{m.name}</b><small>{m.subject || 'No subject'}</small></div>{m.read ? <small>{formatDate(m.createdAt)}</small> : <span className="pill pending">new</span>}</li>)}</ul> : <p className="muted">No messages yet.</p>}
        </section>
      </div>

      <section className="dx-card">
        <header><h3>Quick actions</h3></header>
        <div className="dx-actions">{actions.map(([h, l, ic]) => <Link key={l} href={h} className="dx-act" {...(h === '/' ? { target: '_blank' } : {})}><span><Icon name={ic} size={16} /></span>{l}</Link>)}</div>
      </section>
    </div>
  );
}
