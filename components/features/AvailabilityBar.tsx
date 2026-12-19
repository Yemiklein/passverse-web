import type { LucideIcon } from 'lucide-react';
import { Wifi, WifiOff, Crown, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AvailabilityItem {
  label: string;
  value: string;
  icon?: LucideIcon;
}

const DEFAULT_ICONS: Record<string, LucideIcon> = {
  entitlement: Crown,
  internet: Wifi,
  offline: WifiOff,
};

interface AvailabilityBarProps {
  items: AvailabilityItem[];
  /** Keys into DEFAULT_ICONS applied when an item has no explicit icon. */
  iconKeys?: string[];
  campaignNote?: string;
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * AvailabilityBar — the Free/Premium · Internet · Offline chip row every
 * feature page shows. The complimentary-campaign note renders as a visually
 * separate strip below the durable entitlements (owner decision 3).
 */
export function AvailabilityBar({
  items,
  iconKeys = [],
  campaignNote,
  variant = 'light',
  className,
}: AvailabilityBarProps) {
  const dark = variant === 'dark';
  return (
    <div className={className}>
      <dl
        className={cn(
          'grid gap-4 rounded-2xl border p-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] sm:p-5',
          dark
            ? 'border-white/15 bg-white/5'
            : 'border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)]',
        )}
      >
        {items.map((item, i) => {
          const Icon = item.icon ?? DEFAULT_ICONS[iconKeys[i] ?? ''];
          return (
            <div key={item.label} className="flex items-start gap-2.5">
              {Icon ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                    dark
                      ? 'bg-white/10 text-[#bceaff]'
                      : 'bg-[var(--pv-feature-soft,var(--card-tint))] text-[var(--pv-feature-ink,var(--card-ink))]',
                  )}
                >
                  <Icon size={15} />
                </span>
              ) : null}
              <div>
                <dt
                  className={cn(
                    'text-[11px] font-semibold tracking-wider uppercase',
                    dark ? 'text-[#e0eaff]' : 'text-[#475574]',
                  )}
                >
                  {item.label}
                </dt>
                <dd
                  className={cn(
                    'text-sm font-medium',
                    dark ? 'text-white' : 'text-[var(--color-pv-ink)]',
                  )}
                >
                  {item.value}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
      {campaignNote ? (
        <p
          className={cn(
            'mt-3 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm leading-relaxed',
            dark
              ? 'border-[var(--color-pv-electric)]/40 bg-[var(--color-pv-electric)]/10 text-[#e0eaff]'
              : 'border-[var(--color-pv-primary)]/25 bg-[var(--color-pv-lavender)] text-[var(--color-pv-ink)]',
          )}
        >
          <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>
            <strong className={cn('font-semibold', dark ? 'text-white' : 'text-[var(--color-pv-deep)]')}>
              Complimentary access:{' '}
            </strong>
            {campaignNote}
          </span>
        </p>
      ) : null}
    </div>
  );
}

export default AvailabilityBar;
