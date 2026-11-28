import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="container page-body" style={{ textAlign: 'center', paddingTop: 120 }}>
      <div style={{ fontSize: '4.5rem', fontWeight: 500, color: 'var(--cobalt)', lineHeight: 1 }}>404</div>
      <h1 style={{ fontSize: '2rem' }}>This opportunity moved on</h1>
      <p className="muted">The page you are looking for does not exist or the job has been removed.</p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/jobs" className="btn btn-primary">Browse jobs</Link>
        <Link href="/" className="btn btn-outline">Go home</Link>
      </div>
    </div>
  );
}
