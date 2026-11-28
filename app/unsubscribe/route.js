import { connectDB } from '@/lib/db';
import Subscriber from '@/models/Subscriber';
import { unsubToken } from '@/lib/notify';

export const dynamic = 'force-dynamic';
const page = (title, body, status = 200) => new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head><body style="margin:0;font-family:Arial,Helvetica,sans-serif;background:#f4f5f0;color:#17233c;display:grid;place-items:center;min-height:100vh"><div style="background:#fff;border:1px solid #e4e6dd;border-radius:14px;padding:28px;max-width:420px;margin:16px;text-align:center"><h1 style="font-size:1.3rem;margin:0 0 8px">${title}</h1><p style="color:#64718a;margin:0 0 16px">${body}</p><a href="/" style="color:#1746d1">Back to the website</a></div></body></html>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });

export async function GET(req) {
  const sp = new URL(req.url).searchParams;
  const email = String(sp.get('e') || '').trim().toLowerCase();
  if (!email || sp.get('t') !== unsubToken(email)) return page('Invalid link', 'This unsubscribe link is not valid.', 400);
  try {
    await connectDB();
    await Subscriber.updateOne({ email }, { active: false });
    return page('You are unsubscribed', 'You will no longer receive job and article emails from us.');
  } catch {
    return page('Something went wrong', 'Please try again in a moment.', 500);
  }
}
