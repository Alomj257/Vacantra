import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Message from '@/models/Message';
import { rateLimit, clientIp } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';
const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req) {
  const rl = rateLimit(`contact:${clientIp(req)}`, 5, 60 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 });
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ message: 'Thanks! We will get back to you soon.' }); // honeypot
  const name = String(b.name || '').trim();
  const email = String(b.email || '').trim().toLowerCase();
  const message = String(b.message || '').trim();
  if (!name || !EMAIL_RX.test(email) || message.length < 10) return NextResponse.json({ error: 'Please fill in your name, a valid email and a message (10+ characters).' }, { status: 400 });
  try {
    await connectDB();
    await Message.create({ name: name.slice(0, 100), email, subject: String(b.subject || '').slice(0, 160), message: message.slice(0, 4000) });
    return NextResponse.json({ message: 'Thanks! We will get back to you soon.' });
  } catch (err) {
    console.error('[contact]', err.message);
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 500 });
  }
}
