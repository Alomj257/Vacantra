// Brand loader: cobalt ring with an orbiting sun dot.
export default function Loader({ label = 'Loading', inline = false }) {
  return (
    <div className={`loader${inline ? ' inline' : ''}`} role="status" aria-live="polite">
      <span className="loader-ring" aria-hidden="true"><i /></span>
      {label ? <span className="loader-txt">{label}…</span> : null}
    </div>
  );
}
