import { ArrowRight, Smartphone, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import type { FeaturePalette } from '@/lib/premiumPresentation';
import { AvailabilityBar, type AvailabilityItem } from './AvailabilityBar';
import styles from './FeatureHero.module.css';

interface FeatureHeroCta { label: string; href: string }

interface FeatureHeroProps {
  eyebrow?: string;
  title: ReactNode;
  supportingHeadline?: string;
  intro?: ReactNode;
  benefits?: { icon: LucideIcon; label: string }[];
  availability?: AvailabilityItem[];
  campaignNote?: string;
  primaryCta?: FeatureHeroCta;
  secondaryCta?: FeatureHeroCta;
  visual?: ReactNode;
  variant?: 'dark' | 'light';
  layout?: 'split' | 'stacked' | 'centered';
  palette?: FeaturePalette;
  reverse?: boolean;
  className?: string;
}

/** Shared feature/masthead composition using the accepted typography, palette and CTA styles. */
export function FeatureHero({ eyebrow, title, supportingHeadline, intro, benefits, availability, campaignNote, primaryCta, secondaryCta, visual, variant = 'dark', layout = 'split', palette, reverse = false, className }: FeatureHeroProps) {
  const dark = variant === 'dark';
  const split = layout === 'split' && !!visual;
  const copy = (
    <div className={styles.copy}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 className={styles.title}>{title}</h1>
      {supportingHeadline && <p className={styles.support}>{supportingHeadline}</p>}
      {intro && <p className={styles.intro}>{intro}</p>}
      {benefits && benefits.length > 0 && (
        <ul className={styles.benefits} aria-label="Key benefits">
          {benefits.map(({ icon: Icon, label }) => <li key={label}><Icon size={17} aria-hidden="true" />{label}</li>)}
        </ul>
      )}
      {(primaryCta || secondaryCta) && (
        <div className={styles.actions}>
          {primaryCta && <Button href={primaryCta.href} variant={dark ? 'inverse' : 'primary'} size="lg">
            {primaryCta.href === '/download' && <Smartphone size={18} aria-hidden="true" />}{primaryCta.label}
          </Button>}
          {secondaryCta && <Button href={secondaryCta.href} variant={dark ? 'outline-inverse' : 'secondary'} size="lg">{secondaryCta.label}<ArrowRight size={18} aria-hidden="true" /></Button>}
        </div>
      )}
    </div>
  );
  return (
    <section data-pv-palette={palette} className={cn(styles.hero, styles[variant], className)}>
      <div className={styles.container}>
        <div className={cn(split ? styles.split : styles.stacked, split && reverse && styles.reverse, layout === 'centered' && styles.centered)}>
          {copy}
          {visual && <div className={styles.visual}>{visual}</div>}
        </div>
        {availability && availability.length > 0 ? <AvailabilityBar items={availability} iconKeys={['entitlement','internet','offline']} campaignNote={campaignNote} variant={variant} className={styles.availability} /> : null}
      </div>
    </section>
  );
}

export default FeatureHero;
