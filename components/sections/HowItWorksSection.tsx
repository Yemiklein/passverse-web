import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight, WifiOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { MARKETING_ILLUSTRATIONS, type MarketingIllustration } from '@/lib/marketingIllustrations';
import styles from './HowItWorksSection.module.css';

const stages: { title: string; description: string; illustration: MarketingIllustration; href: string; tint: string }[] = [
  { title: 'Plan your success', description: 'Build your study schedule and choose a daily question goal.', illustration: 'clipboard', href: '/features/study-planner', tint: '#e1e9ff' },
  { title: 'Practise and understand', description: 'Practise past questions, study offline and ask AI Pal for help.', illustration: 'target', href: '/features/past-question-practice', tint: '#e7ddff' },
  { title: 'Learn from mistakes', description: 'Revisit difficult questions and spend more time on weaker subjects.', illustration: 'paper', href: '/features/mistake-notebook', tint: '#fff0d4' },
  { title: 'Build exam confidence', description: 'Rehearse timed mocks and follow your recorded progress.', illustration: 'progress', href: '/features/mock-exams', tint: '#d8f5ea' },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="journey-title" className="pv-home-section bg-[var(--color-pv-section-ice)]">
      <div className="pv-home-container">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <h2 id="journey-title" className="pv-home-heading">How PassVerse works</h2>
          <p className="pv-home-intro">A continuous learning routine, from your first study plan to your next mock exam.</p>
        </div>
        <ol className={styles.journey}>
          {stages.map((stage, index) => (
            <li key={stage.href} className={styles.step}>
              <Link href={stage.href} className={styles.link}>
                <span className={styles.art} style={{ backgroundColor: stage.tint }}>
                  <Image {...MARKETING_ILLUSTRATIONS[stage.illustration]} alt="" sizes="(max-width: 639px) 86px, 140px" className={styles.illustration} />
                </span>
                <div className={styles.copy}>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                  <span className={styles.action}>Explore <ArrowRight size={17} aria-hidden="true" /></span>
                </div>
              </Link>
              {index < stages.length - 1 && <span className={styles.connector} aria-hidden="true"><ChevronRight size={21} /></span>}
            </li>
          ))}
        </ol>
        <div className="mt-10 flex justify-center">
          <Button href="/how-it-works" size="lg" className="justify-center rounded-[var(--radius-product-cta)]">See the full learning journey <ArrowRight size={19} aria-hidden="true" /></Button>
        </div>
        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-[#d7e4ff] bg-white p-6 sm:flex-row sm:items-center sm:gap-5 lg:px-8">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e5f7ef] text-[#12634f]"><WifiOff size={24} aria-hidden="true" /></span>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-[var(--color-pv-stage-navy)]">Study offline when data runs low</h3>
            <p className="mt-1 leading-relaxed text-slate-600">Load each subject and year once while online, practise offline, then finish online to save your progress.</p>
          </div>
          <Link href="/features/offline-learning" className="inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-[var(--color-pv-stage-royal)] focus-visible:outline-2 focus-visible:outline-offset-4">Explore Offline Learning <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
