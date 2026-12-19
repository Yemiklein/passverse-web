import { MARKETING_SCREENSHOTS, type MarketingScreenshot } from '@/lib/marketingScreenshots';
import { cn } from '@/lib/utils';
import { PremiumDeviceMockup } from '@/components/ui/PremiumDeviceMockup';
import styles from './AppScreenshot.module.css';

interface AppScreenshotProps {
  screen: MarketingScreenshot;
  alt: string;
  caption?: string;
  className?: string;
  dark?: boolean;
  eager?: boolean;
  angle?: 'front' | 'three-quarter';
}

/** Original app screenshots in the accepted cobalt housing. Long captures retain
 * their full content in a keyboard-scrollable screen at their native proportions.
 */
export function AppScreenshot({ screen, alt, caption, className, dark = false, eager = false, angle = 'front' }: AppScreenshotProps) {
  const image = MARKETING_SCREENSHOTS[screen];
  const long = image.height / image.width > 2.35;

  return (
    <figure className={cn(styles.figure, dark && styles.dark, className)}>
      <div className={styles.stage}>
        <PremiumDeviceMockup screenshot={image} alt={alt} size="compact" angle={angle} scrollable={long} eager={eager} sizes="(max-width: 639px) 68vw, (max-width: 1023px) 250px, 285px" className={styles.device} />
      </div>
      <figcaption className={styles.caption}>
        {caption ?? 'App screenshot · sample data'}
        {long && ' · Scroll the screen to explore'}
      </figcaption>
    </figure>
  );
}
