import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import Page from '@/models/Page';
import { DEFAULT_PAGES } from '@/lib/defaultPages';

export const dynamic = 'force-dynamic';

// Copies the built-in pages (About, Privacy, Terms, Disclaimer, Cookie Policy, Advertise) into the database
// so they can be edited in Admin -> Pages. Existing pages are never overwritten.
export async function POST() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    await connectDB();
    let added = 0;
    for (const [slug, p] of Object.entries(DEFAULT_PAGES)) {
      const r = await Page.updateOne({ slug }, { $setOnInsert: { slug, title: p.title, content: p.content, metaDescription: p.metaDescription || '', showInFooter: true, status: 'published' } }, { upsert: true });
      if (r.upsertedCount) added += 1;
    }
    return NextResponse.json({ added, total: Object.keys(DEFAULT_PAGES).length });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
