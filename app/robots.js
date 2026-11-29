// import { SITE } from '@/lib/constants';

// export default function robots() {
//   return {
//     rules: [
//       { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
//       { userAgent: 'Mediapartners-Google', allow: '/' },
//     ],
//     sitemap: `${SITE.url}/sitemap.xml`,
//     host: SITE.url,
//   };
// }

import { headers } from 'next/headers';
import { SITE } from '@/lib/constants';

export default function robots() {
  const host = headers().get('host') || '';

  // On any *.vercel.app address: tell every crawler to stay out.
  if (host.endsWith('.vercel.app')) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }

  // On your real domain: normal indexing.
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
      { userAgent: 'Mediapartners-Google', allow: '/' },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}