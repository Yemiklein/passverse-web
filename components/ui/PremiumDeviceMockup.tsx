import Image from 'next/image';
import { cn } from '@/lib/utils';
import styles from './PremiumDeviceMockup.module.css';

type Screenshot = { src: string; width: number; height: number; unoptimized?: boolean };

interface PremiumDeviceMockupProps {
  screenshot: Screenshot;
  alt: string;
  /** The width of the housing; callers can override it with responsive CSS. */
  className?: string;
  size?: 'compact' | 'large';
  angle?: 'front' | 'three-quarter';
  /** Full-page captures remain scrollable inside the physical screen aperture. */
  scrollable?: boolean;
  eager?: boolean;
  sizes?: string;
}

/** The rendered cobalt housing has an empty, rectified screen aperture.
 * The original screenshot sits inside that aperture at its native aspect ratio.
 * Perspective is applied to the assembled device, so the glass and housing
 * remain aligned at every size.
 * The small WebP housing and preoptimized native WebP screenshots retain their
 * original resolution and share a single cached image per source across devices.
 */
export function PremiumDeviceMockup({
  screenshot,
  alt,
  className,
  size = 'large',
  angle = 'three-quarter',
  scrollable = false,
  eager = false,
  sizes = '(max-width: 640px) 70vw, 340px',
}: PremiumDeviceMockupProps) {
  return (
    <div className={cn(styles.stage, styles[size], className)}>
      <div className={cn(styles.device, angle === 'three-quarter' && styles.angled)}>
        <Image
          src="/images/devices/signature-cobalt-frame.webp"
          alt=""
          width={795}
          height={1630}
          unoptimized
          loading={eager ? 'eager' : 'lazy'}
          className={styles.housing}
        />
        <div
          className={cn(styles.screen, scrollable && styles.scrollable)}
          tabIndex={scrollable ? 0 : undefined}
          role={scrollable ? 'region' : undefined}
          aria-label={scrollable ? `Scrollable screenshot: ${alt}` : undefined}
        >
          <Image
            src={screenshot.src}
            width={screenshot.width}
            height={screenshot.height}
            alt={alt}
            sizes={sizes}
            unoptimized={screenshot.unoptimized}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            className={styles.screenshot}
          />
        </div>
      </div>
    </div>
  );
}
