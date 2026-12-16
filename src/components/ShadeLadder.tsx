import type { CSSProperties } from 'react';
// Foundation-style shade chips: a quiet nod to the "deep skin tones" and "all backgrounds" content.
const shades = ['#f1d9c4', '#e8c6a8', '#ddb18f', '#cf9d78', '#bf8762', '#a9714d', '#93603f', '#7c4e33', '#663f2a', '#523222', '#3f271b', '#2c1c14'];
export default function ShadeLadder({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`ladder${compact ? ' ladder--compact' : ''}`} aria-hidden="true">
      {shades.map((c, i) => (
        <span key={c} style={{ '--c': c } as CSSProperties}>
          <i className="mono">{String((i + 1) * 10).padStart(3, '0')}</i>
        </span>
      ))}
    </div>
  );
}
