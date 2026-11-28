import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { generate } from '@/lib/gemini';
import { CATEGORIES, JOB_TYPES, WORK_MODES, EXP_LEVELS } from '@/lib/constants';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// Paste raw job text copied from any website -> structured form fields.
export async function POST(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { text = '' } = await req.json().catch(() => ({}));
  if (String(text).trim().length < 40) return NextResponse.json({ error: 'Paste the full job posting text first.' }, { status: 400 });

  const system = `You extract structured job data from raw job posting text. Never invent facts: leave a field empty ("" or 0 or []) if the text does not state it.
Return ONLY JSON with exactly these keys:
{"title":"","company":"","location":"city, state/country","workMode":"one of ${WORK_MODES.join('|')}","jobType":"one of ${JOB_TYPES.join('|')}","category":"one of ${CATEGORIES.join('|')}","experienceLevel":"one of ${EXP_LEVELS.join('|')}","experience":"e.g. 2-4 years","education":"","skills":["max 12 key skills"],"openings":1,"salaryMin":0,"salaryMax":0,"salaryCurrency":"INR|USD|EUR|GBP|AED","salaryPeriod":"year|month|week|hour","salaryText":"only if salary is described in words e.g. Not disclosed","shortDescription":"plain-text summary, max 280 characters","description":"full description rewritten as clean markdown: use ## headings (About the role, Responsibilities, Requirements, Benefits) and '- ' bullets; do not add facts","howToApply":"short markdown instructions if stated","applyUrl":"","applyEmail":"","deadline":"YYYY-MM-DD or empty"}
Salary numbers must be full numbers (e.g. 1200000 not 12L).`;
  try {
    const data = await generate({ system, prompt: String(text).slice(0, 15000), json: true, temperature: 0.1 });
    return NextResponse.json({ item: data });
  } catch (err) {
    console.error('[extract-job]', err.message);
    return NextResponse.json({ error: 'AI could not process this text. Try again or fill the form manually.' }, { status: 502 });
  }
}
