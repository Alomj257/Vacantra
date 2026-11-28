'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (!localStorage.getItem('vacantra_cookie')) setShow(true); } catch {}
  }, []);
  if (!show) return null;
  const set = (v) => { try { localStorage.setItem('vacantra_cookie', v); } catch {} setShow(false); };
  return (
    <div className="cookie" role="dialog" aria-label="Cookie notice">
      <p>
        We use cookies to run the site, measure traffic and show ads (including Google AdSense). Read our <Link href="/cookie-policy">Cookie Policy</Link> and <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
      <div className="cookie-actions">
        <button className="btn btn-sun btn-sm" onClick={() => set('accepted')}>Accept</button>
        <button className="btn btn-sm cookie-alt" onClick={() => set('essential')}>Essential only</button>
      </div>
    </div>
  );
}
