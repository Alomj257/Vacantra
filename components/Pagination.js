import Link from 'next/link';

export default function Pagination({ page, pages, basePath, params = {} }) {
  if (pages <= 1) return null;
  const href = (p) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => v && sp.set(k, v));
    if (p > 1) sp.set('page', p);
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };
  const nums = [];
  for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
  const out = [];
  nums.forEach((n, i) => {
    if (i && n - nums[i - 1] > 1) out.push(<span key={`g${n}`} className="dis">…</span>);
    out.push(n === page ? <span key={n} className="cur" aria-current="page">{n}</span> : <Link key={n} href={href(n)}>{n}</Link>);
  });
  return (
    <nav className="pager" aria-label="Pagination">
      {page > 1 ? <Link href={href(page - 1)}>← Prev</Link> : <span className="dis">← Prev</span>}
      {out}
      {page < pages ? <Link href={href(page + 1)}>Next →</Link> : <span className="dis">Next →</span>}
    </nav>
  );
}
