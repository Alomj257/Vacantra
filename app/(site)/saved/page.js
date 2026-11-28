import Breadcrumbs from '@/components/Breadcrumbs';
import AdSlot from '@/components/AdSlot';
import SavedJobs from './SavedJobs';

export const metadata = { title: 'Saved Jobs', description: 'Jobs you bookmarked on Vacantra.', robots: { index: false, follow: true } };

export default function Saved() {
  return (
    <>
      <section className="page-head"><div className="container"><Breadcrumbs items={[{ label: 'Saved jobs' }]} /><h1>Saved jobs</h1><p>Jobs you bookmarked on this device. They are stored in your browser, so no account is needed.</p></div></section>
      <div className="container page-body"><SavedJobs /><div className="ad-row"><AdSlot position="inline" /></div></div>
    </>
  );
}
