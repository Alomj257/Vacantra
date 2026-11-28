'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';

const GROUPS = [
  ['Overview', [['/admin', 'Dashboard', 'grid']]],
  ['Content', [['/admin/submissions', 'Job requests', 'send'], ['/admin/jobs', 'Jobs', 'briefcase'], ['/admin/posts', 'Blog posts', 'news'], ['/admin/pages', 'Pages', 'file'], ['/admin/stories', 'Success stories', 'star']]],
  ['Audience', [['/admin/subscribers', 'Subscribers', 'users'], ['/admin/messages', 'Messages', 'inbox']]],
  ['Site', [['/admin/settings', 'Settings & Ads', 'settings']]],
];

export default function AdminShell({ children }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(0);
  const on = (h) => (h === '/admin' ? path === h : path.startsWith(h));
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { fetch('/api/admin/stats').then((r) => (r.ok ? r.json() : null)).then((d) => d && setPending(d.pending || 0)).catch(() => {}); }, [path]);
  useEffect(() => { document.body.classList.toggle('lock', open); return () => document.body.classList.remove('lock'); }, [open]);

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  }
  return (
    <>
      <div className="admin-mobile-bar">
        <button className="menu-btn" style={{ display: 'grid', background: 'rgba(255,255,255,.1)', color: '#fff', borderColor: 'rgba(255,255,255,.2)' }} onClick={() => setOpen(true)} aria-label="Open menu"><Icon name="menu" size={20} /></button>
        <Logo dark href="/admin" size={34} />
      </div>
      <div className={`admin-overlay${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
      <div className="admin-shell">
        <aside className={`admin-side${open ? ' open' : ''}`}>
          <Logo dark href="/admin" size={34} />
          <span className="tagpill">Admin</span>
          {GROUPS.map(([g, items]) => (
            <div key={g} style={{ display: 'grid', gap: 2 }}>
              <div className="grp">{g}</div>
              {items.map(([h, l, ic]) => <Link key={h} href={h} className={`item${on(h) ? ' active' : ''}`}><Icon name={ic} size={17} />{l}{h === '/admin/submissions' && pending ? <span className="nbadge">{pending}</span> : null}</Link>)}
            </div>
          ))}
          <div style={{ marginTop: 'auto', display: 'grid', gap: 2, borderTop: '1px solid rgba(255,255,255,.1)', paddingTop: 8 }}>
            <Link href="/" target="_blank" className="item"><Icon name="external" size={17} />View website</Link>
            <button onClick={logout} className="item"><Icon name="logout" size={17} />Log out</button>
          </div>
        </aside>
        <div className="admin-main">{children}</div>
      </div>
    </>
  );
}
