import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Subscriber from '@/models/Subscriber';
import { rateLimit, clientIp } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';
const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req) {
  const rl = rateLimit(`nl:${clientIp(req)}`, 6, 60 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
  const { email = '', source = 'website' } = await req.json().catch(() => ({}));
  const clean = String(email).trim().toLowerCase();
  if (!EMAIL_RX.test(clean) || clean.length > 120) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  try {
    await connectDB();
    const existing = await Subscriber.findOne({ email: clean });
    if (existing) {
      if (!existing.active) await Subscriber.updateOne({ _id: existing._id }, { active: true });
      return NextResponse.json({ message: 'You are already on the list. Thank you!' });
    }
    await Subscriber.create({ email: clean, source: String(source).slice(0, 30) });
    return NextResponse.json({ message: 'Subscribed! Watch your inbox for fresh jobs.' });
  } catch (err) {
    console.error('[newsletter]', err.message);
    return NextResponse.json({ error: 'Could not subscribe right now. Please try again.' }, { status: 500 });
  }
}
