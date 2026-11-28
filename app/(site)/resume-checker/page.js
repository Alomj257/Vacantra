import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import ResumeChecker from './ResumeChecker';
import AdSlot from '@/components/AdSlot';
import Icon from '@/components/Icon';

export const metadata = {
  title: 'Free Vacantra Resume Checker – ATS Score & Resume Review',
  description: 'Upload your resume and get an instant ATS score, missing keywords, strengths and rewrite suggestions from our free resume checker. No sign-up required.',
  alternates: { canonical: '/resume-checker' },
};

const FAQ = [
  ['Is the Vacantra Resume Checker really free?', 'Yes. You can check your resume without creating an account or paying anything. To keep it available for everyone, we limit how many checks one person can run per hour.'],
  ['Do you store my resume?', 'No. Your file is read in memory to extract the text, analysed, and not saved in our database.'],
  ['What is an ATS score?', 'Applicant Tracking Systems scan resumes for readable structure and relevant keywords before a recruiter sees them. The score estimates how easily software can read your resume and how well it matches the role.'],
  ['Which file formats are supported?', 'PDF, DOCX and TXT up to 5 MB. Scanned image-only PDFs cannot be read, so export a text-based PDF or paste your text.'],
  ['Can I trust the suggestions?', 'Treat them as guidance. Never add skills or achievements you do not have. Use the rewrite examples as inspiration and fill in your real numbers.'],
];

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Vacantra Resume Checker' }]} />
          <h1>Free <span className="text-cobalt">Vacantra Resume Checker</span></h1>
          <p>Upload your resume and get an instant ATS score with clear fixes.</p>
        </div>
      </section>
      <div className="container page-body">
        <div className="layout">
          <div className="stack rc-main">
            <ResumeChecker afterForm={<AdSlot position="inline" />} />
            <section className="rc-sec">
              <h2>How it works</h2>
              <div className="rc-steps2">
                <div className="step"><div><b>Upload your resume</b><span>PDF, DOCX or TXT up to 5 MB. No account needed.</span></div></div>
                <div className="step"><div><b>Add a job (optional)</b><span>Paste a job description to get a role-specific match score.</span></div></div>
                <div className="step"><div><b>Read your report</b><span>Score, missing keywords and rewrite tips in seconds.</span></div></div>
              </div>
            </section>
            <section className="rc-sec">
              <h2>What you get in your report</h2>
              <div className="rc-get">
                <div><span className="ic"><Icon name="chart" size={18} /></span><div><b>Overall and ATS score</b><p>See how readable your resume is for applicant tracking systems.</p></div></div>
                <div><span className="ic"><Icon name="search" size={18} /></span><div><b>Missing keywords</b><p>Skills and terms recruiters search for that your resume does not mention yet.</p></div></div>
                <div><span className="ic"><Icon name="edit" size={18} /></span><div><b>Before and after rewrites</b><p>Weak bullet points turned into clear, result-focused lines.</p></div></div>
                <div><span className="ic"><Icon name="target" size={18} /></span><div><b>Job match</b><p>Compare your resume with a real job description and see the gaps.</p></div></div>
              </div>
            </section>
            <AdSlot position="inline" />
            <section className="rc-tipcard">
              <h2 className="rc-sec-h"><Icon name="star" size={18} />Quick tips for a higher score</h2>
              <ul className="rc-tiplist">
                <li>Keep it to 1 to 2 pages with clear section headings.</li>
                <li>Mirror keywords from the job description honestly.</li>
                <li>Start bullets with action verbs and add numbers.</li>
                <li>Use a simple layout: no tables, columns or images.</li>
                <li>Save as a text-based PDF or DOCX, not a scanned image.</li>
                <li>List recent, relevant experience first.</li>
              </ul>
            </section>
            <section className="faq">
              <h2>Frequently asked questions</h2>
              {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </section>
            <AdSlot position="inline" />
          </div>
          <aside className="stack sticky">
            <div className="cp-box rc-side">
              <h3><Icon name="checks" size={17} />What we check</h3>
              <ul>
                <li><Icon name="file" size={14} /><span><b>ATS readability</b>Can software parse your layout?</span></li>
                <li><Icon name="search" size={14} /><span><b>Keywords</b>Skills recruiters search for.</span></li>
                <li><Icon name="trend" size={14} /><span><b>Impact and results</b>Numbers, outcomes, action verbs.</span></li>
                <li><Icon name="edit" size={14} /><span><b>Clarity and structure</b>Sections, length and wording.</span></li>
              </ul>
            </div>
            <AdSlot position="sidebar" />
            <div className="cp-box rc-side rc-priv"><h3><Icon name="shield" size={17} />Your privacy</h3><p>Free, no sign-up. Your file is read in memory and never stored.</p></div>
            <Link href="/jobs" className="cp-link b"><span className="hi"><Icon name="briefcase" size={20} /></span><div><b>Ready to apply?</b><span>Browse fresh jobs</span></div><Icon name="arrow" size={16} /></Link>
          </aside>
        </div>
      </div>
    </>
  );
}
