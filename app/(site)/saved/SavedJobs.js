'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import JobCard from '@/components/JobCard';
import { getSaved } from '@/components/SaveButton';

export default function SavedJobs() {
  const [jobs, setJobs] = useState(null);
  useEffect(() => {
    const slugs = getSaved();
    if (!slugs.length) return setJobs([]);
    fetch('/api/saved', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slugs }) })
      .then((r) => r.json()).then((d) => setJobs(d.items || [])).catch(() => setJobs([]));
  }, []);
  if (jobs === null) return <div className="job-list" aria-busy="true">{[0, 1, 2].map((i) => <div key={i} className="sk" style={{ height: 118 }} />)}</div>;
  if (!jobs.length) return <div className="empty"><h3>No saved jobs yet</h3><p>Tap the bookmark icon on any job to save it here.</p><Link href="/jobs" className="btn btn-primary">Browse jobs</Link></div>;
  return <div className="job-list">{jobs.map((j) => <JobCard key={j._id} job={j} />)}</div>;
}
