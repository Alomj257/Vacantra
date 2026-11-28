import Link from 'next/link';

// Scrolling "latest jobs" strip shown above the header. Server component, no JS needed.
export default function JobTicker({ jobs = [] }) {
  const list = jobs.filter((j) => j?.slug && j?.title).slice(0, 12);
  if (!list.length) return null;
  const row = (hidden) => list.map((j) => {
    const city = (j.location || '').split(',')[0].trim();
    return (
      <span key={(hidden ? 'b' : 'a') + j.slug} className="mq-cell">
        <Link href={`/jobs/${j.slug}`} className="mq-item" tabIndex={hidden ? -1 : undefined}>
          <b>{j.title}</b>{j.company ? <span className="co">{j.company}</span> : null}{city ? <span className="ct">{city}</span> : null}
        </Link>
      </span>
    );
  });
  return (
    <div className="mq" role="region" aria-label="Latest jobs">
      <div className="container mq-in">
        <div className="mq-view">
          <div className="mq-track" style={{ animationDuration: `${Math.max(24, list.length * 8)}s` }}>
            {row(false)}
            <span aria-hidden="true" style={{ display: 'contents' }}>{row(true)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
