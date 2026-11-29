import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';
import JobTicker from '@/components/JobTicker';
import Tracker from '@/components/Tracker';
import { getSettings, getLatestJobs, getVisitorTotal } from '@/lib/data';

export default async function SiteLayout({ children }) {
  const [s, jobs] = await Promise.all([getSettings(), getLatestJobs(12)]);
  const visitors = s.showVisitorCount ? await getVisitorTotal() : 0;
  return (
    <>
      <a href="#main" className="sr-only">Skip to content</a>
      <JobTicker jobs={jobs.map((j) => ({ slug: j.slug, title: j.title, company: j.company, location: j.location }))} />
      <Header siteName={s.siteName} email={s.contactEmail} phone={s.contactPhone} />
      <main id="main">{children}</main>
      <Footer settings={s} visitors={visitors} />
      <CookieBanner />
      <Tracker />
    </>
  );
}
