import Link from 'next/link';

// Vacantra logo (image). `dark` = for dark backgrounds (white wordmark). `size` = height in px.
export default function Logo({ dark = false, href = '/', siteName = 'Vacantra', size, tagline = false }) {
  const h = size || (tagline ? 52 : 48);
  const inner = (
    <img
      className="logo-img" src={dark ? '/vacantra-logo-light.png' : '/vacantra-logo.png'} alt={siteName}
      height={h} width={Math.round(h * 3.35)} style={{ '--lh': `${h}px` }} decoding="async"
    />
  );
  const cls = `logo${dark ? ' on-dark' : ''}`;
  return href ? <Link href={href} className={cls} aria-label={`${siteName} home`}>{inner}</Link> : <span className={cls}>{inner}</span>;
}
