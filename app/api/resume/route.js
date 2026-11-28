import { NextResponse } from 'next/server';
import { generate } from '@/lib/gemini';
import { rateLimit, clientIp } from '@/lib/rateLimit';
import { connectDB } from '@/lib/db';
import Job from '@/models/Job';
import { escapeRegex } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const MAX_BYTES = 5 * 1024 * 1024;

async function extractText(file) {
  const name = (file.name || '').toLowerCase();
  const buf = Buffer.from(await file.arrayBuffer());
  if (name.endsWith('.pdf') || file.type === 'application/pdf') {
    const pdf = (await import('pdf-parse/lib/pdf-parse.js')).default;
    return (await pdf(buf)).text;
  }
  if (name.endsWith('.docx')) {
    const mammoth = (await import('mammoth')).default;
    return (await mammoth.extractRawText({ buffer: buf })).value;
  }
  if (name.endsWith('.txt') || file.type.startsWith('text/')) return buf.toString('utf8');
  throw new Error('Unsupported file type. Please upload a PDF, DOCX or TXT file.');
}

const SYSTEM = `You are an expert resume reviewer and ATS (applicant tracking system) specialist with 15 years of recruiting experience.
Evaluate the resume honestly and specifically. Never invent facts about the candidate. Quote or reference real content from the resume.
Return ONLY valid JSON matching this exact shape (no markdown):
{
 "overallScore": number 0-100,
 "atsScore": number 0-100,
 "summary": "2-3 sentence honest assessment",
 "sectionScores": {"formatting": 0-100, "content": 0-100, "keywords": 0-100, "impact": 0-100, "clarity": 0-100},
 "detectedRole": "the role this resume best targets",
 "skills": ["skills found in the resume, max 15"],
 "strengths": ["3-6 specific strengths"],
 "improvements": [{"issue": "specific problem", "fix": "concrete action", "priority": "high|medium|low"}],
 "missingKeywords": ["keywords/skills commonly expected for the target role but absent; max 12"],
 "rewriteExamples": [{"before": "weak bullet copied from the resume", "after": "stronger rewritten version using only facts that are implied; use [X] placeholders for unknown numbers"}],
 "atsTips": ["3-5 ATS formatting or parsing tips relevant to this resume"],
 "jobMatch": {"score": number 0-100 or null, "notes": "how well it matches the provided job description, or empty"}
}
Give 5-8 improvements, ordered by priority, and 2-4 rewrite examples. Be encouraging but candid.`;

export async function POST(req) {
  const rl = rateLimit(`resume:${clientIp(req)}`, 8, 60 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: `You have reached the hourly limit. Please try again in ${Math.ceil(rl.retryAfter / 60)} minutes.` }, { status: 429 });
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: 'The AI resume checker is not configured yet.' }, { status: 503 });

  try {
    const form = await req.formData();
    const file = form.get('file');
    const pasted = String(form.get('text') || '').trim();
    const role = String(form.get('role') || '').trim().slice(0, 120);
    const jd = String(form.get('jobDescription') || '').trim().slice(0, 6000);

    let text = pasted;
    if (file && typeof file === 'object' && file.size) {
      if (file.size > MAX_BYTES) return NextResponse.json({ error: 'File is too large. Maximum size is 5 MB.' }, { status: 400 });
      text = await extractText(file);
    }
    text = text.replace(/\u0000/g, '').replace(/[ \t]+\n/g, '\n').trim();
    if (text.length < 150) return NextResponse.json({ error: 'We could not read enough text from your resume. If it is a scanned image, upload a text-based PDF/DOCX or paste the text instead.' }, { status: 400 });

    const prompt = `${role ? `Target role: ${role}\n` : ''}${jd ? `Job description to match against:\n"""\n${jd}\n"""\n` : ''}Resume text:\n"""\n${text.slice(0, 20000)}\n"""`;
    const analysis = await generate({ system: SYSTEM, prompt, json: true, temperature: 0.25 });

    // Suggest matching jobs from our own board using detected skills / role.
    let jobs = [];
    try {
      await connectDB();
      const terms = [...(analysis.skills || []).slice(0, 8), analysis.detectedRole].filter(Boolean).map((t) => new RegExp(escapeRegex(String(t)), 'i'));
      if (terms.length) {
        const today = new Date(); today.setHours(0, 0, 0, 0);
        jobs = await Job.find({
          status: 'published',
          $and: [{ $or: [{ deadline: null }, { deadline: { $gte: today } }] }, { $or: [{ skills: { $in: terms } }, { title: { $in: terms } }] }],
        }).sort({ createdAt: -1 }).limit(4).select('title slug company location jobType companyLogo').lean();
      }
    } catch {}

    return NextResponse.json({ analysis, jobs: JSON.parse(JSON.stringify(jobs)) });
  } catch (err) {
    console.error('[resume]', err.message);
    const friendly = /Unsupported file/.test(err.message) ? err.message : 'Our AI service is busy right now. Please try again in a minute.';
    return NextResponse.json({ error: friendly }, { status: /Unsupported file/.test(err.message) ? 400 : 502 });
  }
}
