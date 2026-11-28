import Link from 'next/link';
import Icon from '@/components/Icon';
import JobCard, { CompanyLogo } from '@/components/JobCard';
import AdSlot from '@/components/AdSlot';
import PostCard from '@/components/PostCard';
import { getLatestJobs, getCategoryCounts, getStats, getPosts, getSettings, getCompanies, getStories } from '@/lib/data';
import { initials } from '@/lib/utils';
import { formatDate } from '@/lib/utils';

const HOME_FAQ = [
  ['Is Vacantra free for job seekers?', 'Yes. Searching jobs, saving jobs and using the Vacantra Resume Checker are free. We never charge candidates for anything.'],
  ['How do I apply for a job?', 'Open a job and use the Apply button. It takes you to the official company page or email, so you apply directly with the employer.'],
  ['How do I spot a fake job?', 'Genuine employers never ask for money, deposits or fees. Be careful with offers that only use WhatsApp or personal email. Read our guide on job scams and report suspicious listings through the contact page.'],
  ['How often are new jobs added?', 'New openings are added regularly and each one shows its deadline. Expired jobs are removed automatically.'],
  ['Can freshers and part-time seekers find jobs here?', 'Yes. Use the filters for Fresher, Internship, Part Time, Remote and Hybrid to see roles that fit you.'],
  ['Do you store my resume?', 'No. The resume checker reads your file in memory to analyse it and does not save it.'],
  ['I am an employer. How do I list a job?', 'Use the Post a Job page to send us the details. We review every request before it goes live.'],
];

export default async function Home() {
  const [jobs, cats, stats, posts, s, companies, stories] = await Promise.all([getLatestJobs(8), getCategoryCounts(), getStats(), getPosts({ limit: 4 }), getSettings(), getCompanies(40), getStories(6)]);
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  // Repeat the list so the scrolling row is always full, then render it twice for a seamless loop.
  const logos = companies.length ? Array.from({ length: Math.max(1, Math.ceil(10 / companies.length)) }, () => companies).flat() : [];

  return (
    <>
      <section className="hero">
        <div className="container hero-in">
          <div>
            <span className="eyebrow"><span className="dot" /> {s.tagline}</span>
            <h1>Find the job that fits your <span className="grad"><i className="sp sp1" aria-hidden="true" /><i className="sp sp2" aria-hidden="true" /><i className="sp sp3" aria-hidden="true" /><span className="amb">ambition</span></span></h1>
            <p className="lead">Fresh openings from company career pages and trusted job boards, plus a free Vacantra resume checker. Search, check your resume and apply, all in one place.</p>
            <form className="searchbar" action="/jobs" role="search">
              <div className="field"><Icon name="search" size={18} /><label className="sr-only" htmlFor="hq">Job title, skills or company</label><input id="hq" name="q" placeholder="Job title, skill or company" /></div>
              <div className="field"><Icon name="pin" size={18} /><label className="sr-only" htmlFor="hl">Location</label><input id="hl" name="location" placeholder="City or Remote" /></div>
              <button className="btn btn-primary">Search <Icon name="arrow" size={15} /></button>
            </form>
            <div className="chips hero-pop">
              <span className="muted" style={{ fontSize: '.78rem', fontWeight: 500 }}>Popular:</span>
              {['Software Engineer', 'Data Analyst', 'Marketing', 'Remote', 'Internship', 'Fresher'].map((t) => <Link className="chip" key={t} href={`/jobs?q=${encodeURIComponent(t)}`}>{t}</Link>)}
            </div>
            <div className="hero-stats">
              {stats.jobs > 0 ? <div className="hs b"><span className="hs-ic"><Icon name="briefcase" size={22} /></span><div className="hs-tx"><strong>{stats.jobs}</strong><em>Open jobs</em></div></div> : null}
              {stats.companies > 0 ? <div className="hs b"><span className="hs-ic"><Icon name="building" size={22} /></span><div className="hs-tx"><strong>{stats.companies}</strong><em>Companies</em></div></div> : null}
              <div className="hs y"><span className="hs-ic"><Icon name="user" size={22} /></span><div className="hs-tx"><strong>Free</strong><em>For job seekers</em></div></div>
              <div className="hs y"><span className="hs-ic"><Icon name="file" size={22} /></span><div className="hs-tx"><strong>Free</strong><em>Resume checker</em></div></div>
            </div>
          </div>
          <div className="hero-art">
            <div className="photo-wrap">
              <span className="frame-blue" aria-hidden="true" />
              <span className="frame-sun" aria-hidden="true" />
              <span className="frame-bar" aria-hidden="true" />
              <div className="photo"><img src="/hero-team.jpg" alt="A job seeker working on a laptop while colleagues talk in a bright office" width="1800" height="936" fetchPriority="high" /></div>
              <div className="art-score">
                <div className="score-ring" style={{ '--v': 86, '--c': 'var(--green)' }}><span>86</span></div>
                <div><b>Vacantra Resume Score</b><small>Sample result</small></div>
              </div>
              <Link href="/resume-checker" className="art-chip"><Icon name="sparkle" size={15} style={{ color: 'var(--sun)' }} /> Check your resume free</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container page-body" style={{ paddingTop: 0 }}>
        {logos.length ? (
          <section className="hiring" aria-label="Companies hiring">
            <div className="hiring-view">
              <div className="hiring-track" style={{ animationDuration: `${Math.max(30, logos.length * 3)}s` }}>
                {[0, 1].map((n) => (
                  <div className="hiring-set" key={n} aria-hidden={n ? 'true' : undefined}>
                    {logos.map((c, i) => (
                      <Link key={`${n}-${i}`} href={`/jobs?q=${encodeURIComponent(c._id)}`} className="hiring-logo" tabIndex={n ? -1 : undefined} title={`${c._id}: ${c.count} ${c.count === 1 ? 'job' : 'jobs'}`}>
                        {c.logo ? <img src={c.logo} alt={n ? '' : `${c._id} logo`} loading="lazy" /> : <span className="ph" style={{ background: '#1746d1' }}>{initials(c._id)}</span>}
                        <span>{c._id}</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}
        <div className="ad-row"><AdSlot position="inline" /></div>
        <section className="section">
          <div className="section-head">
            <div><h2>Latest job openings</h2><p>Fresh roles with clear deadlines.</p></div>
            <Link href="/jobs" className="btn btn-outline btn-sm">View all <Icon name="arrow" size={14} /></Link>
          </div>
          <div className="chips" style={{ marginBottom: 12 }}>
            <Link href="/jobs" className="chip active">All</Link>
            {['Remote', 'Hybrid'].map((m) => <Link key={m} href={`/jobs?mode=${m}`} className="chip">{m}</Link>)}
            {['Full Time', 'Part Time', 'Internship', 'Contract'].map((t) => <Link key={t} href={`/jobs?type=${encodeURIComponent(t)}`} className="chip">{t}</Link>)}
          </div>
          <div className="layout">
            <div>
              {jobs.length ? (
                <div className="job-list">
                  {jobs.map((j) => <JobCard key={j._id} job={j} />)}
                </div>
              ) : (
                <div className="empty"><h3>No jobs published yet</h3><p>Post your first job from the admin panel.</p></div>
              )}
            </div>
            <aside className="stack sticky">
              <div className="card pad" style={{ background: 'linear-gradient(160deg,#1746d1,#0f33a3)', color: '#fff', border: 0 }}>
                <span className="eyebrow" style={{ background: 'rgba(255,255,255,.16)', color: '#fff' }}><Icon name="sparkle" size={12} /> Free Vacantra tool</span>
                <h3 style={{ fontSize: '1.1rem' }}>Is your resume ATS-ready?</h3>
                <p style={{ opacity: .9, fontSize: '.85rem' }}>Get an instant score, missing keywords and rewrite tips.</p>
                <Link href="/resume-checker" className="btn btn-sun btn-block btn-sm">Check my resume <Icon name="arrow" size={14} /></Link>
              </div>
              <AdSlot position="sidebar" />
            </aside>
          </div>
        </section>

        {cats.some((c) => c.count > 0) ? (
        <section className="section">
          <div className="section-head"><div><h2>Browse by category</h2></div></div>
          <div className="cat-grid">
            {cats.filter((c) => c.count > 0).map((c, i) => <Link key={c.name} className={`cat t${i % 6}`} href={`/jobs?category=${encodeURIComponent(c.name)}`}><span>{c.name}</span><small>{c.count}</small></Link>)}
          </div>
        </section>
        ) : null}

        {posts.items.length > 0 && (
          <section className="section">
            <div className="section-head"><div><h2>Career advice</h2><p>Practical guides on resumes, interviews and job search.</p></div><Link href="/blog" className="btn btn-outline btn-sm">All articles <Icon name="arrow" size={14} /></Link></div>
            <div className="pc-grid pc-grid-4">{posts.items.map((p) => <PostCard key={p._id} post={p} />)}</div>
          </section>
        )}

        <div className="ad-row"><AdSlot position="inline" /></div>

        <section className="section">
          <div className="strip">
            {[['zap', 'Fresh & fast', 'New openings added daily with clear deadlines.'], ['shield', 'Scam-aware', 'We never promote jobs that ask candidates for money.'], ['sparkle', 'Career tools', 'Free resume analysis built right into Vacantra.'], ['users', 'For everyone', 'Freshers, experienced, remote and part-time seekers.']].map(([ic, t, d]) => (
              <div className="strip-item" key={t}><span className="ic"><Icon name={ic} size={18} /></span><div><b>{t}</b><span>{d}</span></div></div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="cta-band">
            <div><h2>Beat the bots. Get seen by recruiters.</h2><p>Most companies filter resumes with ATS software first. Check yours free: score, keyword gaps and bullet rewrites in seconds.</p></div>
            <Link href="/resume-checker" className="btn btn-sun btn-lg">Try the Vacantra Resume Checker <Icon name="arrow" size={16} /></Link>
          </div>
        </section>

        {stories.length > 0 && (
          <section className="section">
            <div className="section-head"><div><h2>Job seeker success stories</h2><p>Real people who found their next role with Vacantra.</p></div></div>
            <div className="story-grid">
              {stories.map((st) => (
                <figure className="story" key={st._id}>
                  {st.result ? <span className="story-badge"><Icon name="trend" size={12} />{st.result}</span> : null}
                  <blockquote>“{st.quote}”</blockquote>
                  <figcaption>
                    {st.photo ? <img className="story-av" src={st.photo} alt={st.name} loading="lazy" /> : <span className="story-av ph">{initials(st.name)}</span>}
                    <span><b>{st.name}</b><small>{[st.role, st.company].filter(Boolean).join(' at ')}</small></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="section home-faq">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
          <div className="faq-split">
            <div className="faq-art">
              <div className="faq-art-head"><h2>Frequently asked questions</h2><p>Quick answers about searching, applying and staying safe.</p></div>
              <img src="/faq-help.webp" alt="Illustration of a person thinking about a question" width="800" height="800" loading="lazy" />
              <Link href="/contact" className="btn btn-primary btn-sm">Ask us something <Icon name="arrow" size={14} /></Link>
            </div>
            <div className="faq faq-list">
              {HOME_FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>
        <div className="ad-row"><AdSlot position="inline" /></div>
      </div>
    </>
  );
}
