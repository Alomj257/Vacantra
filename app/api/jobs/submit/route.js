import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import JobSubmission from '@/models/JobSubmission';
import { rateLimit, clientIp } from '@/lib/rateLimit';
import { CATEGORIES, JOB_TYPES, WORK_MODES, EXP_LEVELS } from '@/lib/constants';

export const dynamic = 'force-dynamic';
const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v, n) => String(v ?? '').trim().slice(0, n);
const pick = (v, list, fb) => (list.includes(v) ? v : fb);
const url = (v) => {
  const s = str(v, 500);
  if (!s) return '';
  try { const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`); return ['http:', 'https:'].includes(u.protocol) ? u.toString() : null; } catch { return null; }
};

export async function POST(req) {
  const rl = rateLimit(`job-submit:${clientIp(req)}`, 5, 60 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: 'Too many submissions. Please try again later.' }, { status: 429 });
  const b = await req.json().catch(() => ({}));
  if (b.website_hp) return NextResponse.json({ message: 'Thanks! Your job has been sent for review.' }); // honeypot

  const d = {
    contactName: str(b.contactName, 100), contactEmail: str(b.contactEmail, 160).toLowerCase(), contactPhone: str(b.contactPhone, 30),
    company: str(b.company, 120), title: str(b.title, 160), location: str(b.location, 160),
    category: pick(b.category, CATEGORIES, 'Other'), jobType: pick(b.jobType, JOB_TYPES, 'Full Time'),
    workMode: pick(b.workMode, WORK_MODES, 'On-site'), experienceLevel: pick(b.experienceLevel, EXP_LEVELS, 'Any'),
    experience: str(b.experience, 60), education: str(b.education, 120), skills: str(b.skills, 400),
    openings: Math.min(999, Math.max(1, Number(b.openings) || 1)), salaryText: str(b.salaryText, 120),
    description: str(b.description, 8000), applyEmail: str(b.applyEmail, 160).toLowerCase(),
  };
  const links = { companyWebsite: url(b.companyWebsite), companyLogo: url(b.companyLogo), applyUrl: url(b.applyUrl) };
  if (Object.values(links).some((v) => v === null)) return NextResponse.json({ error: 'One of the links looks invalid. Please check the website, logo and apply links.' }, { status: 400 });
  if (!d.contactName || !EMAIL_RX.test(d.contactEmail)) return NextResponse.json({ error: 'Please enter your name and a valid email.' }, { status: 400 });
  if (!d.company || !d.title) return NextResponse.json({ error: 'Company name and job title are required.' }, { status: 400 });
  if (d.description.length < 40) return NextResponse.json({ error: 'Please describe the job in a little more detail (at least 40 characters).' }, { status: 400 });
  if (!links.applyUrl && !EMAIL_RX.test(d.applyEmail)) return NextResponse.json({ error: 'Add an apply link or an apply email so candidates know how to apply.' }, { status: 400 });
  if (!EMAIL_RX.test(d.applyEmail)) d.applyEmail = '';
  const dl = b.deadline ? new Date(b.deadline) : null;
  if (dl && Number.isNaN(dl.getTime())) return NextResponse.json({ error: 'The deadline date is not valid.' }, { status: 400 });

  try {
    await connectDB();
    await JobSubmission.create({ ...d, ...links, deadline: dl });
    return NextResponse.json({ message: 'Thanks! Your job has been sent to our team for review.' });
  } catch (err) {
    console.error('[job-submit]', err.message);
    return NextResponse.json({ error: 'Could not send your job. Please try again.' }, { status: 500 });
  }
}
