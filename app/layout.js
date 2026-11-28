import './globals.css';
import Script from 'next/script';
import { getSettings } from '@/lib/data';
import { SITE } from '@/lib/constants';

// Content is DB-driven and admin-editable, so render on demand.
export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE.url),
    title: { default: `${s.siteName} – ${s.tagline} | Latest Job Openings & Resume Checker`, template: `%s | ${s.siteName}` },
    description: SITE.description,
    applicationName: s.siteName,
    alternates: { canonical: '/' },
    openGraph: { type: 'website', siteName: s.siteName, title: `${s.siteName} – ${s.tagline}`, description: SITE.description, url: SITE.url, images: [{ url: '/og.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: `${s.siteName} – ${s.tagline}`, description: SITE.description, images: ['/og.png'] },
    robots: { index: true, follow: true },
    verification: s.googleVerification ? { google: s.googleVerification } : undefined,
  };
}

export const viewport = { themeColor: '#1746D1', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }) {
  const s = await getSettings();
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Organization', name: s.siteName, url: SITE.url, logo: `${SITE.url}/vacantra-logo.png`, slogan: s.tagline, sameAs: ['linkedin', 'twitter', 'facebook', 'instagram', 'youtube', 'telegram'].map((k) => s[k]).filter(Boolean) },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: s.siteName, url: SITE.url, potentialAction: { '@type': 'SearchAction', target: `${SITE.url}/jobs?q={search_term_string}`, 'query-input': 'required name=search_term_string' } },
  ];
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap" />
        {jsonLd.map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />)}
      </head>
      <body>
        {children}
        {s.adsVisible && s.adsenseEnabled && s.adsenseClient ? (
          <Script id="adsense" async strategy="afterInteractive" crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${s.adsenseClient}`} />
        ) : null}
        {s.gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${s.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${s.gaId}');`}</Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
