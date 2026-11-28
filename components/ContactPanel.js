import Icon from './Icon';

export default function ContactPanel({ s, title = 'Get in touch', text = 'Prefer to talk? Reach us directly, we usually reply within 1–2 business days.', subject = '' }) {
  const wa = `https://wa.me/${s.contactPhone.replace(/\D/g, '')}`;
  return (
    <div className="contact-panel">
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="contact-list">
        <a className="contact-item" href={`mailto:${s.contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}><span className="ic"><Icon name="mail" size={17} /></span><span><small>Email</small>{s.contactEmail}</span></a>
        <a className="contact-item" href={`tel:${s.contactPhone.replace(/\s/g, '')}`}><span className="ic"><Icon name="phone" size={17} /></span><span><small>Phone</small>{s.contactPhone}</span></a>
        <a className="contact-item" href={wa} target="_blank" rel="noopener noreferrer"><span className="ic"><Icon name="whatsapp" size={17} /></span><span><small>WhatsApp</small>Chat with us</span></a>
      </div>
    </div>
  );
}
