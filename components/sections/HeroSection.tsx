import { Sparkles, Timer, WifiOff, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PremiumDeviceMockup } from '@/components/ui/PremiumDeviceMockup';
import { DOWNLOAD_PAGE_URL } from '@/lib/constants';
import { COMPLIMENTARY_CAMPAIGN } from '@/lib/catalogue';
import { MARKETING_SCREENSHOTS } from '@/lib/marketingScreenshots';
import styles from './HeroSection.module.css';

const capabilities = [
  { Icon: Sparkles, label: 'AI explanations', sub: 'Learn why answers are right' },
  { Icon: Timer, label: 'Timed mock exams', sub: '60-minute rehearsal' },
  { Icon: WifiOff, label: 'Works offline', sub: 'After first download' },
  { Icon: TrendingUp, label: 'Progress analytics', sub: 'See your learning trends' },
] as const;

export function HeroSection() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={styles.composition}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Your smarter path to exam success</p>
            <h1 id="home-hero-title" className={styles.title}>
              <span>Prepare smarter.</span>
              <span className={styles.highlight}>Achieve more.</span>
            </h1>
            <p className={styles.description}>
              Go beyond past questions. Learn with AI, master your weak areas and
              build the confidence to succeed.
            </p>
            <div className={styles.actions}>
              <Button href={DOWNLOAD_PAGE_URL} size="lg" variant="inverse" className={styles.action} aria-label="Download PassVerse free for Android">
                Download for Android
              </Button>
              <Button href="/how-it-works" size="lg" variant="outline-inverse" className={styles.action} aria-label="See how PassVerse works">
                See how it works
              </Button>
            </div>
            <div className={styles.details}>
              {COMPLIMENTARY_CAMPAIGN.active && (
                <p>{COMPLIMENTARY_CAMPAIGN.label} available</p>
              )}
              <p className={styles.exams}>JAMB · WAEC · GCE · Post-UTME</p>
              <p className={styles.install}>Free for Android · Direct download with install guide</p>
            </div>
          </div>
          <div className={styles.product}>
            <PremiumDeviceMockup
              screenshot={MARKETING_SCREENSHOTS['home-dashboard-light']}
              alt="PassVerse light-mode dashboard showing the start practice card, sample study activity, JAMB and WAEC shortcuts, and bottom navigation"
              className={styles.phone}
              sizes="(max-width: 479px) 64vw, (max-width: 767px) 280px, (max-width: 1023px) 240px, 340px"
              eager
            />
          </div>
        </div>
      </section>
      <div className="bg-[var(--color-pv-stage-navy)] text-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 border-t border-white/12 px-5 py-6 lg:grid-cols-4 lg:px-8">
          {capabilities.map(({ Icon, label, sub }) => (
            <li key={label} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-[var(--color-pv-ice-highlight)] ring-1 ring-white/10">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{label}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-white/70">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default HeroSection;
