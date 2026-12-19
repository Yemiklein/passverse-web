import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FeatureEntry } from '@/lib/catalogue';
import { MARKETING_ILLUSTRATIONS, type MarketingIllustration } from '@/lib/marketingIllustrations';
import styles from './PremiumFeatureCard.module.css';

import type { FeaturePalette } from '@/lib/premiumPresentation';
export type { FeaturePalette } from '@/lib/premiumPresentation';

interface PremiumFeatureCardProps {
  feature: FeatureEntry;
  title?: string;
  description?: string;
  illustration: MarketingIllustration;
  palette: FeaturePalette;
  variant?: 'prominent' | 'accent' | 'compact' | 'standard';
  action?: string;
}

/** One accessible link per card, with original artwork and catalogue-backed destinations. */
export function PremiumFeatureCard({
  feature,
  title = feature.title,
  description = feature.summary,
  illustration,
  palette,
  variant = 'standard',
  action = 'Explore feature',
}: PremiumFeatureCardProps) {
  const image = MARKETING_ILLUSTRATIONS[illustration];
  const className = cn(styles.card, styles[palette], styles[variant]);
  const content = (
    <>
      <div className={styles.copy}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {feature.href && (
          <span className={styles.action}>
            <span className={styles.actionText}>{action}</span><span className={styles.shortAction} aria-hidden="true">Explore</span><ArrowRight size={19} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className={styles.art}>
        <Image
          {...image}
          alt=""
          sizes={variant === 'prominent' ? '(max-width: 639px) 35vw, (max-width: 1023px) 20vw, 256px' : variant === 'accent' ? '(max-width: 639px) 35vw, 220px' : '(max-width: 639px) 35vw, 148px'}
          className={styles.illustration}
        />
      </div>
    </>
  );

  return feature.href ? (
    <Link href={feature.href} className={className} data-pv-palette={palette} aria-label={`Explore ${title} — ${description}`}>
      {content}
    </Link>
  ) : <article className={className} data-pv-palette={palette}>{content}</article>;
}
