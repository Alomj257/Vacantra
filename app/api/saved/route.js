import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Job from '@/models/Job';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const { slugs = [] } = await req.json().catch(() => ({}));
  const list = (Array.isArray(slugs) ? slugs : []).map(String).slice(0, 60);
  if (!list.length) return NextResponse.json({ items: [] });
  try {
    await connectDB();
    const items = await Job.find({ slug: { $in: list }, status: 'published' }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ items: JSON.parse(JSON.stringify(items)) });
  } catch {
    return NextResponse.json({ items: [] });
  }
}
