import { NextResponse } from 'next/server';
import { mkdir, writeFile, readdir, stat, unlink } from 'fs/promises';
import path from 'path';
import { requireAdmin } from '@/lib/auth';
import { UPLOAD_DIR, sniff, MIME } from '@/lib/uploads';
import { cloudinaryEnabled, cloudinaryUpload, cloudinaryList, cloudinaryDestroy, isCloudinaryUrl, publicIdFromUrl } from '@/lib/cloudinary';
import { slugify } from '@/lib/utils';
import { connectDB } from '@/lib/db';
import Job from '@/models/Job';
import Story from '@/models/Story';

export const dynamic = 'force-dynamic';
const MAX = 2 * 1024 * 1024;

// Upload an image. Goes to Cloudinary when CLOUDINARY_* env vars are set, otherwise to the local /uploads folder.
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
    const name = `${Date.now().toString(36)}-${base}`;

    if (cloudinaryEnabled()) {
      const r = await cloudinaryUpload(buf, { publicId: name, mime: MIME[ext] });
      return NextResponse.json({ url: r.url, name: r.publicId, storage: 'cloudinary' });
    }
    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, `${name}.${ext}`), buf);
    return NextResponse.json({ url: `/uploads/${name}.${ext}`, name: `${name}.${ext}`, storage: 'local' });
  } catch (err) {
    console.error('[upload]', err.message);
    return NextResponse.json({ error: cloudinaryEnabled() ? `Upload failed: ${err.message}` : 'Upload failed. Check that the uploads folder is writable.' }, { status: 500 });
  }
}

// List recent images (so a logo can be reused) with how many jobs use each.
export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    let items = [];
    if (cloudinaryEnabled()) {
      items = await cloudinaryList(60);
    } else {
      const names = (await readdir(UPLOAD_DIR)).filter((n) => /\.(png|jpe?g|gif|webp)$/i.test(n));
      const rows = await Promise.all(names.map(async (n) => ({ n, t: (await stat(path.join(UPLOAD_DIR, n))).mtimeMs })));
      rows.sort((a, b) => b.t - a.t);
      items = rows.slice(0, 60).map((r) => `/uploads/${r.n}`);
    }
    let usage = {};
    try {
      await connectDB();
      const agg = await Job.aggregate([{ $match: { companyLogo: { $nin: ['', null] } } }, { $group: { _id: '$companyLogo', n: { $sum: 1 } } }]);
      usage = Object.fromEntries(agg.map((a) => [a._id, a.n]));
    } catch {}
    return NextResponse.json({ items, usage, storage: cloudinaryEnabled() ? 'cloudinary' : 'local' });
  } catch (err) {
    return NextResponse.json({ items: [], usage: {}, error: err.message });
  }
}

// Delete an image. If jobs/stories still use it we answer 409 with the count; send &force=1 to delete anyway.
export async function DELETE(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  let url = String(searchParams.get('url') || '');
  if (!url && searchParams.get('name')) url = `/uploads/${path.basename(String(searchParams.get('name')))}`;
  const local = /^\/uploads\/[a-z0-9._-]+\.(png|jpe?g|gif|webp)$/i.test(url);
  if (!local && !isCloudinaryUrl(url)) return NextResponse.json({ error: 'Invalid image.' }, { status: 400 });
  try {
    await connectDB();
    const used = (await Job.countDocuments({ companyLogo: url })) + (await Story.countDocuments({ photo: url }));
    if (used && searchParams.get('force') !== '1') return NextResponse.json({ error: 'Image is in use.', used }, { status: 409 });
    if (local) await unlink(path.join(UPLOAD_DIR, path.basename(url))).catch(() => {});
    else {
      const id = publicIdFromUrl(url);
      if (id) await cloudinaryDestroy(id);
    }
    if (used) {
      await Job.updateMany({ companyLogo: url }, { $set: { companyLogo: '' } });
      await Story.updateMany({ photo: url }, { $set: { photo: '' } });
    }
    return NextResponse.json({ ok: true, used });
  } catch (err) {
    console.error('[upload:delete]', err.message);
    return NextResponse.json({ error: 'Could not delete the image.' }, { status: 500 });
  }
}
