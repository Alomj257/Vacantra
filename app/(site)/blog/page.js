import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Pagination from '@/components/Pagination';
import PostCard, { iconOf, themeOf } from '@/components/PostCard';
import Icon from '@/components/Icon';
import AdSlot from '@/components/AdSlot';
import { getPosts } from '@/lib/data';
import { POST_CATEGORIES } from '@/lib/constants';
import { formatDate } from '@/lib/utils';

export const metadata = {
  title: 'Career Advice – Resume, Interview & Job Search Guides',
  description: 'Practical career advice: resume writing tips, interview preparation, job search strategy and how to avoid job scams.',
  alternates: { canonical: '/blog' },
};

export default async function Blog({ searchParams }) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const category = searchParams.category || '';
  const q = (searchParams.q || '').toString().slice(0, 80);
  const plain = page === 1 && !category && !q;
  const { items, pages, total } = await getPosts({ limit: plain ? 10 : 9, page, category, q });
  const [lead, ...others] = plain ? items : [null, ...items];
  const grid = plain ? others : items;
  const trending = plain ? others.slice(0, 4) : [];
  const filtered = Boolean(category || q);
  const qs = (extra) => `/blog?${new URLSearchParams({ ...(q ? { q } : {}), ...extra }).toString()}`.replace(/\?$/, '');

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Career advice' }]} />
          <div className="cp-head">
            <div>
              <h1>Career advice</h1>
              <p>Resume tips, interview prep, job search strategy and scam warnings.</p>
            </div>
            <form action="/blog" className="cp-search" role="search">
              <Icon name="search" size={16} />
              <input name="q" defaultValue={q} placeholder="Search articles…" aria-label="Search articles" maxLength={80} />
              {category ? <input type="hidden" name="category" value={category} /> : null}
              <button className="btn btn-primary btn-sm">Search</button>
            </form>
          </div>
        </div>
      </section>

      <div className="container page-body">
        <div className="topic-bar" role="navigation" aria-label="Topics">
          <Link href={qs({})} className={`topic${!category ? ' active' : ''}`}><Icon name="layers" size={14} />All</Link>
          {POST_CATEGORIES.map((c) => (
            <Link key={c} href={qs({ category: c })} className={`topic ${themeOf(c)}${category === c ? ' active' : ''}`}><Icon name={iconOf(c)} size={14} />{c}</Link>
          ))}
        </div>

        <div className="layout">
          <div className="cp-main">
            {filtered ? (
              <div className="res-line">
                <span>{total} {total === 1 ? 'result' : 'results'}{q ? <> for <b>“{q}”</b></> : null}{category ? <> in <b>{category}</b></> : null}</span>
                <Link href="/blog" className="btn btn-ghost btn-sm"><Icon name="x" size={14} />Clear</Link>
              </div>
            ) : null}

            {items.length ? (
              <>
                {lead ? <><PostCard post={lead} featured /><AdSlot position="inline" /></> : null}
                {grid.length ? (
                  <>
                    <div className="cp-grid">{grid.slice(0, 3).map((p) => <PostCard key={p._id} post={p} />)}</div>
                    {grid.length > 3 ? <AdSlot position="inline" /> : null}
                    {grid.length > 3 ? <div className="cp-grid">{grid.slice(3).map((p) => <PostCard key={p._id} post={p} />)}</div> : null}
                  </>
                ) : null}
              </>
            ) : (
              <div className="empty"><h3>No articles found</h3><p>Try another keyword or explore a different topic.</p><Link className="btn btn-primary btn-sm" href="/blog">See all articles</Link></div>
            )}
            <Pagination page={page} pages={pages} basePath="/blog" params={{ category, q }} />
          </div>

          <aside className="stack sticky">
            {trending.length ? (
              <div className="cp-box">
                <h3><Icon name="trend" size={17} />Trending reads</h3>
                <ol className="trend-list">
                  {trending.map((p, i) => (
                    <li key={p._id}>
                      <Link href={`/blog/${p.slug}`} className={themeOf(p.category)}>
                        <span className="tn">{i + 1}</span>
                        <span><b>{p.title}</b><small>{p.category} · {formatDate(p.createdAt)}</small></span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
            <AdSlot position="sidebar" />
            <Link href="/resume-checker" className="cp-link a"><span className="hi"><Icon name="file" size={20} /></span><div><b>Check your resume free</b><span>Instant ATS score and fixes</span></div><Icon name="arrow" size={16} /></Link>
            <Link href="/jobs" className="cp-link b"><span className="hi"><Icon name="briefcase" size={20} /></span><div><b>Browse fresh jobs</b><span>Verified, updated daily</span></div><Icon name="arrow" size={16} /></Link>
          </aside>
        </div>
      </div>
    </>
  );
}
