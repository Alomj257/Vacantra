'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Privacy-friendly visitor counting: no cookies, no personal data. Sends the page path, referrer and utm_source once per page view.
export default function Tracker() {
  const path = usePathname();
  useEffect(() => {
    if (!path || path.startsWith('/admin')) return;
    try {
      const utm = new URLSearchParams(window.location.search).get('utm_source') || '';
      const body = JSON.stringify({ path, ref: document.referrer || '', utm });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
      else fetch('/api/track', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true });
    } catch {}
  }, [path]);
  return null;
}
