import { useEffect, useRef, useState } from 'react';

// "Live site" tab: the real page in a frame. The page listens for published changes
// and updates itself; Reload is there as a manual fallback.
const PAGES = [
  { path: '/', label: 'Home' },
  { path: '/program', label: 'Program' },
  { path: '/enroll', label: 'Dates & Enrollment' },
];

export function PreviewPane() {
  const [path, setPath] = useState('/');
  const [nonce, setNonce] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  useEffect(() => setNonce((n) => n + 1), [path]);

  const btn = (active: boolean): React.CSSProperties => ({
    font: 'inherit',
    fontSize: 13,
    padding: '6px 12px',
    border: '1px solid #16110f',
    background: active ? '#16110f' : 'transparent',
    color: active ? '#f7f5f1' : '#16110f',
    cursor: 'pointer',
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 12, borderBottom: '1px solid #ddd', flexWrap: 'wrap' }}>
        {PAGES.map((p) => (
          <button key={p.path} type="button" style={btn(p.path === path)} onClick={() => setPath(p.path)}>
            {p.label}
          </button>
        ))}
        <button type="button" style={{ ...btn(false), marginLeft: 'auto' }} onClick={() => setNonce((n) => n + 1)}>
          Reload
        </button>
        <a href={`${origin}${path}`} target="_blank" rel="noopener" style={{ fontSize: 13 }}>
          Open in new tab ↗
        </a>
      </div>
      <p style={{ margin: 0, padding: '8px 12px', fontSize: 12, color: '#6d625a' }}>
        Shows what visitors see. Changes appear here a few seconds after you press <strong>Publish</strong>.
      </p>
      <iframe
        key={nonce}
        ref={frame}
        title="Live site preview"
        src={`${origin}${path}?studio-preview=1`}
        style={{ flex: 1, width: '100%', border: 0, background: '#f7f5f1' }}
      />
    </div>
  );
}
