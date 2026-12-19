import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { FeatureEntry } from '@/lib/catalogue';
import { getFeaturePresentation } from '@/lib/premiumPresentation';
import { MARKETING_ILLUSTRATIONS } from '@/lib/marketingIllustrations';

interface FeatureCardProps {
  feature: FeatureEntry;
  icon?: LucideIcon;
  variant?: 'card' | 'row' | 'compact';
  className?: string;
}

const STATUS_LABELS: Record<FeatureEntry['appStatus'], string> = {
  available: 'In the app',
  'available-partial': 'In the app — growing',
  'available-gated': 'Premium in the app',
};

function CardShell({ href, className, children, palette }: { href: string | null; className: string; children: ReactNode; palette: string }) {
  return href ? <Link href={href} className={className} data-pv-palette={palette}>{children}</Link> : <article className={className} data-pv-palette={palette}>{children}</article>;
}

/** Catalogue-backed feature detail cards using the same colours and artwork as the homepage. */
export function FeatureCard({ feature, variant = 'card', className }: FeatureCardProps) {
  const { palette, illustration } = getFeaturePresentation(feature.key);
  const linked = feature.href !== null;
  const electric = palette === 'electric';
  const row = variant === 'row';
  const compact = variant === 'compact';
  return (
    <CardShell href={feature.href} palette={palette} className={cn(
      'group relative grid min-w-0 items-center gap-4 overflow-hidden rounded-[var(--radius-pv-feature)] border border-white/80 bg-[linear-gradient(135deg,var(--card-tint),var(--card-rich))] p-5 shadow-[var(--shadow-elevated-1)]',
      electric ? 'text-white' : 'text-[var(--color-pv-stage-navy)]',
      row || compact ? 'grid-cols-[minmax(0,1fr)_minmax(70px,24%)] sm:p-6' : 'grid-cols-[minmax(0,1fr)_minmax(70px,28%)] h-full sm:p-6',
      linked && 'transition-shadow hover:shadow-[var(--shadow-elevated-2)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-pv-stage-royal)]',
      className,
    )}>
      <div className="min-w-0">
        <span className={cn('mb-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold', electric ? 'bg-white/15 text-white' : 'bg-white/80 text-[var(--card-ink)]')}>
          {STATUS_LABELS[feature.appStatus]}
        </span>
        <h3 className="text-[clamp(1.2rem,2vw,1.5rem)] font-extrabold leading-tight tracking-tight">{feature.title}</h3>
        <p className={cn('mt-2 text-[15px] leading-relaxed', electric ? 'text-[#eef3ff]' : 'text-[#344263]')}>{feature.summary}</p>
        {row && <p className={cn('mt-3 text-sm leading-relaxed', electric ? 'text-[#eef3ff]' : 'text-[#344263]')}><strong>{feature.availability.entitlement}</strong>{' · '}{feature.availability.internet}{' · '}{feature.availability.offline}</p>}
        {linked && <span className={cn('mt-3 inline-flex items-center gap-2 text-sm font-bold', electric ? 'text-white' : 'text-[var(--card-ink)]')}>Explore feature <ArrowRight size={16} aria-hidden="true" /></span>}
      </div>
      <Image {...MARKETING_ILLUSTRATIONS[illustration]} alt="" sizes="(max-width: 639px) 88px, 130px" className="h-auto w-full max-w-36 justify-self-center drop-shadow-md" />
    </CardShell>
  );
}
export default FeatureCard;
