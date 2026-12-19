import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

export type VisualKind = 'screenshot' | 'illustration' | 'diagram' | 'chart' | 'workflow';
export type VisualAspect = 'phone' | 'wide' | 'square' | 'natural';

interface ReplaceableVisualProps {
  kind?: VisualKind;
  /** `pending` renders the fallback illustration — never a fabricated screenshot. */
  status?: 'ready' | 'pending';
  /** Primary image (approved screenshot/illustration). */
  src?: string;
  /** Fallback shown while an approved asset is pending (production illustration). */
  fallbackSrc?: string;
  alt: string;
  caption?: string;
  aspect?: VisualAspect;
  /** Explicitly label the visual as illustrative (demos, placeholders). */
  illustrative?: boolean;
  /** Bare: image only, no bordered container (heroes with artwork). */
  bare?: boolean;
  className?: string;
}

const ASPECT_CLASSES: Record<VisualAspect, string> = {
  phone: 'aspect-[9/19] max-w-[290px]',
  wide: 'aspect-[16/10]',
  square: 'aspect-square',
  natural: '',
};

const KIND_LABELS: Record<VisualKind, string> = {
  screenshot: 'App screenshot',
  illustration: 'Illustration',
  diagram: 'Diagram',
  chart: 'Progress illustration',
  workflow: 'Workflow illustration',
};

/**
 * ReplaceableVisual — aspect-locked container for screenshots, diagrams and
 * charts. Drop-in replacement point for the Dec 19 render and for future
 * owner-approved v1.1.1 screenshots: swap `src`/`status`, layout is stable.
 */
export function ReplaceableVisual({
  kind = 'illustration',
  status = 'ready',
  src,
  fallbackSrc,
  alt,
  caption,
  aspect = 'natural',
  illustrative = false,
  bare = false,
  className,
}: ReplaceableVisualProps) {
  const effectiveSrc = status === 'ready' ? src : fallbackSrc;
  const showPendingNote = status === 'pending';
  const label = illustrative
    ? 'Illustrative example — not a screenshot of the real app'
    : showPendingNote
      ? `${KIND_LABELS[kind]} coming soon — illustration shown`
      : KIND_LABELS[kind];

  return (
    <figure className={cn('w-full', className)}>
      <div
        className={cn(
          'relative mx-auto w-full',
          !bare && 'overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-pv-lavender)]',
          ASPECT_CLASSES[aspect],
          aspect === 'natural' && !bare && 'p-6',
        )}
      >
        {effectiveSrc ? (
          <Image
            src={effectiveSrc}
            alt={alt}
            width={720}
            height={1280}
            sizes="(max-width: 768px) 90vw, 560px"
            className={aspect === 'natural' ? 'mx-auto h-auto w-full max-w-[420px] object-contain' : 'h-full w-full object-cover'}
          />
        ) : (
          <div className="flex h-full min-h-40 flex-col items-center justify-center gap-2 p-6 text-center text-[var(--color-gray-600)]">
            <ImageOff size={28} aria-hidden="true" />
            <p className="text-sm font-medium">{label}</p>
          </div>
        )}
        {!bare ? (
          <span className="absolute top-3 left-3 rounded-full bg-[var(--color-pv-deep)]/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
            {label}
          </span>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-caption text-[var(--color-gray-600)]">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export default ReplaceableVisual;
