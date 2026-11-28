import crypto from 'crypto';
import { connectDB } from './db';
import Subscriber from '../models/Subscriber';
import Job from '../models/Job';
import Post from '../models/Post';
import { sendMail, mailConfigured } from './mailer';
import { getSettings } from './data';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const unsubToken = (email) => crypto.createHmac('sha256', process.env.AUTH_SECRET || 'vacantra').update(String(email).toLowerCase()).digest('hex').slice(0, 32);
export const unsubUrl = (email) => `${SITE}/unsubscribe?e=${encodeURIComponent(email)}&t=${unsubToken(email)}`;

export function buildEmail(kind, doc, siteName, email) {
  const isJob = kind === 'job';
  const url = `${SITE}/${isJob ? 'jobs' : 'blog'}/${doc.slug}`;
  const title = isJob ? `${doc.title} at ${doc.company}` : doc.title;
  const meta = isJob ? [doc.location, doc.jobType, doc.workMode].filter(Boolean).join(' · ') : doc.category || '';
  const summary = (isJob ? doc.shortDescription : doc.excerpt || doc.metaDescription) || '';
  const subject = isJob ? `New job: ${title}` : `New article: ${doc.title}`;
  const cta = isJob ? 'View job and apply' : 'Read article';
  const unsub = unsubUrl(email);
  const html = `<!doctype html><html><body style="margin:0;background:#f4f5f0;font-family:Arial,Helvetica,sans-serif;color:#17233c">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e4e6dd">
<tr><td style="background:#1746d1;padding:18px 24px;color:#fff;font-size:20px;font-weight:bold;letter-spacing:.06em">${esc(siteName)}</td></tr>
<tr><td style="padding:24px">
<div style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#1746d1;font-weight:bold">${isJob ? 'New job opening' : 'New on the blog'}</div>
<h1 style="margin:8px 0 6px;font-size:22px;line-height:1.3">${esc(title)}</h1>
${meta ? `<div style="color:#64718a;font-size:14px;margin-bottom:12px">${esc(meta)}</div>` : ''}
${summary ? `<p style="font-size:15px;line-height:1.55;color:#3a4864;margin:0 0 18px">${esc(summary)}</p>` : ''}
<a href="${url}" style="display:inline-block;background:#ffb72b;color:#17233c;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:10px;font-size:15px">${cta}</a>
</td></tr>
<tr><td style="padding:14px 24px;background:#f4f5f0;color:#64718a;font-size:12px;line-height:1.5">You are receiving this because you subscribed to ${esc(siteName)} job alerts.<br><a href="${unsub}" style="color:#64718a">Unsubscribe</a></td></tr>
</table></td></tr></table></body></html>`;
  const text = `${title}\n${meta ? meta + '\n' : ''}${summary ? '\n' + summary + '\n' : ''}\n${cta}: ${url}\n\nUnsubscribe: ${unsub}`;
  return { subject, html, text, headers: { 'List-Unsubscribe': `<${unsub}>` } };
}

// Atomically claims a job/post (so it is only ever announced once), then emails every active subscriber.
// Returns a short status the admin UI can show.
export async function notifySubscribers(kind, id) {
  if (process.env.NOTIFY_SUBSCRIBERS === 'off') return { status: 'off', message: '' };
  const Model = kind === 'job' ? Job : Post;
  await connectDB();
  const doc = await Model.findOne({ _id: id, status: 'published', notifiedAt: null }).lean();
  if (!doc) return { status: 'skip', message: '' };
  if (kind === 'job' && doc.deadline && new Date(doc.deadline) < new Date()) return { status: 'skip', message: '' };
  if (!mailConfigured()) {
    console.warn('[notify] SMTP is not configured (SMTP_HOST, SMTP_USER, SMTP_PASS). Subscribers were not emailed.');
    return { status: 'not_configured', message: 'Published. Subscribers were NOT emailed because email (SMTP) is not set up. See .env.example.' };
  }
  const claimed = await Model.updateOne({ _id: id, notifiedAt: null }, { $set: { notifiedAt: new Date() } });
  if (!claimed.modifiedCount) return { status: 'skip', message: '' };
  const subs = await Subscriber.find({ active: true }).select('email').lean();
  if (!subs.length) return { status: 'none', message: 'Published. There are no subscribers to email yet.' };
  const { siteName } = await getSettings();

  // Send in the background so the admin does not wait; 4 at a time keeps providers happy.
  (async () => {
    let ok = 0, fail = 0;
    const queue = [...subs];
    const worker = async () => {
      while (queue.length) {
        const s = queue.shift();
        try { await sendMail({ to: s.email, ...buildEmail(kind, doc, siteName, s.email) }); ok++; }
        catch (e) { fail++; console.error('[notify] failed for', s.email, e.message); }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    console.log(`[notify] ${kind} "${doc.slug}": sent ${ok}, failed ${fail}`);
  })().catch((e) => console.error('[notify]', e.message));

  return { status: 'sending', message: `Published. Emailing ${subs.length} subscriber${subs.length === 1 ? '' : 's'} now.` };
}
