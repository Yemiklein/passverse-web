import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { FeaturePalette } from '@/lib/premiumPresentation';

interface FeatureSectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  /**
   * Composition hint — pages rotate these so features do not fall into one
   * identical template: split (alternating), timeline, stepper, chart
   * (data panel), chat (conversation card), stacked, list.
   */
  layout?: 'split' | 'stacked' | 'centered' | 'timeline' | 'stepper' | 'chart' | 'chat' | 'list';
  /** When split, visual sits opposite the copy; flip per section to alternate. */
  reverse?: boolean;
  visual?: ReactNode;
  children: ReactNode;
  tone?: 'white' | 'lavender' | 'deep';
  palette?: FeaturePalette;
  className?: string;
}

const TONE_CLASSES = {
  white: 'bg-white',
  lavender: 'bg-[var(--pv-feature-soft,var(--card-tint))]',
  deep: 'bg-[var(--color-pv-deep)]',
} as const;

/**
 * FeatureSection — section shell with eyebrow/title/intro and a layout
 * variant. `children` is the body (steps, cards, demo, chart…); `visual`
 * is the side panel used by split/chart/chat layouts.
 */
export function FeatureSection({
  id,
  eyebrow,
  title,
  intro,
  layout = 'stacked',
  reverse = false,
  visual,
  children,
  tone = 'white',
  palette,
  className,
}: FeatureSectionProps) {
  const dark = tone === 'deep';
  const centered = layout === 'centered';

  const heading = (eyebrow || title || intro) ? (
    <div className={cn('mb-7 max-w-4xl md:mb-9', centered && 'mx-auto text-center')}>
      {eyebrow ? (
        <p className={cn('mb-3 text-xs font-bold tracking-[0.14em] uppercase', dark ? 'text-[#c6d8ff]' : 'text-[var(--pv-feature-ink,var(--card-ink))]')}>
          {eyebrow}
        </p>
      ) : null}
      {title ? (
        <h2 id={id ? `${id}-title` : undefined} className={cn('pv-route-heading text-balance', dark ? 'text-white' : 'text-[var(--color-pv-stage-navy)]')}>
          {title}
        </h2>
      ) : null}
      {intro ? (
        <p className={cn('mt-4 leading-relaxed', (dark ? 'text-[var(--color-pv-on-dark-muted)]' : 'text-[var(--color-gray-600)]') + ' text-base md:text-lg')}>
          {intro}
        </p>
      ) : null}
    </div>
  ) : null;

  const usesSplit = layout === 'split' || layout === 'chart' || layout === 'chat';

  return (
    <section id={id} data-pv-palette={palette} aria-labelledby={id && title ? `${id}-title` : undefined} className={cn('pv-route-section', TONE_CLASSES[tone], className)}>
      <div className="pv-route-container">
        {usesSplit && visual ? (
          <>
            <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
              <div className={cn('min-w-0', reverse && 'lg:col-start-2 lg:row-start-1')}>{heading}{children}</div>
              <div className={cn('min-w-0', reverse && 'lg:col-start-1 lg:row-start-1')}>{visual}</div>
            </div>
          </>
        ) : (
          <>
            {heading}
            {children}
          </>
        )}
      </div>
    </section>
  );
}

export default FeatureSection;
