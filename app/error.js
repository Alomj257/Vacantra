'use client';
export default function Error({ reset }) {
  return (
    <div style={{ padding: '80px 20px', textAlign: 'center', fontFamily: '"Work Sans", sans-serif' }}>
      <h1>Something went wrong</h1>
      <p>Please try again in a moment.</p>
      <button onClick={() => reset()} style={{ padding: '10px 20px', cursor: 'pointer' }}>Try again</button>
    </div>
  );
}
