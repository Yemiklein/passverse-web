import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PremiumFeatureCard, type FeaturePalette } from '@/components/features/PremiumFeatureCard';
import { getFeatureEntry } from '@/lib/catalogue';
import type { MarketingIllustration } from '@/lib/marketingIllustrations';

interface HomeFeature {
  key: string;
  title: string;
  description: string;
  illustration: MarketingIllustration;
  palette: FeaturePalette;
  variant: 'prominent' | 'accent' | 'compact' | 'standard';
  action?: string;
}

const headlineFeatures: HomeFeature[] = [
  { key: 'personalised-revision', title: 'Adaptive Learning', description: 'Focus on what you need to improve.', illustration: 'target', palette: 'violet', variant: 'prominent', action: 'Explore Adaptive Learning' },
  { key: 'mistake-notebook', title: 'Mistake Notebook', description: 'Turn mistakes into mastery with scheduled question recall.', illustration: 'paper', palette: 'amber', variant: 'prominent', action: 'Explore Mistake Notebook' },
];

const everydayFeatures: HomeFeature[] = [
  { key: 'ai-pal', title: 'AI Pal', description: 'Get help understanding difficult topics.', illustration: 'aiPal', palette: 'electric', variant: 'accent', action: 'Explore AI Pal' },
  { key: 'offline-learning', title: 'Offline Learning', description: 'Study without mobile data after the first download.', illustration: 'books', palette: 'mint', variant: 'compact', action: 'Learn offline' },
  { key: 'study-planner', title: 'Study Planner', description: 'Make time for what matters.', illustration: 'clipboard', palette: 'cyan', variant: 'compact', action: 'Plan your study' },
  { key: 'daily-question-goal', title: 'Daily Question Goal', description: 'Build a consistent study habit.', illustration: 'streak', palette: 'peach', variant: 'compact', action: 'Set a goal' },
];

const supportingFeatures: HomeFeature[] = [
  { key: 'past-question-practice', title: 'Past-question practice', description: 'Choose your exam, subject and available year or university pack.', illustration: 'books', palette: 'blue', variant: 'standard' },
  { key: 'mock-exams', title: 'Timed CBT mock exams', description: 'Rehearse under time and review your results.', illustration: 'clipboard', palette: 'violet', variant: 'standard' },
  { key: 'progress-analytics', title: 'Progress Analytics', description: 'Follow your study trends and practice performance.', illustration: 'progress', palette: 'teal', variant: 'standard' },
  { key: 'study-groups', title: 'Study Groups', description: 'Connect with fellow students and study together.', illustration: 'booksShield', palette: 'cyan', variant: 'standard' },
];

function renderFeature({ key, ...presentation }: HomeFeature) {
  const feature = getFeatureEntry(key);
  return feature ? <PremiumFeatureCard key={key} feature={feature} {...presentation} /> : null;
}

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="feature-grid-title" className="pv-home-section bg-[var(--color-pv-section-ice)]">
      <div className="pv-home-container">
        <div className="mb-8 max-w-5xl md:mb-10">
          <h2 id="feature-grid-title" className="pv-home-heading">Go beyond past questions.</h2>
          <p className="pv-home-intro">Build knowledge, master your weak areas and make every study session count.</p>
        </div>
        <div data-feature-bento className="grid gap-3 md:gap-4">
          <div className="grid gap-3 sm:grid-cols-[1.08fr_1fr] md:gap-4">
            {headlineFeatures.map(renderFeature)}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-[2.4fr_1fr_1fr_1fr]">
            {everydayFeatures.map(renderFeature)}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 md:mt-12">
          <h3 className="text-2xl font-extrabold tracking-tight text-[var(--color-pv-stage-navy)]">Even more ways to prepare</h3>
          <Button href="/features" variant="ghost" className="rounded-[var(--radius-product-cta)] pl-0">Explore all features <ArrowRight size={18} aria-hidden="true" /></Button>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {supportingFeatures.map(renderFeature)}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
