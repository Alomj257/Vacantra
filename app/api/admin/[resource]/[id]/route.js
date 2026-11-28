import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { RESOURCES, uniqueSlug } from '@/lib/resources';
import { notifySubscribers } from '@/lib/notify';

export const dynamic = 'force-dynamic';

async function guard(params) {
  if (!(await requireAdmin())) return { res: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  const cfg = RESOURCES[params.resource];
  if (!cfg) return { res: NextResponse.json({ error: 'Not found' }, { status: 404 }) };
  if (!mongoose.isValidObjectId(params.id)) return { res: NextResponse.json({ error: 'Invalid id' }, { status: 400 }) };
  await connectDB();
  return { cfg };
}

export async function GET(_req, { params }) {
  const { cfg, res } = await guard(params);
  if (res) return res;
  const item = await cfg.Model.findById(params.id).lean();
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ item: JSON.parse(JSON.stringify(item)) });
}

export async function PUT(req, { params }) {
  const { cfg, res } = await guard(params);
  if (res) return res;
  try {
    const raw = await req.json();
    const body = cfg.clean(raw);
    // Keep the existing slug stable unless a page slug was explicitly edited.
    if (cfg.slugFrom && params.resource === 'pages' && body.slug) {
      body.slug = await uniqueSlug(cfg.Model, body.slug, params.id);
    } else {
      delete body.slug;
    }
    const item = await cfg.Model.findByIdAndUpdate(params.id, body, { new: true, runValidators: true }).lean();
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    const kind = params.resource === 'jobs' ? 'job' : params.resource === 'posts' ? 'post' : null;
    const notify = kind && item.status === 'published' && !item.notifiedAt ? await notifySubscribers(kind, item._id).catch((e) => ({ status: 'error', message: `Published, but emailing subscribers failed: ${e.message}` })) : null;
    return NextResponse.json({ item: JSON.parse(JSON.stringify(item)), notify });
  } catch (err) {
    const msg = err.name === 'ValidationError' ? Object.values(err.errors).map((e) => e.message).join(', ') : err.message;
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

export async function DELETE(_req, { params }) {
  const { cfg, res } = await guard(params);
  if (res) return res;
  await cfg.Model.findByIdAndDelete(params.id);
  return NextResponse.json({ ok: true });
}
