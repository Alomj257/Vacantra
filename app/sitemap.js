import { SITE } from '@/lib/constants';
import { safe } from '@/lib/db';
import Job from '@/models/Job';
import Post from '@/models/Post';
import Page from '@/models/Page';
import { DEFAULT_PAGES } from '@/lib/defaultPages';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const u = (p) => `${SITE.url}${p}`;
  const now = new Date();
  const [jobs, posts, pages] = await Promise.all([
    safe(() => Job.find({ status: 'published' }).select('slug updatedAt').sort({ createdAt: -1 }).limit(5000).lean(), []),
    safe(() => Post.find({ status: 'published' }).select('slug updatedAt').lean(), []),
    safe(() => Page.find({ status: 'published' }).select('slug updatedAt').lean(), []),
  ]);
  const staticRoutes = [
    ['/', 1, 'daily'], ['/jobs', 0.9, 'hourly'], ['/resume-checker', 0.8, 'monthly'], ['/blog', 0.7, 'weekly'], ['/contact', 0.4, 'yearly'], ['/post-a-job', 0.5, 'yearly'],
  ].map(([p, priority, changeFrequency]) => ({ url: u(p), lastModified: now, changeFrequency, priority }));

  const pageSlugs = new Set([...Object.keys(DEFAULT_PAGES), ...pages.map((p) => p.slug)]);
  return [
    ...staticRoutes,
    ...[...pageSlugs].map((slug) => ({ url: u(`/${slug}`), lastModified: now, changeFrequency: 'yearly', priority: 0.3 })),
    ...jobs.map((j) => ({ url: u(`/jobs/${j.slug}`), lastModified: j.updatedAt, changeFrequency: 'weekly', priority: 0.8 })),
    ...posts.map((p) => ({ url: u(`/blog/${p.slug}`), lastModified: p.updatedAt, changeFrequency: 'monthly', priority: 0.6 })),
  ];
}
