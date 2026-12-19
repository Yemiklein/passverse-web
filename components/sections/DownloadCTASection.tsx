import Image from 'next/image';
import { ArrowRight, Smartphone } from 'lucide-react';
import { DOWNLOAD_PAGE_URL } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { MARKETING_ILLUSTRATIONS } from '@/lib/marketingIllustrations';

export function DownloadCTASection() {
  return (
    <section id="download" aria-labelledby="download-title" className="pv-home-section bg-white pt-0">
      <div className="pv-home-container">
        <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-[clamp(24px,3vw,36px)] bg-[radial-gradient(ellipse_at_82%_45%,#356cff_0%,transparent_52%),linear-gradient(120deg,#101e52,#173ba8)] px-6 py-10 text-white sm:px-10 sm:py-12 lg:grid-cols-[1.3fr_.7fr] lg:px-16 lg:py-14">
          <div className="relative z-10">
            <h2 id="download-title" className="max-w-2xl text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-.04em]">Ready to pass your exams?</h2>
            <p className="mt-4 max-w-xl text-[clamp(1rem,1.4vw,1.25rem)] leading-relaxed text-[#e3ecff]">Start practising with past questions, built-in explanations and timed mock exams. Download free on Android today.</p>
            <Button href={DOWNLOAD_PAGE_URL} aria-label="Download PassVerse APK" variant="inverse" size="lg" className="mt-7 min-h-14 justify-center">
              <Smartphone size={20} aria-hidden="true" /> Download for Android <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <p className="mt-4 text-sm leading-relaxed text-[#d9e5ff]">Free APK download · No credit card required · Android 6.0+</p>
          </div>
          <div className="mx-auto grid w-full max-w-[300px] place-items-center lg:max-w-[340px]">
            <Image {...MARKETING_ILLUSTRATIONS.booksShield} alt="" sizes="(max-width: 639px) 48vw, 300px" className="h-auto w-[min(100%,235px)] drop-shadow-[0_14px_24px_rgba(3,12,55,.35)] lg:w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default DownloadCTASection;
