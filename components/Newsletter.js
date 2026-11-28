import NewsletterForm from './NewsletterForm';

export default function Newsletter({ source = 'website' }) {
  return (
    <section className="newsletter" aria-labelledby="nl-title">
      <div>
        <h2 id="nl-title" style={{ color: '#fff' }}>Get fresh jobs in your inbox</h2>
        <p>Join the Vacantra newsletter. A weekly digest of new openings, deadlines closing soon and one practical career tip. No spam, unsubscribe anytime.</p>
      </div>
      <NewsletterForm source={source} />
    </section>
  );
}
