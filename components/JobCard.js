import Link from 'next/link';
import Icon from './Icon';
import SaveButton from './SaveButton';
import { formatSalary, timeAgo, initials, daysLeft, isExpired } from '@/lib/utils';

const COLORS = ['#1746d1', '#0f8a5f', '#c2410c', '#7c3aed', '#0e7490', '#be123c', '#a16207', '#334155'];
const colorFor = (s = '') => COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];

export function CompanyLogo({ job, size }) {
  const style = size ? { width: size, height: size } : undefined;
  if (job.companyLogo) return <div className="logo-box" style={style}><img src={job.companyLogo} alt={`${job.company} logo`} loading="lazy" /></div>;
  return <div className="logo-box ph" style={{ ...style, background: colorFor(job.company) }} aria-hidden="true">{initials(job.company)}</div>;
}

export function DeadlineBadge({ deadline }) {
  if (!deadline) return null;
  const d = daysLeft(deadline);
  if (d < 0) return <span className="badge badge-closed">Closed</span>;
  if (d <= 3) return <span className="badge badge-soon">{d === 0 ? 'Last day' : `${d}d left`}</span>;
  return null;
}

export default function JobCard({ job }) {
  const salary = formatSalary(job);
  const isNew = Date.now() - new Date(job.createdAt).getTime() < 3 * 86400000;
  return (
    <article className={`jc${job.featured ? ' featured' : ''}`}>
      <CompanyLogo job={job} />
      <div className="jc-main">
        <h3 className="jc-title"><Link href={`/jobs/${job.slug}`}>{job.title}</Link></h3>
        <div className="jc-co"><b>{job.company}</b>{job.location ? <span className="jc-loc"><Icon name="pin" size={12} /><span>{job.location}</span></span> : null}</div>
        <div className="jc-badges-m">
          {job.featured ? <span className="badge badge-feat">Featured</span> : isNew ? <span className="badge badge-new">New</span> : null}
          <DeadlineBadge deadline={job.deadline} />
          <span className="jc-time"><Icon name="clock" size={11} />{timeAgo(job.createdAt)}</span>
        </div>
        <div className="jc-meta">
          <span className="mt"><Icon name="briefcase" size={12} />{job.jobType}</span>
          {job.workMode ? <span className="mt"><Icon name="building" size={12} />{job.workMode}</span> : null}
          {job.experience ? <span className="mt"><Icon name="trend" size={12} />{job.experience}</span> : null}
          {salary ? <span className="mt pay"><Icon name="rupee" size={12} />{salary}</span> : null}
        </div>
        <p className="jc-desc">{job.shortDescription}</p>
      </div>
      <div className="jc-side">
        <div className="jc-badges">
          {job.featured ? <span className="badge badge-feat">Featured</span> : isNew ? <span className="badge badge-new">New</span> : null}
          <DeadlineBadge deadline={job.deadline} />
          <SaveButton slug={job.slug} />
        </div>
        <span className="jc-time"><Icon name="clock" size={11} />{timeAgo(job.createdAt)}</span>
      </div>
    </article>
  );
}
export { isExpired };
