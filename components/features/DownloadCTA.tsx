import { ArrowRight, Smartphone } from 'lucide-react';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { APP_INSTALL_URL } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { MARKETING_ILLUSTRATIONS } from '@/lib/marketingIllustrations';

interface DownloadCTAProps {
  heading?: ReactNode;
  body?: ReactNode;
  variant?: 'dark' | 'brand' | 'light';
  href?: string;
  className?: string;
}

/** Contextual close using the shared Android CTA and the original study illustration. */
export function DownloadCTA({ heading = 'Try it in the app', body = 'Download PassVerse free for Android and open this feature with your own subjects.', variant = 'dark', href = APP_INSTALL_URL, className }: DownloadCTAProps) {
  const dark = variant !== 'light';
  return (
    <section aria-label="Download PassVerse for Android" className={cn('grid items-center gap-6 overflow-hidden rounded-[var(--radius-pv-feature)] p-6 sm:p-9 lg:grid-cols-[1fr_240px] lg:gap-10 lg:p-12', dark ? 'bg-[radial-gradient(ellipse_at_82%_50%,var(--pv-feature-glow),transparent_58%),linear-gradient(120deg,#101e52,var(--pv-feature-deep))] text-white' : 'border border-[#dbe5fa] bg-[var(--pv-feature-soft,var(--card-tint))] text-[var(--color-pv-stage-navy)]', className)}>
      <div>
        <h2 className="pv-route-heading text-balance">{heading}</h2>
        {body && <p className={cn('mt-4 max-w-2xl leading-relaxed', dark ? 'text-[#e0eaff]' : 'text-[#475574]')}>{body}</p>}
        <Button href={href} variant={dark ? 'inverse' : 'primary'} size="lg" className="mt-6 rounded-[var(--radius-product-cta)] justify-center"><Smartphone size={18} aria-hidden="true" />Download for Android<ArrowRight size={18} aria-hidden="true" /></Button>
        <p className={cn('mt-4 text-sm leading-relaxed', dark ? 'text-[#d3e0ff]' : 'text-[#475574]')}>Free direct download with install guide — Android APK from this website.</p>
      </div>
      <Image {...MARKETING_ILLUSTRATIONS.booksShield} alt="" sizes="(max-width: 639px) 140px, 240px" className="mx-auto h-auto w-full max-w-[175px] drop-shadow-lg lg:max-w-[240px]" />
    </section>
  );
}
export default DownloadCTA;
