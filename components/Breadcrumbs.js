import Link from 'next/link';
import Icon from './Icon';

// items: [{ label, href? }] — last item is the current page (truncates with an ellipsis, never scrolls).
export default function Breadcrumbs({ items }) {
  const all = [{ label: 'Home', href: '/', home: true }, ...items];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {all.map((it, i) => {
          const last = i === all.length - 1;
          return (
            <li key={i} aria-current={last ? 'page' : undefined}>
              {last || !it.href ? <span>{it.label}</span> : <Link href={it.href}>{it.home ? <Icon name="home" size={13} /> : null}{it.label}</Link>}
              {!last ? <Icon name="right" size={13} className="sep" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
