// A photo from the editor: picks the right crop and keeps the editor's focal point in frame.
import type { Img } from '../lib/content';

export default function CmsImage({ img, crop, sizes, className, priority = false }: { img: NonNullable<Img>; crop: 'portrait' | 'landscape' | 'wide' | 'square'; sizes: string; className?: string; priority?: boolean }) {
  const c = img.sizes?.[crop];
  const set = [c?.url && c.width ? `${c.url} ${c.width}w` : null, img.width ? `${img.url} ${img.width}w` : null].filter(Boolean).join(', ');
  return (
    <img
      className={className}
      src={c?.url || img.url}
      srcSet={set || undefined}
      sizes={sizes}
      width={c?.width ?? img.width}
      height={c?.height ?? img.height}
      alt={img.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: `${img.focalX ?? 50}% ${img.focalY ?? 50}%` }}
    />
  );
}
