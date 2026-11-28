import JobSubmitForm from './JobSubmitForm';
import ContactPanel from '@/components/ContactPanel';
import Breadcrumbs from '@/components/Breadcrumbs';
import Icon from '@/components/Icon';
import { getSettings } from '@/lib/data';

export const metadata = { title: 'Post a Job on Vacantra', description: 'Submit your job opening on Vacantra. Our team reviews every listing and publishes it once approved.', alternates: { canonical: '/post-a-job' } };

export default async function PostJob() {
  const s = await getSettings();
  return (
    <>
      <section className="page-head"><div className="container"><Breadcrumbs items={[{ label: 'Post a job' }]} /><h1>Post a job on Vacantra</h1><p>Fill in the form below. Our team reviews each listing and publishes it once approved, free of charge.</p></div></section>
      <div className="container page-body">
        <div className="steps">
          <div className="step"><div><b>Fill the form</b><span>Share the company, role and how candidates should apply.</span></div></div>
          <div className="step"><div><b>We review it</b><span>An admin checks that the job is genuine and complete.</span></div></div>
          <div className="step"><div><b>It goes live</b><span>Approved jobs are published with your logo and apply link.</span></div></div>
        </div>
        <div className="two-col">
          <JobSubmitForm />
          <aside className="stack">
            <div className="notice"><Icon name="shield" size={14} style={{ verticalAlign: '-2px' }} /> We only publish genuine jobs and never promote listings that ask candidates for money.</div>
            <ContactPanel s={s} title="Prefer to talk?" text="Share the job details by email, phone or WhatsApp." subject="Job posting request" />
          </aside>
        </div>
      </div>
    </>
  );
}
