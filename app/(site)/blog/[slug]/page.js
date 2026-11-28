import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PostCard from '@/components/PostCard';
import AdSlot from '@/components/AdSlot';
import ShareButtons from '@/components/ShareButtons';
import NewsletterForm from '@/components/NewsletterForm';
import { getPostBySlug, getPosts } from '@/lib/data';
import { SITE } from '@/lib/constants';
import { formatDate, renderRich, readTime, stripText } from '@/lib/utils';

export async function generateMetadata({ params }) {
  const p = await getPostBySlug(params.slug);
  if (!p) return { title: 'Article not found', robots: { index: false } };
  const description = p.metaDescription || p.excerpt || stripText(p.content, 158);
  return { title: p.title, description, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: 'article', title: p.title, description, publishedTime: p.createdAt, modifiedTime: p.updatedAt } };
}

// Splits the article roughly in half so an ad can sit between paragraphs.
function splitHtml(html) {
  const parts = html.split('</p>');
  if (parts.length < 6) return [html, ''];
  const mid = Math.floor(parts.length / 2);
  return [parts.slice(0, mid).join('</p>') + '</p>', parts.slice(mid).join('</p>')];
}

export default async function Article({ params }) {
  const p = await getPostBySlug(params.slug);
  if (!p) notFound();
  const more = (await getPosts({ limit: 4 })).items.filter((x) => x.slug !== p.slug).slice(0, 3);
  const [a, b] = splitHtml(renderRich(p.content));
  const url = `${SITE.url}/blog/${p.slug}`;
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.excerpt, datePublished: p.createdAt, dateModified: p.updatedAt, author: { '@type': 'Organization', name: p.author }, publisher: { '@type': 'Organization', name: 'Vacantra', logo: { '@type': 'ImageObject', url: `${SITE.url}/icon.svg` } }, mainEntityOfPage: url };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Career advice', href: '/blog' }, { label: p.title }]} />
          <h1>{p.title}</h1>
          <p className="post-meta" style={{ fontSize: '.82rem' }}>By {p.author} · {formatDate(p.createdAt)} · {readTime(p.content)} min read</p>
        </div>
      </section>
      <div className="container page-body">
        <div className="layout">
          <article className="card pad" style={{ padding: 'clamp(14px,3vw,24px)' }}>
            <div style={{ marginBottom: 16 }}><AdSlot position="inline" /></div>
            <div className="prose" dangerouslySetInnerHTML={{ __html: a }} />
            {b ? <><AdSlot position="inline" /><div className="prose" dangerouslySetInnerHTML={{ __html: b }} /></> : null}
            <div style={{ height: 18 }} />
            <b style={{ display: 'block', marginBottom: 10 }}>Share this article</b>
            <ShareButtons url={url} title={p.title} />
            <div style={{ marginTop: 18 }}><AdSlot position="inline" /></div>
          </article>
          <aside className="stack sticky">
            <div className="card pad" style={{ background: 'var(--navy)', color: '#fff', border: 0 }}>
              <h3 style={{ color: '#fff' }}>Weekly jobs digest</h3>
              <p style={{ color: '#c3cde4', fontSize: '.84rem' }}>New openings and career tips, straight to your inbox.</p>
              <NewsletterForm source="article" />
            </div>
            <AdSlot position="sidebar" />
          </aside>
        </div>
        {more.length ? (
          <section className="section">
            <div className="section-head"><h2>More to read</h2></div>
            <div className="pc-grid">{more.map((m) => <PostCard key={m._id} post={m} />)}</div>
          </section>
        ) : null}
      </div>
    </>
  );
}
