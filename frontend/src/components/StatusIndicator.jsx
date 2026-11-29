export default function StatusIndicator({ status, t, error }) {
  const text = error || t[status];
  return <p className={`status ${error ? 'is-error' : ''}`} role="status" aria-live="polite">{text}</p>;
}
