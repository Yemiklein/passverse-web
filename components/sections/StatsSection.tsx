import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarRange, WifiOff } from 'lucide-react';
import { EXAM_COVERAGE, formatVerifiedCount, getUniqueVerifiedTotal } from '@/lib/catalogue';
import { MARKETING_ILLUSTRATIONS, type MarketingIllustration } from '@/lib/marketingIllustrations';
import { Button } from '@/components/ui/Button';

const examPresentation = {
  jamb: { title: 'UTME', description: 'Practise by subject and available year.', artwork: 'books', tint: '#e3edff' },
  waec: { title: 'WASSCE', description: 'Build subject knowledge with past questions.', artwork: 'paper', tint: '#fff0d4' },
  gce: { title: 'O’Level', description: 'Practise relevant questions from our WAEC collection.', artwork: 'paper', tint: '#eee8ff' },
  'post-utme': { title: 'University screening', description: 'Practise with university-specific question packs.', artwork: 'booksShield', tint: '#e0f5ed' },
} satisfies Record<string, { title: string; description: string; artwork: MarketingIllustration; tint: string }>;

export function StatsSection() {
  const count = formatVerifiedCount(getUniqueVerifiedTotal());
  const available = EXAM_COVERAGE.filter((exam) => exam.mobilePractice.availability !== 'planned');
  const items = [
    { Icon: BookOpen, title: count ? `${count} questions` : 'Past questions', text: available.map((exam) => exam.label).join(', ') },
    { Icon: CalendarRange, title: '60-minute mocks', text: 'Timed CBT rehearsal' },
    { Icon: WifiOff, title: 'Offline study', text: 'Practise saved question packs' },
  ];

  return (
    <section id="examinations" aria-labelledby="exam-title" className="pv-home-section bg-white">
      <div className="pv-home-container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-3xl">
            <h2 id="exam-title" className="pv-home-heading">Prepare for your exam.</h2>
            <p className="pv-home-intro">Explore the questions and study resources for the exams PassVerse supports.</p>
          </div>
          <Button href="/past-questions" variant="ghost" className="rounded-[var(--radius-product-cta)] pl-0">Browse past questions <ArrowRight size={18} aria-hidden="true" /></Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {available.map((exam) => {
            if (exam.key === 'neco') return null;
            const presentation = examPresentation[exam.key];
            return (
              <Link
                key={exam.key}
                href={`/past-questions/${exam.key}`}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-pv-feature)] border border-white p-6 shadow-[var(--shadow-elevated-1)] transition-shadow hover:shadow-[var(--shadow-elevated-2)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-pv-stage-royal)]"
                style={{ backgroundColor: presentation.tint }}
              >
                <div className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold tracking-tight text-[var(--color-pv-stage-navy)]">{exam.label}</h3>
                    <p className="text-sm font-semibold text-[#344263]">{presentation.title}</p>
                  </div>
                  <Image {...MARKETING_ILLUSTRATIONS[presentation.artwork]} alt="" sizes="100px" className="h-auto w-24 shrink-0 drop-shadow-md" />
                </div>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[#344263]">{presentation.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-pv-stage-royal)]">Explore {exam.label} <ArrowRight size={17} aria-hidden="true" /></span>
              </Link>
            );
          })}
        </div>
        <div className="mt-8 grid gap-3 rounded-2xl border border-[#e3eaff] bg-[var(--color-pv-section-ice)] px-5 py-5 sm:grid-cols-3 sm:gap-5 lg:px-8">
          {items.map(({ Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[var(--color-pv-stage-royal)]"><Icon size={22} aria-hidden="true" /></span>
              <div><p className="font-bold text-[var(--color-pv-stage-navy)]">{title}</p><p className="mt-0.5 text-sm leading-relaxed text-[#475574]">{text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default StatsSection;
