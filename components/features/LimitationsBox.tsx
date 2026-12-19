import { TriangleAlert, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LimitationsBoxProps {
  title?: string;
  items: string[];
  variant?: 'warning' | 'info';
  className?: string;
}

/**
 * LimitationsBox — the honest "Good to know" panel. Every limitation here
 * traces to the Phase 2.0 inventory; keep copy plain and specific.
 */
export function LimitationsBox({ title = 'Good to know', items, variant = 'warning', className }: LimitationsBoxProps) {
  const Icon = variant === 'warning' ? TriangleAlert : Info;
  return (
    <aside
      aria-label={title}
      className={cn(
        'rounded-2xl border p-5 md:p-6',
        variant === 'warning'
          ? 'border-[var(--color-amber)]/40 bg-[var(--color-amber-light)]/60'
          : 'border-[var(--color-pv-primary)]/25 bg-[var(--color-pv-lavender)]',
        className,
      )}
    >
      <h3 className="flex items-center gap-2 pv-h3 font-bold text-[var(--color-pv-ink)]">
        <span
          aria-hidden="true"
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-lg',
            variant === 'warning'
              ? 'bg-[var(--color-amber)]/25 text-[var(--color-amber-dark)]'
              : 'bg-white text-[var(--color-pv-primary)]',
          )}
        >
          <Icon size={17} />
        </span>
        {title}
      </h3>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[15px] md:text-base leading-relaxed text-[var(--color-gray-800)]">
            <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-pv-primary)]" />
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default LimitationsBox;
