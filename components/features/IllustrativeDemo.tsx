import type { ReactNode } from 'react';
import { MousePointerClick } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IllustrativeDemoProps {
  title?: string;
  caption: string;
  children: ReactNode;
  variant?: 'card' | 'dark' | 'chat';
  className?: string;
}

/**
 * IllustrativeDemo — labelled shell for every interactive website demo.
 * Rules (FEATURE_MARKETING_PLAN §6): original micro-examples only, no live
 * API calls, no fake student stats, keyboard-operable controls, and the
 * caption below always states this is not the real app. Motion inside
 * demos must respect prefers-reduced-motion (global CSS already does).
 */
export function IllustrativeDemo({ title, caption, children, variant = 'card', className }: IllustrativeDemoProps) {
  const dark = variant === 'dark';
  return (
    <section
      aria-label={title ?? 'Illustrative demonstration'}
      className={cn(
        'overflow-hidden rounded-[var(--radius-pv-feature)] border shadow-[var(--shadow-elevated-2)]',
        dark
          ? 'border-[var(--color-pv-deep)] bg-[var(--color-pv-deep)] text-white'
          : variant === 'chat'
            ? 'border-[var(--color-border)] bg-white'
            : 'border-[var(--color-border)] bg-white',
        className,
      )}
    >
      <header
        className={cn(
          'flex items-center gap-2 px-5 py-3.5',
          dark ? 'bg-white/5' : 'bg-[var(--pv-feature-soft,var(--card-tint))]',
        )}
      >
        <MousePointerClick
          size={17}
          aria-hidden="true"
          className={dark ? 'text-[#bceaff]' : 'text-[var(--pv-feature-ink,var(--card-ink))]'}
        />
        <p className={cn('text-sm font-bold', dark ? 'text-white' : 'text-[var(--color-pv-ink)]')}>
          {title ?? 'Try the idea'}
          <span
            className={cn(
              'ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase',
              dark ? 'bg-[var(--color-pv-electric)]/20 text-[#bceaff]' : 'bg-white text-[var(--pv-feature-ink,var(--card-ink))]',
            )}
          >
            Illustrative
          </span>
        </p>
      </header>
      <div className="p-5 md:p-6">{children}</div>
      <p
        className={cn(
          'border-t px-5 py-3 text-caption',
          dark ? 'border-white/10 text-[var(--color-pv-on-dark-muted)]' : 'border-[var(--color-border)] text-[var(--color-gray-600)]',
        )}
      >
        {caption}
      </p>
    </section>
  );
}

export default IllustrativeDemo;
