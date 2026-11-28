import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import JobCard, { CompanyLogo } from '@/components/JobCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdSlot from '@/components/AdSlot';
import SaveButton from '@/components/SaveButton';
import ShareButtons from '@/components/ShareButtons';
import { getJobBySlug, getRelatedJobs } from '@/lib/data';
import { SITE } from '@/lib/constants';
import { formatDate, formatSalary, renderRich, isExpired, daysLeft, stripText } from '@/lib/utils';

const load = cache(getJobBySlug);

export async function generateMetadata({ params }) {
  const job = await load(params.slug);
  if (!job) return { title: 'Job not found', robots: { index: false } };
  const title = `${job.title} at ${job.company}${job.location ? ` – ${job.location}` : ''}`;
  const description = stripText(job.shortDescription, 158);
  return { title, description, alternates: { canonical: `/jobs/${job.slug}` }, openGraph: { title, description, type: 'article', url: `${SITE.url}/jobs/${job.slug}` } };
}

const EMP = { 'Full Time': 'FULL_TIME', 'Part Time': 'PART_TIME', Contract: 'CONTRACTOR', Internship: 'INTERN', Temporary: 'TEMPORARY', Freelance: 'CONTRACTOR' };

function jsonLd(job) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: renderRich(job.description),
    datePosted: new Date(job.createdAt).toISOString(),
    employmentType: EMP[job.jobType] || 'OTHER',
    hiringOrganization: { '@type': 'Organization', name: job.company, ...(job.companyWebsite ? { sameAs: job.companyWebsite } : {}), ...(job.companyLogo ? { logo: job.companyLogo } : {}) },
    directApply: false,
  };
  if (job.deadline) ld.validThrough = new Date(job.deadline).toISOString();
  if (job.workMode === 'Remote') { ld.jobLocationType = 'TELECOMMUTE'; ld.applicantLocationRequirements = { '@type': 'Country', name: 'India' }; }
  if (job.location) ld.jobLocation = { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location, addressCountry: 'IN' } };
  if (job.salaryMin || job.salaryMax) {
    ld.baseSalary = { '@type': 'MonetaryAmount', currency: job.salaryCurrency || 'INR', value: { '@type': 'QuantitativeValue', ...(job.salaryMin ? { minValue: job.salaryMin } : {}), ...(job.salaryMax ? { maxValue: job.salaryMax } : {}), unitText: { year: 'YEAR', month: 'MONTH', week: 'WEEK', hour: 'HOUR' }[job.salaryPeriod] || 'YEAR' } };
  }
  if (job.skills?.length) ld.skills = job.skills.join(', ');
  if (job.experience) ld.experienceRequirements = job.experience;
  if (job.education) ld.educationRequirements = job.education;
  return ld;
}

export default async function JobPage({ params }) {
  const job = await load(params.slug);
  if (!job) notFound();
  const related = await getRelatedJobs(job, 3);
  const expired = isExpired(job);
  const left = daysLeft(job.deadline);
  const salary = formatSalary(job);
  const url = `${SITE.url}/jobs/${job.slug}`;
  const applyHref = job.applyUrl || (job.applyEmail ? `mailto:${job.applyEmail}?subject=${encodeURIComponent('Application for ' + job.title)}` : '');
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', SITE.url], ['Jobs', `${SITE.url}/jobs`], [job.title, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
  const ApplyBtn = ({ block }) => (!expired && applyHref ? <a className={`btn btn-sun${block ? ' btn-block' : ''}`} href={applyHref} target="_blank" rel="nofollow noopener noreferrer sponsored">Apply now <Icon name="external" size={15} /></a> : null);

  const summary = [
    ['Job type', job.jobType], ['Work mode', job.workMode], ['Experience', job.experience || job.experienceLevel], ['Education', job.education],
    ['Salary', salary], job.openings > 1 && ['Openings', String(job.openings)], ['Category', job.category], ['Posted', formatDate(job.createdAt)], ['Deadline', job.deadline && formatDate(job.deadline)],
  ].filter((r) => r && r[1]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(job)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <section className="page-head jd-page">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Jobs', href: '/jobs' }, { label: job.title }]} />
          <div className="jd-head">
            <CompanyLogo job={job} size={64} />
            <div className="jd-title">
              <h1>{job.title} {job.featured ? <span className="badge badge-feat" style={{ verticalAlign: 'middle' }}>Featured</span> : null} {expired ? <span className="badge badge-closed" style={{ verticalAlign: 'middle' }}>Closed</span> : null}</h1>
              <div className="jd-co">{job.companyWebsite ? <a href={job.companyWebsite} target="_blank" rel="nofollow noopener noreferrer">{job.company}</a> : job.company}</div>
            </div>
              <div className="jd-chips">
                {job.location ? <span className="mt"><Icon name="pin" size={13} />{job.location}</span> : null}
                <span className="mt"><Icon name="briefcase" size={13} />{job.jobType}</span>
                {job.workMode ? <span className="mt"><Icon name="building" size={13} />{job.workMode}</span> : null}
                {(job.experience || job.experienceLevel) ? <span className="mt"><Icon name="trend" size={13} />{job.experience || job.experienceLevel}</span> : null}
                {salary ? <span className="mt pay"><Icon name="rupee" size={13} />{salary}</span> : null}
              </div>
            <div className="jd-actions"><SaveButton slug={job.slug} label /><ApplyBtn /></div>
          </div>
          <div className="ad-row"><AdSlot position="inline" /></div>
        </div>
      </section>

      <div className="container page-body">
        <div className="layout">
          <div className="stack">
            <div className="card pad">
              {job.deadline ? (
                <div className={`deadline${expired ? ' closed' : ''}`} style={{ marginBottom: 14 }}>
                  <Icon name="calendar" size={17} />
                  {expired ? `Applications closed on ${formatDate(job.deadline)}` : `Apply before ${formatDate(job.deadline)}${left <= 7 ? ` · ${left === 0 ? 'last day!' : `${left} day${left > 1 ? 's' : ''} left`}` : ''}`}
                </div>
              ) : null}
              <div className="jd-section">
                <h2><Icon name="file" size={17} />Job overview</h2>
                <p style={{ margin: 0, color: 'var(--navy-soft)' }}>{job.shortDescription}</p>
              </div>
              <div className="jd-section">
                <h2><Icon name="layers" size={17} />Job description</h2>
                <div className="prose" dangerouslySetInnerHTML={{ __html: renderRich(job.description) }} />
              </div>
              {job.skills?.length ? (
                <div className="jd-section">
                  <h2><Icon name="target" size={17} />Skills required</h2>
                  <div className="tags">{job.skills.map((x) => <Link key={x} className="tag" href={`/jobs?q=${encodeURIComponent(x)}`}>{x}</Link>)}</div>
                </div>
              ) : null}
              <div className="jd-section">
                <h2><Icon name="send" size={17} />How to apply</h2>
                {job.howToApply ? <div className="prose" style={{ marginBottom: 10 }} dangerouslySetInnerHTML={{ __html: renderRich(job.howToApply) }} /> : null}
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <ApplyBtn />
                  {job.source ? <span className="muted" style={{ fontSize: '.8rem' }}>Source: {job.sourceUrl ? <a href={job.sourceUrl} target="_blank" rel="nofollow noopener noreferrer">{job.source}</a> : job.source}</span> : null}
                </div>
              </div>
            </div>

            <AdSlot position="inline" />

            <div className="notice warn"><b>Stay safe:</b> Vacantra never charges candidates and is not the employer. Never pay a fee or deposit for a job, and verify details on the official website. <Link href="/disclaimer">Disclaimer</Link></div>
          </div>

          <aside className="stack sticky">
            <div className="card pad">
              <h3 style={{ marginBottom: 10 }}>Job summary</h3>
              <dl className="kv">{summary.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <div style={{ marginTop: 12 }}><ApplyBtn block /></div>
              <div style={{ marginTop: 12 }}><ShareButtons url={url} title={`${job.title} at ${job.company}`} /></div>
            </div>
            <div className="notice"><b>Improve your chances.</b> Check your resume against this role with the free <Link href="/resume-checker">Vacantra Resume Checker</Link>.</div>
            <AdSlot position="sidebar" />
          </aside>
        </div>

        {related.length ? (
          <section className="section">
            <div className="section-head"><h2>Similar jobs</h2></div>
            <div className="job-list">{related.map((j) => <JobCard key={j._id} job={j} />)}</div>
          </section>
        ) : null}
        <div className="ad-row"><AdSlot position="inline" /></div>
      </div>
    </>
  );
}
