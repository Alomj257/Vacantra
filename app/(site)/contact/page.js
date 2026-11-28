import ContactForm from './ContactForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import Icon from '@/components/Icon';
import { getSettings } from '@/lib/data';

export const metadata = { title: 'Contact Us', description: 'Contact the Vacantra team for support, job listing corrections, job posting requests, partnerships or advertising.', alternates: { canonical: '/contact' } };

export default async function Contact() {
  const s = await getSettings();
  const phone = s.contactPhone || '';
  const wa = `https://wa.me/${phone.replace(/\D/g, '')}`;
  const map = `https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`;
  const open = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`;
  return (
    <>
      <section className="page-head ct-head"><div className="container"><Breadcrumbs items={[{ label: 'Contact' }]} /><h1>Contact us</h1><p>Questions, feedback, a job to correct or remove, or a partnership idea? We read every message and reply within 1 to 2 business days.</p></div></section>
      <div className="container page-body ct-body">
        <div className="two-col">
          <div className="stack">
            <ContactForm />
            <div className="ct-tips">
              <div><b><Icon name="clock" size={15} />Reply time</b>We reply within 1 to 2 business days, Monday to Saturday.</div>
              <div><b><Icon name="alert" size={15} />Report a job</b>Fake, expired or wrong listing? Include the job link in your message.</div>
              <div><b><Icon name="briefcase" size={15} />Hiring?</b>To list an opening, use the <a href="/post-a-job">Post a Job</a> form. Partnerships and ads are welcome here.</div>
            </div>
          </div>
          <aside className="stack">
            <div className="ct-info">
              <h2>Contact details</h2>
              <ul className="ct-list">
                <li><a href={`mailto:${s.contactEmail}`}><span className="ic"><Icon name="mail" size={16} /></span><span className="tx"><small>Email</small>{s.contactEmail}</span></a></li>
                <li><a href={`tel:${phone.replace(/\s/g, '')}`}><span className="ic"><Icon name="phone" size={16} /></span><span className="tx"><small>Phone</small>{phone}</span></a></li>
                <li><a href={wa} target="_blank" rel="noopener noreferrer"><span className="ic"><Icon name="whatsapp" size={16} /></span><span className="tx"><small>WhatsApp</small>Chat with us</span></a></li>
                <li><div><span className="ic"><Icon name="clock" size={16} /></span><span className="tx"><small>Support hours</small>{s.officeHours}</span></div></li>
              </ul>
              <div className="ct-map">
                <iframe title={`Map of ${s.address}`} src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                <div className="ct-map-foot">
                  <span><Icon name="pin" size={15} />{s.address}</span>
                  <a href={open} target="_blank" rel="noopener noreferrer">Open in Maps <Icon name="up" size={13} /></a>
                </div>
              </div>
            </div>
            <div className="notice warn">Vacantra is not the employer for listed jobs. For questions about a specific hiring decision, contact the employer directly.</div>
          </aside>
        </div>
      </div>
    </>
  );
}
