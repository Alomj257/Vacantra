import crypto from 'crypto';

// Minimal Cloudinary client (no SDK needed). Configure with CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET.
const cfg = () => ({ cloud: process.env.CLOUDINARY_CLOUD_NAME, key: process.env.CLOUDINARY_API_KEY, secret: process.env.CLOUDINARY_API_SECRET });
export const cloudinaryEnabled = () => { const c = cfg(); return Boolean(c.cloud && c.key && c.secret); };
export const CLOUD_FOLDER = process.env.CLOUDINARY_FOLDER || 'vacantra';
export const isCloudinaryUrl = (u) => /^https:\/\/res\.cloudinary\.com\//.test(String(u || ''));

const sign = (params, secret) => crypto.createHash('sha1')
  .update(Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&') + secret).digest('hex');

// Serve a smaller, auto-format version (WebP/AVIF when the browser supports it).
export function optimizeUrl(url, t = 'f_auto,q_auto,c_limit,w_800') {
  return String(url).replace('/upload/', `/upload/${t}/`);
}

// Turn a stored Cloudinary URL back into its public_id (handles transformations, version and extension).
export function publicIdFromUrl(url) {
  const m = String(url || '').match(/\/upload\/(.+)$/);
  if (!m) return null;
  const parts = m[1].split('/');
  while (parts.length > 1 && (/^v\d+$/.test(parts[0]) || /^[a-z]{1,3}_[^/]*$/.test(parts[0]))) parts.shift();
  return parts.join('/').replace(/\.[a-z0-9]+$/i, '');
}

export async function cloudinaryUpload(buf, { publicId, mime = 'image/png' }) {
  const { cloud, key, secret } = cfg();
  const params = { folder: CLOUD_FOLDER, public_id: publicId, timestamp: Math.floor(Date.now() / 1000) };
  const fd = new FormData();
  fd.append('file', new Blob([buf], { type: mime }), 'upload');
  Object.entries({ ...params, api_key: key, signature: sign(params, secret) }).forEach(([k, v]) => fd.append(k, String(v)));
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body: fd });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d?.error?.message || 'Cloudinary upload failed');
  return { url: optimizeUrl(d.secure_url), publicId: d.public_id };
}

export async function cloudinaryList(max = 60) {
  const { cloud, key, secret } = cfg();
  const q = new URLSearchParams({ prefix: `${CLOUD_FOLDER}/`, max_results: String(max), direction: 'desc' });
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/image/upload?${q}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}` },
    cache: 'no-store',
  });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d?.error?.message || 'Could not list Cloudinary images');
  return (d.resources || []).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).map((r) => optimizeUrl(r.secure_url));
}

export async function cloudinaryDestroy(publicId) {
  const { cloud, key, secret } = cfg();
  const params = { public_id: publicId, timestamp: Math.floor(Date.now() / 1000), invalidate: 'true' };
  const fd = new FormData();
  Object.entries({ ...params, api_key: key, signature: sign(params, secret) }).forEach(([k, v]) => fd.append(k, String(v)));
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/destroy`, { method: 'POST', body: fd });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d?.error?.message || 'Could not delete the Cloudinary image');
  return d;
}
