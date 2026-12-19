import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PremiumDeviceMockup } from '@/components/ui/PremiumDeviceMockup';
import { MARKETING_SCREENSHOTS } from '@/lib/marketingScreenshots';
import styles from './DeviceShowcaseSection.module.css';

export function DeviceShowcaseSection() {
  return (
    <section id="app-themes" aria-labelledby="app-themes-title" className="pv-home-section bg-white">
      <div className="pv-home-container">
        <div className={styles.showcase}>
          <div className={styles.copy}>
            <h2 id="app-themes-title" className="pv-home-heading">Your next step, always close at hand.</h2>
            <p className="pv-home-intro">See your daily study activity and return to practice from Home. Choose the light or dark theme that feels comfortable while you study.</p>
            <p className={styles.support}>Your study plan, Mistake Notebook and Adaptive Learning are all within reach.</p>
            <Button href="/features" className="mt-6 justify-center rounded-[var(--radius-product-cta)]" size="lg">
              Explore all features <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
          <div className={styles.devices}>
            <figure className={styles.light}>
              <PremiumDeviceMockup screenshot={MARKETING_SCREENSHOTS['home-dashboard-light']} alt="PassVerse dashboard in light mode with practice shortcuts and sample study activity" angle="front" size="compact" className={styles.phone} sizes="(max-width: 639px) 39vw, (max-width: 1023px) 220px, 245px" />
              <figcaption>Light mode</figcaption>
            </figure>
            <figure className={styles.dark}>
              <PremiumDeviceMockup screenshot={MARKETING_SCREENSHOTS['home-dashboard-dark']} alt="PassVerse dashboard in dark mode with practice shortcuts and sample study activity" angle="front" size="compact" className={styles.phone} sizes="(max-width: 639px) 39vw, (max-width: 1023px) 220px, 245px" />
              <figcaption>Dark mode</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
