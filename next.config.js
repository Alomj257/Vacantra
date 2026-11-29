// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   poweredByHeader: false,
//   experimental: {
//     serverComponentsExternalPackages: ['mongoose', 'pdf-parse', 'mammoth'],
//   },
//   async headers() {
//     return [
//       {
//         source: '/:path*',
//         headers: [
//           { key: 'X-Content-Type-Options', value: 'nosniff' },
//           { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
//           { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
//         ],
//       },
//     ];
//   },
// };

// module.exports = nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    serverComponentsExternalPackages: ['mongoose', 'pdf-parse', 'mammoth'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      // Block indexing on any *.vercel.app address (production alias and preview deployments).
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

module.exports = nextConfig;