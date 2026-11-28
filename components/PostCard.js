import Link from 'next/link';
import Icon from './Icon';
import { POST_CATEGORIES } from '@/lib/constants';
import { formatDate, initials } from '@/lib/utils';

const ICONS = { 'Resume Tips': 'file', 'Interview Prep': 'users', 'Career Growth': 'trend', 'Job Search': 'search', 'Safety & Scams': 'shield', Workplace: 'building' };
export const themeOf = (cat) => `t${Math.max(0, POST_CATEGORIES.indexOf(cat)) % 6}`;
export const iconOf = (cat) => ICONS[cat] || 'news';

// minutes: reading time computed by the page (content is not loaded in list queries)
export default function PostCard({ post: p, featured = false }) {
  const mins = Math.max(1, Math.round(((p.excerpt || '').split(/\s+/).length * 14) / 60) + 2);
  if (featured) {
    return (
      <Link href={`/blog/${p.slug}`} className={`feat-post ${themeOf(p.category)}`}>
        <div className="feat-art" aria-hidden="true">
          <span className="feat-ic"><Icon name={iconOf(p.category)} size={44} strokeWidth={1.6} /></span>
          <i className="b1" /><i className="b2" /><i className="b3" />
        </div>
        <div className="feat-body">
          <span className="eyebrow"><span className="dot" />Featured · {p.category}</span>
          <h2>{p.title}</h2>
          <p>{p.excerpt}</p>
          <div className="by"><span className="av">{initials(p.author)}</span><span>{p.author}<small>{formatDate(p.createdAt)}</small></span><b className="read">Read article <Icon name="arrow" size={16} /></b></div>
        </div>
      </Link>
    );
  }
  return (
    <Link href={`/blog/${p.slug}`} className={`pc ${themeOf(p.category)}`}>
      <div className="pc-cover" aria-hidden="true">
        <span className="pc-cat"><Icon name={iconOf(p.category)} size={13} />{p.category}</span>
        <span className="pc-ic"><Icon name={iconOf(p.category)} size={38} strokeWidth={1.5} /></span>
        <i className="b1" /><i className="b2" />
      </div>
      <div className="pc-body">
        <div className="pc-meta"><span>{formatDate(p.createdAt)}</span><span className="dot-sep" /><span><Icon name="clock" size={12} /> {mins} min read</span></div>
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
        <div className="pc-foot"><span className="av">{initials(p.author)}</span><span className="who">{p.author}</span><span className="go"><Icon name="arrow" size={16} /></span></div>
      </div>
    </Link>
  );
}
