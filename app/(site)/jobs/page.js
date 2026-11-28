import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Icon from '@/components/Icon';
import JobCard from '@/components/JobCard';
import AdSlot from '@/components/AdSlot';
import Pagination from '@/components/Pagination';
import FilterBox from '@/components/FilterBox';
import Select from '@/components/Select';
import { searchJobs } from '@/lib/data';
import { CATEGORIES, JOB_TYPES, WORK_MODES, EXP_LEVELS } from '@/lib/constants';

export async function generateMetadata({ searchParams }) {
  const bits = [searchParams.q, searchParams.category, searchParams.type, searchParams.mode, searchParams.location].filter(Boolean);
  return {
    title: bits.length ? `${bits.join(' · ')} Jobs` : 'Latest Job Openings',
    description: 'Browse the latest job openings by role, location, experience and job type. Apply before the deadline on Vacantra.',
    alternates: { canonical: '/jobs' },
    robots: Object.keys(searchParams).length ? { index: false, follow: true } : undefined,
  };
}

export default async function JobsPage({ searchParams }) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const f = { q: searchParams.q || '', location: searchParams.location || '', category: searchParams.category || '', type: searchParams.type || '', mode: searchParams.mode || '', level: searchParams.level || '' };
  const { items, total, pages } = await searchJobs({ ...f, page, limit: 12 });
  const hasFilter = Object.values(f).some(Boolean);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Jobs' }]} />
          <h1>{hasFilter ? 'Job search results' : 'Latest job openings'}</h1>
          <p>Updated daily from company career pages and trusted job boards.</p>
        </div>
      </section>
      <div className="container page-body">
        <div className="layout layout-filter">
          <aside className="sticky stack">
            <FilterBox activeCount={Object.values(f).filter(Boolean).length}>
              <div><label htmlFor="f-q">Keyword</label><input id="f-q" name="q" defaultValue={f.q} placeholder="Title, skill or company" /></div>
              <div><label htmlFor="f-l">Location</label><input id="f-l" name="location" defaultValue={f.location} placeholder="City, state or Remote" /></div>
              <div><label htmlFor="f-c">Category</label><Select id="f-c" name="category" defaultValue={f.category} emptyLabel="All categories" options={CATEGORIES} /></div>
              <div className="form-grid" style={{ gap: 8 }}>
                <div><label htmlFor="f-t">Job type</label><Select id="f-t" name="type" defaultValue={f.type} emptyLabel="All" options={JOB_TYPES} /></div>
                <div><label htmlFor="f-m">Work mode</label><Select id="f-m" name="mode" defaultValue={f.mode} emptyLabel="Any" options={WORK_MODES} /></div>
              </div>
              <div><label htmlFor="f-e">Experience</label><Select id="f-e" name="level" defaultValue={f.level} emptyLabel="Any" options={EXP_LEVELS} /></div>
              <button className="btn btn-primary btn-block"><Icon name="search" size={15} /> Apply filters</button>
              {hasFilter ? <Link href="/jobs" className="btn btn-ghost btn-sm btn-block">Clear all</Link> : null}
            </FilterBox>
            <div className="hide-mobile"><AdSlot position="sidebar" /></div>
          </aside>
          <div>
            <div className="ad-row ad-row-top"><AdSlot position="inline" /></div>
            <div className="result-bar"><span>{total} {total === 1 ? 'job' : 'jobs'} found</span></div>
            {items.length ? (
              <div className="job-list">
                {items.map((j, i) => (
                  <div key={j._id} style={{ display: 'contents' }}>
                    <JobCard job={j} />
                    {i === Math.floor(items.length / 2) - 1 && items.length >= 4 ? <AdSlot position="inline" /> : null}
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty"><h3>No matching jobs</h3><p>Try removing a filter or searching a broader keyword.</p><Link className="btn btn-primary btn-sm" href="/jobs">See all jobs</Link></div>
            )}
            <Pagination page={page} pages={pages} basePath="/jobs" params={f} />
            <div className="ad-row"><AdSlot position="inline" /></div>
          </div>
        </div>
      </div>
    </>
  );
}
