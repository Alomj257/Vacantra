import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { RESOURCES, uniqueSlug } from '@/lib/resources';
import { escapeRegex } from '@/lib/utils';
import { notifySubscribers } from '@/lib/notify';

export const dynamic = 'force-dynamic';

const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

export async function GET(req, { params }) {
  if (!(await requireAdmin())) return unauthorized();
  const cfg = RESOURCES[params.resource];
  if (!cfg) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  try {
    await connectDB();
    const sp = new URL(req.url).searchParams;
    const q = sp.get('q')?.trim();
    const status = sp.get('status');
    const page = Math.max(1, Number(sp.get('page')) || 1);
    const limit = Math.min(100, Number(sp.get('limit')) || 20);

    const filter = {};
    if (q && cfg.search) filter.$or = cfg.search.map((f) => ({ [f]: { $regex: escapeRegex(q), $options: 'i' } }));
    if (status && cfg.statusField) filter[cfg.statusField] = status;

    if (sp.get('format') === 'csv' && params.resource === 'subscribers') {
      const all = await cfg.Model.find(filter).sort({ createdAt: -1 }).lean();
      const csv = ['email,subscribed_at,active', ...all.map((s) => `${s.email},${new Date(s.createdAt).toISOString()},${s.active}`)].join('\n');
      return new NextResponse(csv, {
        headers: { 'Content-Type': 'text/csv', 'Content-Disposition': 'attachment; filename="subscribers.csv"' },
      });
    }

    const [items, total] = await Promise.all([
      cfg.Model.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      cfg.Model.countDocuments(filter),
    ]);
    return NextResponse.json({ items: JSON.parse(JSON.stringify(items)), total, page, pages: Math.max(1, Math.ceil(total / limit)) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req, { params }) {
  if (!(await requireAdmin())) return unauthorized();
  const cfg = RESOURCES[params.resource];
  if (!cfg) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  try {
    await connectDB();
    const body = cfg.clean(await req.json());
    const invalid = cfg.validate?.(body);
    if (invalid) return NextResponse.json({ error: invalid }, { status: 400 });
    if (cfg.slugFrom) body.slug = await uniqueSlug(cfg.Model, cfg.slugFrom(body));
    const doc = await cfg.Model.create(body);
    const kind = params.resource === 'jobs' ? 'job' : params.resource === 'posts' ? 'post' : null;
    const notify = kind && doc.status === 'published' ? await notifySubscribers(kind, doc._id).catch((e) => ({ status: 'error', message: `Published, but emailing subscribers failed: ${e.message}` })) : null;
    return NextResponse.json({ item: JSON.parse(JSON.stringify(doc)), notify }, { status: 201 });
  } catch (err) {
    const msg = err.name === 'ValidationError' ? Object.values(err.errors).map((e) => e.message).join(', ') : err.message;
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
