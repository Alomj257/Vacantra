import { safe, plain } from '@/lib/db';
import Job from '@/models/Job';
import Story from '@/models/Story';
import Counter from '@/models/Counter';
import Visitor from '@/models/Visitor';
import Post from '@/models/Post';
import Page from '@/models/Page';
import Setting from '@/models/Setting';
import { escapeRegex } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

// Jobs that are published and not past their deadline.
const activeFilter = () => ({
  status: 'published',
  $or: [{ deadline: null }, { deadline: { $exists: false } }, { deadline: { $gte: startOfToday() } }],
});

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export const DEFAULT_SETTINGS = {
  siteName: 'Vacantra',
  tagline: 'Where Opportunity Meets Ambition',
  contactEmail: 'info.vacantra@gmail.com',
  contactPhone: '+917086955187',
  address: 'Kolkata, West Bengal, India',
  officeHours: 'Mon to Sat, 10:00 AM to 6:00 PM IST',
  showVisitorCount: false,
  adsVisible: true,
  showPlaceholders: true,
  inlineProvider: 'adsense',
  sidebarProvider: 'adsterra',
  adsenseEnabled: false,
  adsenseClient: '',
  slotInline: '',
  slotSidebar: '',
  adsTxt: '',
  adsterraInlineCode: '',
  adsterraInlineW: 728,
  adsterraInlineH: 90,
  adsterraSidebarCode: '',
  adsterraSidebarW: 300,
  adsterraSidebarH: 250,
  gaId: '',
  googleVerification: '',
  linkedin: '', twitter: '', facebook: '', instagram: '', youtube: '', telegram: '',
};

export async function getSettings() {
  const doc = await safe(() => Setting.findOne({ key: 'site' }).lean(), null);
  const merged = { ...DEFAULT_SETTINGS, ...(doc ? plain(doc) : {}) };
  // Never leave the public contact details blank.
  for (const k of ['siteName', 'tagline', 'contactEmail', 'contactPhone']) if (!merged[k]) merged[k] = DEFAULT_SETTINGS[k];
  return merged;
}

export async function searchJobs(params = {}) {
  const { q, location, category, type, mode, level, page = 1, limit = 12, includeExpired = false } = params;
  const filter = includeExpired ? { status: 'published' } : activeFilter();
  const and = [];
  if (q) {
    const rx = new RegExp(escapeRegex(q), 'i');
    and.push({ $or: [{ title: rx }, { company: rx }, { skills: rx }, { shortDescription: rx }, { category: rx }] });
  }
  if (location) {
    const rx = new RegExp(escapeRegex(location), 'i');
    and.push({ $or: [{ location: rx }, ...(/remote/i.test(location) ? [{ workMode: 'Remote' }] : [])] });
  }
  if (category) and.push({ category });
  if (type) and.push({ jobType: type });
  if (mode) and.push({ workMode: mode });
  if (level) and.push({ experienceLevel: level });
  const query = and.length ? { $and: [filter, ...and] } : filter;

  return safe(
    async () => {
      const [items, total] = await Promise.all([
        Job.find(query)
          .sort({ featured: -1, createdAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit)
          .lean(),
        Job.countDocuments(query),
      ]);
      return { items: plain(items), total, pages: Math.max(1, Math.ceil(total / limit)), page };
    },
    { items: [], total: 0, pages: 1, page }
  );
}

export async function getLatestJobs(limit = 8, extra = {}) {
  return safe(async () => plain(await Job.find({ ...activeFilter(), ...extra }).sort({ featured: -1, createdAt: -1 }).limit(limit).lean()), []);
}

export async function getJobBySlug(slug) {
  return safe(async () => {
    const job = await Job.findOneAndUpdate({ slug, status: 'published' }, { $inc: { views: 1 } }, { new: true }).lean();
    return job ? plain(job) : null;
  }, null);
}

export async function getRelatedJobs(job, limit = 4) {
  const want = Math.max(limit, 3);
  return safe(async () => {
    const base = { ...activeFilter(), slug: { $ne: job.slug } };
    const near = await Job.find({ ...base, $or: [{ category: job.category }, { company: job.company }] }).sort({ createdAt: -1 }).limit(want).lean();
    if (near.length >= want) return plain(near);
    // Not enough close matches: top up with the latest jobs so the section always has at least 3.
    const have = near.map((j) => j._id);
    const more = await Job.find({ ...base, _id: { $nin: have } }).sort({ createdAt: -1 }).limit(want - near.length).lean();
    return plain([...near, ...more]);
  }, []);
}

export async function getCategoryCounts() {
  const rows = await safe(
    () => Job.aggregate([{ $match: activeFilter() }, { $group: { _id: '$category', count: { $sum: 1 } } }]),
    []
  );
  const map = Object.fromEntries(rows.map((r) => [r._id, r.count]));
  return CATEGORIES.map((c) => ({ name: c, count: map[c] || 0 }));
}

export async function getCompanies(limit = 60) {
  return safe(
    () =>
      Job.aggregate([
        { $match: activeFilter() },
        { $group: { _id: '$company', count: { $sum: 1 }, logo: { $first: '$companyLogo' }, location: { $first: '$location' } } },
        { $sort: { count: -1, _id: 1 } },
        { $limit: limit },
      ]).then((r) => plain(r)),
    []
  );
}

export async function getStats() {
  return safe(async () => {
    const [jobs, companies] = await Promise.all([Job.countDocuments(activeFilter()), Job.distinct('company', activeFilter())]);
    return { jobs, companies: companies.length };
  }, { jobs: 0, companies: 0 });
}

export async function getPosts({ limit = 12, page = 1, category, q } = {}) {
  const filter = { status: 'published', ...(category ? { category } : {}) };
  const term = String(q || '').trim().slice(0, 80).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (term) { const rx = new RegExp(term, 'i'); filter.$or = [{ title: rx }, { excerpt: rx }, { category: rx }]; }
  return safe(
    async () => {
      const [items, total] = await Promise.all([
        Post.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).select('-content').lean(),
        Post.countDocuments(filter),
      ]);
      return { items: plain(items), total, pages: Math.max(1, Math.ceil(total / limit)) };
    },
    { items: [], total: 0, pages: 1 }
  );
}

export async function getPostBySlug(slug) {
  return safe(async () => {
    const p = await Post.findOne({ slug, status: 'published' }).lean();
    return p ? plain(p) : null;
  }, null);
}

export async function getPageBySlug(slug) {
  return safe(async () => {
    const p = await Page.findOne({ slug, status: 'published' }).lean();
    return p ? plain(p) : null;
  }, null);
}

export async function getVisitorTotal() {
  return safe(async () => {
    const [c, n] = await Promise.all([Counter.findOne({ key: 'visitors' }).lean(), Visitor.estimatedDocumentCount()]);
    return Math.max(c?.total || 0, n || 0);
  }, 0);
}

export async function getFooterPages() {
  return safe(async () => plain(await Page.find({ status: 'published', showInFooter: true }).select('title slug').lean()), []);
}

export async function getStories(limit = 6) {
  return safe(async () => plain(await Story.find({ status: 'published' }).sort({ order: 1, createdAt: -1 }).limit(limit).lean()), []);
}
