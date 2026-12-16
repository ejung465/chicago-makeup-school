// Typeset wordmark (not the client's logo file).
export default function Wordmark({ inverse = false, size = 'sm' }: { inverse?: boolean; size?: 'sm' | 'lg' }) {
  return (
    <span className={`wm wm--${size}${inverse ? ' wm--inverse' : ''}`} aria-label="Chicago Makeup School">
      <span className="wm__top" aria-hidden="true">Chicago</span>
      <span className="wm__bottom" aria-hidden="true">Makeup&nbsp;School</span>
    </span>
  );
}
