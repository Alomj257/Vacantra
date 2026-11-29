import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectDB } from '@/lib/db';
import Visitor from '@/models/Visitor';
import Counter from '@/models/Counter';
import { rateLimit, clientIp } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';
const BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|whatsapp\/|telegrambot|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python|axios|node-fetch/i;

export function sourceOf(ref = '', utm = '', ownHost = '') {
  const u = String(utm || '').toLowerCase();
  if (u) {
    if (/whats|^wa$/.test(u)) return 'whatsapp';
    if (/telegram|^tg$/.test(u)) return 'telegram';
    if (/facebook|^fb$/.test(u)) return 'facebook';
    if (/insta/.test(u)) return 'instagram';
    if (/linkedin/.test(u)) return 'linkedin';
    if (/twitter|^x$/.test(u)) return 'x';
    if (/youtube/.test(u)) return 'youtube';
    if (/google|bing|search/.test(u)) return 'search';
    return u.replace(/[^a-z0-9_-]/g, '').slice(0, 20) || 'other';
  }
  const r = String(ref || '').toLowerCase();
  if (!r) return 'direct';
  if (r.includes('com.whatsapp')) return 'whatsapp'; // Android in-app links
  let host = '';
  try { host = new URL(r).hostname.replace(/^www\./, ''); } catch { return 'other'; }
  if (ownHost && host === ownHost.replace(/^www\./, '')) return 'direct';
  if (/(^|\.)(whatsapp\.com|wa\.me)$/.test(host)) return 'whatsapp';
  if (/(^|\.)(google|bing|duckduckgo|yahoo|yandex|ecosia|baidu)\./.test(host + '.')) return 'search';
  if (/(^|\.)(facebook\.com|fb\.com|fb\.me|m\.facebook\.com)$/.test(host)) return 'facebook';
  if (/(^|\.)instagram\.com$/.test(host)) return 'instagram';
  if (/(^|\.)(t\.me|telegram\.org|telegram\.me)$/.test(host)) return 'telegram';
  if (/(^|\.)(twitter\.com|x\.com|t\.co)$/.test(host)) return 'x';
  if (/(^|\.)(linkedin\.com|lnkd\.in)$/.test(host)) return 'linkedin';
  if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) return 'youtube';
  return 'other';
}

export async function POST(req) {
  try {
    const ua = req.headers.get('user-agent') || '';
    if (!ua || BOT.test(ua)) return new NextResponse(null, { status: 204 });
    const ip = clientIp(req);
    if (!rateLimit(`track:${ip}`, 400, 60 * 60 * 1000).ok) return new NextResponse(null, { status: 204 });
    const b = await req.json().catch(() => ({}));
    const path = String(b.path || '/').slice(0, 200);
    if (path.startsWith('/admin') || path.startsWith('/api')) return new NextResponse(null, { status: 204 });
    const day = new Date().toISOString().slice(0, 10);
    const secret = process.env.AUTH_SECRET || 'visitor-salt';
    const vid = crypto.createHash('sha256').update(`${ip}|${ua}|${day}|${secret}`).digest('hex').slice(0, 24);
    const source = sourceOf(b.ref, b.utm, req.headers.get('host') || '');
    await connectDB();
    const r = await Visitor.updateOne({ day, vid }, { $inc: { pages: 1 }, $setOnInsert: { source, landing: path } }, { upsert: true });
    if (r.upsertedCount) await Counter.updateOne({ key: 'visitors' }, { $inc: { total: 1 } }, { upsert: true });
  } catch (err) {
    console.error('[track]', err.message);
  }
  return new NextResponse(null, { status: 204 });
}
