import { NextResponse } from 'next/server';
import { mkdir, writeFile, readdir, stat, unlink } from 'fs/promises';
import path from 'path';
import { requireAdmin } from '@/lib/auth';
import { UPLOAD_DIR, sniff } from '@/lib/uploads';
import { slugify } from '@/lib/utils';
import { connectDB } from '@/lib/db';
import Job from '@/models/Job';

export const dynamic = 'force-dynamic';
const MAX = 2 * 1024 * 1024;

// Upload a company logo / image into the /uploads folder. Served publicly at /uploads/<file>.
export async function POST(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const form = await req.formData();
    const file = form.get('file');
    if (!file || typeof file !== 'object' || !file.size) return NextResponse.json({ error: 'Choose an image file.' }, { status: 400 });
    if (file.size > MAX) return NextResponse.json({ error: 'Image is too large (max 2 MB).' }, { status: 400 });
    const buf = Buffer.from(await file.arrayBuffer());
    const ext = sniff(buf);
    if (!ext) return NextResponse.json({ error: 'Only PNG, JPG, WEBP or GIF images are allowed.' }, { status: 400 });
    const base = slugify(String(file.name || 'logo').replace(/\.[^.]+$/, '')) || 'logo';
    const name = `${Date.now().toString(36)}-${base}.${ext}`;
    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, name), buf);
    return NextResponse.json({ url: `/uploads/${name}`, name });
  } catch (err) {
    console.error('[upload]', err.message);
    return NextResponse.json({ error: 'Upload failed. Check that the uploads folder is writable.' }, { status: 500 });
  }
}

// List recent uploads so the same logo can be reused across jobs.
export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const names = (await readdir(UPLOAD_DIR)).filter((n) => /\.(png|jpe?g|gif|webp)$/i.test(n));
    const rows = await Promise.all(names.map(async (n) => ({ n, t: (await stat(path.join(UPLOAD_DIR, n))).mtimeMs })));
    rows.sort((a, b) => b.t - a.t);
    let usage = {};
    try {
      await connectDB();
      const agg = await Job.aggregate([{ $match: { companyLogo: { $regex: '^/uploads/' } } }, { $group: { _id: '$companyLogo', n: { $sum: 1 } } }]);
      usage = Object.fromEntries(agg.map((a) => [a._id, a.n]));
    } catch {}
    return NextResponse.json({ items: rows.slice(0, 60).map((r) => `/uploads/${r.n}`), usage });
  } catch {
    return NextResponse.json({ items: [] });
  }
}

// Delete an uploaded image. If jobs still use it we answer 409 with the count; send ?force=1 to delete anyway.
export async function DELETE(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const name = path.basename(String(searchParams.get('name') || ''));
  if (!/^[a-z0-9._-]+\.(png|jpe?g|gif|webp)$/i.test(name)) return NextResponse.json({ error: 'Invalid file name.' }, { status: 400 });
  try {
    await connectDB();
    const used = await Job.countDocuments({ companyLogo: `/uploads/${name}` });
    if (used && searchParams.get('force') !== '1') return NextResponse.json({ error: 'Image is in use.', used }, { status: 409 });
    await unlink(path.join(UPLOAD_DIR, name)).catch(() => {});
    if (used) await Job.updateMany({ companyLogo: `/uploads/${name}` }, { $set: { companyLogo: '' } });
    return NextResponse.json({ ok: true, used });
  } catch (err) {
    console.error('[upload:delete]', err.message);
    return NextResponse.json({ error: 'Could not delete the image.' }, { status: 500 });
  }
}
