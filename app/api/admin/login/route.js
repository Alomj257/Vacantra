import { NextResponse } from 'next/server';
import { checkCredentials, signToken, COOKIE_NAME } from '@/lib/auth';
import { rateLimit, clientIp } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const rl = rateLimit(`login:${clientIp(req)}`, 8, 15 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: 'Too many attempts. Try again later.' }, { status: 429 });

  if (!process.env.AUTH_SECRET || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Admin credentials are not configured on the server (.env.local).' }, { status: 500 });
  }

  const { email = '', password = '' } = await req.json().catch(() => ({}));
  if (!checkCredentials(email, password)) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  const token = await signToken(email);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
