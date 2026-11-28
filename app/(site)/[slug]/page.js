import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Icon from '@/components/Icon';
import { getPageBySlug, getSettings } from '@/lib/data';
import { DEFAULT_PAGES, fillPlaceholders } from '@/lib/defaultPages';
import { SITE } from '@/lib/constants';
import { renderRich, stripText, formatDate } from '@/lib/utils';

async function resolve(slug) {
  const db = await getPageBySlug(slug);
  if (db) return db;
  return DEFAULT_PAGES[slug] ? { slug, ...DEFAULT_PAGES[slug] } : null;
}

export async function generateMetadata({ params }) {
  const p = await resolve(params.slug);
  if (!p) return { title: 'Page not found', robots: { index: false } };
  return { title: p.title, description: p.metaDescription || stripText(p.content, 155), alternates: { canonical: `/${p.slug}` } };
}

export default async function StaticPage({ params }) {
  const p = await resolve(params.slug);
  if (!p) notFound();
  const s = await getSettings();
  const html = renderRich(fillPlaceholders(p.content, { siteName: s.siteName, siteUrl: SITE.url, email: s.contactEmail }));
  const updated = p.updatedAt ? formatDate(p.updatedAt) : formatDate(new Date());

  return (
    <>
      <section className="page-head"><div className="container"><Breadcrumbs items={[{ label: p.title }]} /><h1 style={{ marginBottom: 0 }}>{p.title}</h1></div></section>
      <div className="container page-body">
        <article className="card doc">
          <div className="doc-meta"><Icon name="clock" size={14} />Last updated {updated}</div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <div className="doc-cta"><span><b>Have a question?</b> <span className="muted">Our team is happy to help.</span></span><Link href="/contact" className="btn btn-primary">Contact us</Link></div>
        </article>
      </div>
    </>
  );
}
