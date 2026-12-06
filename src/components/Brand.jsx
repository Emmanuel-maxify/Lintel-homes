// Lintel mark: a doorway seen face-on. Two posts in Carbon, the lintel across
// the top in Signal. The opening is the point: the mark is mostly empty space.
export function Mark({ size = 32, className = '', title, post = 'currentColor', beam = 'var(--color-signal)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false">
      {title && <title>{title}</title>}
      <rect x="3" y="5" width="26" height="6" fill={beam} />
      <rect x="6" y="11" width="5" height="17" fill={post} />
      <rect x="21" y="11" width="5" height="17" fill={post} />
    </svg>
  );
}

export function Wordmark({ className = '', size = 30 }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark size={size} />
      <span className="wordmark">Lintel</span>
    </span>
  );
}
