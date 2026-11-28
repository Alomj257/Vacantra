import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import crypto from 'crypto';

export const COOKIE_NAME = 'vacantra_admin';

const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET || '');

export async function signToken(email) {
  return new SignJWT({ role: 'admin', email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret());
}

export async function verifyToken(token) {
  try {
    if (!process.env.AUTH_SECRET) return null;
    const { payload } = await jwtVerify(token, secret());
    return payload;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

const hash = (v) => crypto.createHash('sha256').update(String(v)).digest();

export function checkCredentials(email, password) {
  const e = process.env.ADMIN_EMAIL;
  const p = process.env.ADMIN_PASSWORD;
  if (!e || !p) return false;
  const okEmail = crypto.timingSafeEqual(hash(String(email).toLowerCase().trim()), hash(e.toLowerCase().trim()));
  const okPass = crypto.timingSafeEqual(hash(password), hash(p));
  return okEmail && okPass;
}
