import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import Setting from '@/models/Setting';
import { DEFAULT_SETTINGS } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const doc = await Setting.findOne({ key: 'site' }).lean();
  return NextResponse.json({ item: { ...DEFAULT_SETTINGS, ...(doc ? JSON.parse(JSON.stringify(doc)) : {}) } });
}

export async function PUT(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    await connectDB();
    const { _id, __v, createdAt, updatedAt, key, ...body } = await req.json();
    const item = await Setting.findOneAndUpdate({ key: 'site' }, { ...body, key: 'site' }, { new: true, upsert: true, runValidators: true }).lean();
    return NextResponse.json({ item: JSON.parse(JSON.stringify(item)) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
