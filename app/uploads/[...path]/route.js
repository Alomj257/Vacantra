import { readFile } from 'fs/promises';
import path from 'path';
import { UPLOAD_DIR, MIME } from '@/lib/uploads';

export const dynamic = 'force-dynamic';

// Serves files from the uploads folder at runtime (files added after build are not part of /public).
export async function GET(_req, { params }) {
  const name = params.path?.[params.path.length - 1] || '';
  const ext = name.split('.').pop()?.toLowerCase();
  if (!/^[\w.-]+$/.test(name) || name.includes('..') || !MIME[ext]) return new Response('Not found', { status: 404 });
  try {
    const data = await readFile(path.join(UPLOAD_DIR, name));
    return new Response(data, { headers: { 'Content-Type': MIME[ext], 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
