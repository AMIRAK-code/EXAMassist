import { cx } from '@/components/ui';
import type { EditorialVisual } from '@/lib/seo/visuals';

/**
 * Responsive 16:9 (1200 × 675) figure served directly from Cloudflare static
 * assets (`public/seo/*`) with intrinsic dimensions and `aspect-[16/9]` locked
 * up front so Cumulative Layout Shift stays strictly zero.
 */
export function SeoFigure({
  visual,
  priority = false,
  className,
}: {
  visual: EditorialVisual | null;
  priority?: boolean;
  className?: string;
}) {
  if (!visual) return null;
  return (
    <figure className={cx('my-8', className)}>
      <div className="aspect-[16/9] w-full overflow-hidden rounded-card border border-line bg-surface">
        <img
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          className="block h-full w-full object-cover"
        />
      </div>
      {visual.caption ? (
        <figcaption className="mt-2 font-sans text-xs text-ink-subtle">{visual.caption}</figcaption>
      ) : null}
    </figure>
  );
}
