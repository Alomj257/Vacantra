import { headers } from 'next/headers';
import { SITE } from '@/lib/constants';

// Crawlers of search engines and AI assistants that are explicitly welcome on the public site.
const WELCOME = [
  'Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',            // OpenAI (ChatGPT)
  'Google-Extended',                                      // Google Gemini
  'PerplexityBot', 'Perplexity-User',                     // Perplexity
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot',         // Anthropic (Claude)
  'Applebot-Extended', 'CCBot', 'cohere-ai', 'Meta-ExternalAgent', 'MistralAI-User',
];

export default function robots() {
  const host = headers().get('host') || '';

  // Keep *.vercel.app addresses out of search results; only the real domain is indexed.
  if (host.endsWith('.vercel.app')) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }

  return {
    rules: [
      { userAgent: WELCOME, allow: '/', disallow: ['/admin', '/api/'] },
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
      { userAgent: 'Mediapartners-Google', allow: '/' },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}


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


// import { headers } from 'next/headers';
// import { SITE } from '@/lib/constants';

// export default function robots() {
//   const host = headers().get('host') || '';

//   // On any *.vercel.app address: tell every crawler to stay out.
//   if (host.endsWith('.vercel.app')) {
//     return { rules: [{ userAgent: '*', disallow: '/' }] };
//   }

//   // On your real domain: normal indexing.
//   return {
//     rules: [
//       { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
//       { userAgent: 'Mediapartners-Google', allow: '/' },
//     ],
//     sitemap: `${SITE.url}/sitemap.xml`,
//     host: SITE.url,
//   };
// }