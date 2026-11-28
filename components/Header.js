'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import Icon from './Icon';

const LINKS = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/jobs', label: 'Jobs', icon: 'briefcase' },
  { href: '/resume-checker', label: 'Resume Checker', icon: 'sparkle' },
  { href: '/blog', label: 'Career Advice', icon: 'news' },
  { href: '/saved', label: 'Saved Jobs', icon: 'bookmark' },
  { href: '/about-us', label: 'About Us', icon: 'building' },
  { href: '/contact', label: 'Contact', icon: 'mail' },
];
const NAV = LINKS.filter((l) => !['/saved'].includes(l.href));

export default function Header({ siteName, email, phone }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const active = (h) => (h === '/' ? path === '/' : path === h || path.startsWith(h + '/'));

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('lock', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('lock'); };
  }, [open]);

  return (
    <>
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="container header-in">
          <Logo tagline siteName={siteName} />
          <nav className="nav" aria-label="Main">
            {NAV.map((l) => <Link key={l.href} href={l.href} className={active(l.href) ? 'active' : ''}>{l.label}</Link>)}
          </nav>
          <div className="header-cta">
            <Link href="/saved" className="ib" aria-label="Saved jobs" title="Saved jobs"><Icon name="bookmark" size={16} /></Link>
            <Link href="/post-a-job" className="btn btn-sun btn-sm"><Icon name="plus" size={15} /> Post a Job</Link>
          </div>
          <button className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path className="b1" d="M4 7h16" /><path className="b2" d="M10 12h10" /><path className="b3" d="M4 17h16" /></svg>
          </button>
        </div>
      </header>

      <div className={`drawer-overlay${open ? ' open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside id="drawer" className={`drawer${open ? ' open' : ''}`} aria-label="Menu" aria-hidden={!open}>
        <div className="drawer-head">
          <Logo siteName={siteName} />
          <button className="ib" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="x" size={18} /></button>
        </div>
        <nav className="drawer-links">
          {LINKS.map((l) => <Link key={l.href} href={l.href} className={active(l.href) ? 'active' : ''}><Icon name={l.icon} size={18} />{l.label}</Link>)}
          <Link href="/post-a-job" className={active('/post-a-job') ? 'active' : ''}><Icon name="plus" size={18} />Post a Job</Link>
        </nav>
        <div className="drawer-foot">
          {email ? <a href={`mailto:${email}`}><Icon name="mail" size={15} />{email}</a> : null}
          {phone ? <a href={`tel:${phone.replace(/\s/g, '')}`}><Icon name="phone" size={15} />{phone}</a> : null}
          <Link href="/post-a-job" className="btn btn-sun btn-block">Post a Job</Link>
        </div>
      </aside>
    </>
  );
}
