import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqListProps {
  items: FaqItem[];
  className?: string;
}

/**
 * FaqList — accessible details/summary accordion with a visible
 * expand/collapse indicator. Native semantics: keyboard operable,
 * no JavaScript required.
 */
export function FaqList({ items, className }: FaqListProps) {
  return (
    <div className={cn('mx-auto flex max-w-4xl flex-col gap-3', className)}>
      {items.map((faq) => (
        <details
          key={faq.q}
          className="group rounded-2xl border border-[var(--color-border)] bg-white px-5 py-4 sm:px-6 sm:py-5 shadow-[var(--shadow-sm)]"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[var(--color-pv-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] md:text-lg [&::-webkit-details-marker]:hidden">
            {faq.q}
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--pv-feature-soft,var(--card-tint))] text-[var(--pv-feature-ink,var(--card-ink))] transition-transform duration-200 group-open:rotate-180"
            >
              <ChevronDown size={17} />
            </span>
          </summary>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-gray-600)] md:text-base">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}

export default FaqList;
