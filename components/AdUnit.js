'use client';
import { useEffect, useRef } from 'react';

// Renders a real AdSense unit. Only mounted when AdSense is enabled and configured.
export default function AdUnit({ client, slot, format = 'auto', responsive = true }) {
  const ref = useRef(null);
  useEffect(() => {
    try {
      if (ref.current && !ref.current.dataset.adsbygoogleStatus) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch {}
  }, []);
  return (
    <ins ref={ref} className="adsbygoogle" style={{ display: 'block' }} data-ad-client={client} data-ad-slot={slot} data-ad-format={format} data-full-width-responsive={responsive ? 'true' : 'false'} />
  );
}
