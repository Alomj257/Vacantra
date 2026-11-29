import Link from 'next/link';
import Logo from './Logo';
import Icon from './Icon';
import { Linkedin, Facebook, Instagram, Youtube, Send } from 'lucide-react';
import Newsletter from './Newsletter';
import { CATEGORIES } from '@/lib/constants';

const XIcon = (p) => <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true" {...p}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
const SOCIAL = [['linkedin', 'LinkedIn', Linkedin], ['twitter', 'X', XIcon], ['facebook', 'Facebook', Facebook], ['instagram', 'Instagram', Instagram], ['youtube', 'YouTube', Youtube], ['telegram', 'Telegram', Send]];

export default function Footer({ settings: s, visitors = 0 }) {
  const year = new Date().getFullYear();
  const wa = s.contactPhone ? `https://wa.me/${s.contactPhone.replace(/\D/g, '')}` : '';
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-news"><Newsletter source="footer" /></div>
        <div className="footer-grid">
          <div>
            <Logo dark tagline siteName={s.siteName} />
            <p className="footer-about">{s.tagline}. Genuine job openings, a free resume checker and practical career advice for every stage of your career.</p>
            <div className="social">
              {SOCIAL.filter(([k]) => s[k]).map(([k, label, Ico]) => <a key={k} data-k={k} href={s[k]} target="_blank" rel="noopener noreferrer me" aria-label={label} title={label}><Ico size={15} /></a>)}
            </div>
          </div>
          <div>
            <h4>Job seekers</h4>
            <div className="footer-links">
              <Link href="/jobs">Browse all jobs</Link>
              <Link href="/jobs?type=Internship">Internships</Link>
              <Link href="/jobs?mode=Remote">Remote jobs</Link>
              <Link href="/resume-checker">Resume checker</Link>
              <Link href="/blog">Career advice</Link>
              <Link href="/saved">Saved jobs</Link>
            </div>
          </div>
          <div>
            <h4>Popular categories</h4>
            <div className="footer-links">
              {CATEGORIES.slice(0, 6).map((c) => <Link key={c} href={`/jobs?category=${encodeURIComponent(c)}`}>{c}</Link>)}
            </div>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            {s.contactEmail ? <a href={`mailto:${s.contactEmail}`}><span className="ic"><Icon name="mail" size={15} /></span>{s.contactEmail}</a> : null}
            {s.contactPhone ? <a href={`tel:${s.contactPhone.replace(/\s/g, '')}`}><span className="ic"><Icon name="phone" size={15} /></span>{s.contactPhone}</a> : null}
            {wa ? <a href={wa} target="_blank" rel="noopener noreferrer"><span className="ic"><Icon name="whatsapp" size={15} /></span>WhatsApp us</a> : null}
            <Link href="/post-a-job" className="btn btn-sun" style={{ marginTop: 10, width: 'fit-content', color: 'var(--navy)' }}><Icon name="plus" size={15} />Post a Job</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {s.siteName}. All rights reserved. We list third-party jobs and never charge job seekers.{visitors > 0 ? <span className="footer-visits"><Icon name="eye" size={13} />{visitors.toLocaleString('en-IN')} visitors</span> : null}</span>
          <nav aria-label="Legal">
            <Link href="/about-us">About</Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-and-conditions">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/cookie-policy">Cookies</Link>
            <Link href="/advertise-with-us">Advertise</Link>
            <Link href="/sitemap.xml">Sitemap</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
