import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FeatureEntry } from '@/lib/catalogue';
import { FeatureCard } from './FeatureCard';

interface RelatedFeaturesProps {
  features: FeatureEntry[];
  iconFor?: (key: string) => LucideIcon | undefined;
  title?: string;
  variant?: 'rail' | 'list';
  className?: string;
}

export function RelatedFeatures({ features, title = 'Related features', variant = 'rail', className }: RelatedFeaturesProps) {
  if (!features.length) return null;
  return (
    <nav aria-label={title} className={className}>
      <h2 className="pv-route-heading text-[var(--color-pv-stage-navy)]">{title}</h2>
      <ul className={cn('mt-5', variant === 'rail' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col gap-3')}>
        {features.map(feature => <li key={feature.key} className="min-w-0"><FeatureCard feature={feature} variant="compact" className="h-full" /></li>)}
      </ul>
    </nav>
  );
}
export default RelatedFeatures;
