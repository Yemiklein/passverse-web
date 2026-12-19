'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PremiumDeviceMockup } from '@/components/ui/PremiumDeviceMockup';
import { MARKETING_SCREENSHOTS } from '@/lib/marketingScreenshots';
import { MARKETING_ILLUSTRATIONS, type MarketingIllustration } from '@/lib/marketingIllustrations';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronDown, Download } from 'lucide-react';
import { APK_DOWNLOAD_URL } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { COMPLIMENTARY_CAMPAIGN } from '@/lib/catalogue';

const INSTALL_STEPS = [
  { title: 'Tap Download', desc: 'Click the button above to start the download.' },
  { title: 'Open Downloads', desc: 'Navigate to your phone’s Downloads folder.' },
  { title: 'Tap PassVerse.apk', desc: 'Find and tap the downloaded file.' },
  {
    title: 'Allow Installation',
    desc: 'If prompted, enable "Install unknown apps" for your browser: Settings → Apps & notifications → Advanced → Install unknown apps → select your browser → turn ON.',
  },
  { title: 'Install', desc: 'Tap Install and wait about 60 seconds.' },
  { title: 'Launch', desc: 'Tap Open when installation completes ✅' },
];

const FEATURES: { illustration: MarketingIllustration; title: string; desc: string }[] = [
  { illustration: 'books', title: 'Past-question Practice', desc: 'JAMB, WAEC, GCE & Post-UTME' },
  { illustration: 'aiPal', title: 'AI Explanations', desc: 'Built-in explanations free; AI explanations on paid Premium' },
  { illustration: 'clipboard', title: 'Mock Exams', desc: 'Timed CBT rehearsal, real conditions' },
  { illustration: 'streak', title: 'Daily Streaks', desc: 'Build your study consistency' },
  { illustration: 'booksShield', title: 'Leaderboards', desc: 'Compare your progress' },
  { illustration: 'progress', title: 'Progress Tracking', desc: 'See which topics need work' },
];

const FAQS = [
  {
    q: '⚠️ "Unknown app" warning',
    a: 'This is normal for apps installed outside the Play Store. Tap "Install anyway" to proceed.',
  },
  {
    q: '🔒 Can’t enable "Unknown Sources"',
    a: 'Go to Settings → Apps & notifications → Advanced → Install unknown apps → find your browser (e.g. Chrome) → turn the toggle ON.',
  },
  {
    q: '📥 Download stuck or slow',
    a: 'Try a different browser, switch to a WiFi connection, or refresh the page and try again.',
  },
  {
    q: '❌ Installation fails',
    a: 'Uninstall any existing PassVerse app first, then retry the install.',
  },
];

function DownloadButton({ size = 'md', inverse = false }: { size?: 'md' | 'lg'; inverse?: boolean }) {
  return (
    <a
      href={APK_DOWNLOAD_URL}
      aria-label="Download PassVerse APK for Android"
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-product-cta)] font-bold focus-visible:outline-3 focus-visible:outline-offset-4',
        inverse ? 'bg-white text-[var(--color-pv-stage-navy)] hover:bg-[#edf3ff] focus-visible:outline-white' : 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]',
        'shadow-[var(--shadow-glow)] transition-all duration-150',
        size === 'lg' ? 'px-8 py-4 text-lg' : 'px-6 py-3.5 text-base',
      )}
    >
      <Download size={size === 'lg' ? 22 : 20} aria-hidden="true" />
      Download for Android
    </a>
  );
}

export function DownloadClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <section className="overflow-hidden bg-[radial-gradient(ellipse_at_80%_45%,#2777ff,transparent_65%),linear-gradient(110deg,#07143f,#101e52_52%,#173ba8)] px-4 pt-[calc(var(--space-header)+2.5rem)] pb-12 text-white md:px-8 md:pb-16">
        <div className="pv-route-container grid items-center gap-9 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
          <div>
            <Link href="/" className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-[#d7e5ff] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"><ArrowLeft size={16} aria-hidden="true" />Back to Home</Link>
            <p className="mb-4 text-sm font-bold uppercase tracking-[.14em] text-[#c5d9ff]">Direct Android download</p>
            <h1 className="text-[clamp(2.5rem,5.7vw,5rem)] font-extrabold leading-[1.04] tracking-[-.048em]">PassVerse App</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#e0eaff] md:text-xl">Prepare for JAMB, WAEC, GCE &amp; Post-UTME</p>
            <div className="mt-7 flex flex-wrap items-center gap-4"><DownloadButton size="lg" inverse /><Link href="#install" className="inline-flex min-h-12 items-center rounded-[var(--radius-product-cta)] border border-white/80 px-5 font-semibold text-white hover:bg-white/10">Installation guide</Link></div>
            <p className="mt-4 text-sm text-[#d3e0ff]">~78 MB · Free</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#d3e0ff]">{COMPLIMENTARY_CAMPAIGN.note}</p>
          </div>
          <PremiumDeviceMockup screenshot={MARKETING_SCREENSHOTS['home-dashboard-light']} alt="PassVerse app light dashboard showing practice and exam shortcuts" eager size="compact" angle="three-quarter" className="mx-auto [--device-width:min(100%,280px,calc(100vw_-_100px))] lg:[--device-width:300px]" />
        </div>
      </section>
      <div className="pv-route-section"><div className="pv-route-container">
      <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_.85fr]">
      {/* Installation steps */}
      <div id="install" className="pv-route-surface p-6 md:p-8">
        <h2 className="text-xl font-bold text-[var(--color-gray-900)] mb-6">
          Installation Steps (5 Minutes)
        </h2>
        <ol className="space-y-5">
          {INSTALL_STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#e0faf1] text-[#12634f] font-bold flex items-center justify-center text-sm">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-[var(--color-gray-900)]">{step.title}</p>
                <p className="text-sm text-[var(--color-gray-600)] leading-relaxed">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Features */}
      <div className="pv-route-surface p-6 md:p-8">
        <h2 className="text-xl font-bold text-[var(--color-gray-900)] mb-6">
          What&apos;s Inside PassVerse
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex items-center gap-3 p-3 rounded-2xl bg-[var(--color-pv-section-ice)]">
              <Image {...MARKETING_ILLUSTRATIONS[f.illustration]} alt="" sizes="64px" className="h-auto w-16 shrink-0" />
              <div>
                <p className="font-semibold text-sm text-[var(--color-gray-900)]">{f.title}</p>
                <p className="text-xs text-[var(--color-gray-600)]">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      </div>

      {/* Troubleshooting */}
      <div className="mt-8 rounded-[var(--radius-pv-feature)] border border-[#ffe1ad] bg-[#fff8e9] p-6 md:p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-gray-900)] mb-6">
          Having issues?
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={faq.q} className="rounded-xl border border-[var(--color-amber)]/20 bg-white overflow-hidden">
                <button
                  aria-expanded={isOpen}
                  aria-controls={`download-faq-${i}`}
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-[var(--color-amber-light)] transition-colors"
                >
                  <span className="font-semibold text-[var(--color-gray-900)] text-sm">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={cn('flex-shrink-0 text-[var(--color-gray-400)] transition-transform duration-200', isOpen && 'rotate-180')}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`download-faq-${i}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-sm text-[var(--color-gray-600)] leading-relaxed border-t border-[var(--color-gray-100)] pt-3">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <p className="text-sm text-[var(--color-gray-600)] mt-5">
          Still need help? Email{' '}
          <a href="mailto:support@passverse.com.ng" className="text-[var(--color-primary)] font-semibold hover:underline">
            support@passverse.com.ng
          </a>
        </p>
      </div>

      {/* Pricing */}
      <div
        className="rounded-[var(--radius-pv-feature)] p-6 md:p-8 mb-8 text-white"
        style={{ background: 'linear-gradient(135deg, #173ba8, #101e52)' }}
      >
        <h2 className="text-xl font-bold mb-6">Free vs Premium</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <p className="font-semibold mb-1">Free Forever</p>
            <p className="text-sm text-white/80">5 years of past questions · built-in explanations free</p>
          </div>
          <div>
            <p className="font-semibold mb-1">
              Premium learning
            </p>
            <p className="text-sm text-white/80">Full available archive · group creation · learning insights</p>
          </div>
        </div>
        <p className="mb-4 text-sm text-white/90">{COMPLIMENTARY_CAMPAIGN.note}</p>
        <Link href="/pricing" className="inline-flex min-h-11 items-center rounded-[var(--radius-product-cta)] bg-white px-5 font-semibold text-blue-800">Compare Free and Premium</Link>
      </div>

      <div className="mb-8 rounded-2xl border border-blue-100 bg-blue-50 p-6"><h2 className="pv-card-title font-bold text-blue-900">Start preparing while you get set up</h2><p className="mt-2 text-sm text-slate-700">Explore free preparation resources and the official 2027 JAMB reading text information.</p><Link href="/resources" className="mt-3 inline-flex min-h-11 items-center font-semibold text-blue-700 underline">Browse free resources</Link></div>
      {/* Footer CTA */}
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-6">
          Ready to ace your exams?
        </h2>
        <DownloadButton size="lg" />
        <p className="text-sm text-[var(--color-gray-400)] mt-8">
          PassVerse &copy; 2026. Made for Nigerian students.
        </p>
      </div>
    </div></div>
    </>
  );
}
