import type { Metadata } from 'next';
import { Check, Target, X } from 'lucide-react';
import { COMPLIMENTARY_CAMPAIGN, getFeatureEntry } from '@/lib/catalogue';
import { APP_INSTALL_URL } from '@/lib/constants';
import { AppScreenshot } from '@/components/features/AppScreenshot';
import {
  FeatureHero, FeatureSection, ProblemSolution, WorkflowSteps,
  AvailabilityBar, LimitationsBox, IllustrativeDemo, FaqList,
  RelatedFeatures, DownloadCTA,
} from '@/components/features';
import { DailyGoalDemo } from '@/components/features/demos/DailyGoalDemo';

export const metadata: Metadata = {
  title: 'Daily Question Goal — Small Daily Efforts, Bigger Results',
  description:
    'Set a daily target of 10, 20, 30 or 40 past questions and watch your progress bar fill. Saved Practice and Mock answers count, the goal resets at midnight Nigeria time, and it is free.',
  alternates: { canonical: 'https://passverse.com.ng/features/daily-question-goal' },
  openGraph: {
    title: 'Daily Question Goal — Small Daily Efforts, Bigger Results | PassVerse',
    description:
      'A small, honest daily target — 10 to 40 questions — with a progress bar you can close every day. Free in the PassVerse Android app.',
    url: 'https://passverse.com.ng/features/daily-question-goal',
  },
};

const FAQS = [
  {
    q: 'Which daily targets can I choose?',
    a: '10, 20, 30 or 40 answered questions a day — or no goal at all. Pick the one you can honestly keep, and change it whenever life changes.',
  },
  {
    q: 'How do I set or change my goal?',
    a: 'On your Home screen or in Settings. Choose 10, 20, 30 or 40, and your progress bar updates immediately. You can change your target any time — raising or lowering it mid-day is allowed.',
  },
  {
    q: 'Which activities count towards my goal?',
    a: 'Questions you answer in saved Practice and Mock sessions. Flashcards, Mistake Notebook reviews and focused practice are valuable revision, but they do not add to the daily goal count.',
  },
  {
    q: 'When does my goal reset?',
    a: 'At midnight, Nigeria time. Each new day starts your bar at zero, ready for that day’s target.',
  },
  {
    q: 'Does my progress save offline?',
    a: 'Your goal setting works offline, and progress reflects your saved sessions. Sessions finished offline are not recorded, so they do not add to your goal — finish online to have answers counted.',
  },
  {
    q: 'Is the Daily Question Goal free?',
    a: 'Yes. Setting a goal and tracking it is completely free. The questions you answer follow the usual rules — the most recent five years are free, and Premium covers the full archive (new accounts currently include complimentary Premium access for a limited time).',
  },
  {
    q: 'How does the goal relate to XP and streaks?',
    a: 'They work side by side. Reaching your goal shows a completed day; XP, badges and your daily streak come from finishing sessions online. The goal simply gives each day a clear finish line.',
  },
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://passverse.com.ng' },
    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://passverse.com.ng/features' },
    { '@type': 'ListItem', position: 3, name: 'Daily Question Goal', item: 'https://passverse.com.ng/features/daily-question-goal' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const COUNTS = [
  'Questions answered in Practice sessions that are saved',
  'Questions answered in Mock exams that are saved',
];
const DOES_NOT_COUNT = [
  'Flashcard reviews',
  'Mistake Notebook revision',
  'Focused practice batches',
  'Sessions finished offline (not recorded)',
];

export default function DailyQuestionGoalPage() {
  const related = ['offline-learning', 'mistake-notebook', 'study-planner', 'progress-analytics'].flatMap((key) => {
    const entry = getFeatureEntry(key);
    return entry ? [entry] : [];
  });

  return (
    <div data-pv-palette="peach">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <FeatureHero
        variant="light"
        reverse
        layout="split"
        eyebrow="Daily Question Goal"
        title="Small daily efforts. Bigger results."
        supportingHeadline="Set an achievable daily target and make exam preparation part of your everyday routine."
        intro="Choose 10, 20, 30 or 40 questions a day. Practise as usual, watch the bar fill, and close your goal before midnight."
        campaignNote={COMPLIMENTARY_CAMPAIGN.note}
        primaryCta={{ label: 'Download for Android', href: APP_INSTALL_URL }}
        secondaryCta={{ label: 'How the goal works', href: '#how-it-works' }}
        visual={
          <IllustrativeDemo
            title="Try the goal tracker"
            caption="Interactive demonstration with simulated answers — not a screenshot of the app. In PassVerse, counts come from your saved Practice and Mock sessions."
          >
            <DailyGoalDemo />
          </IllustrativeDemo>
        }
      />

      <FeatureSection title="Your daily progress at a glance" layout="split" tone="white" visual={<AppScreenshot screen="daily-goal-light" alt="Partially completed 40-question goal with a progress bar" />}>
        <p className="mb-6 text-lg leading-relaxed text-[var(--color-gray-600)]">The goal editor shows your saved answers and lets you choose a daily target. Switch between light and dark themes in the app.</p>
        <AppScreenshot screen="daily-goal-dark" alt="Completed daily question goal in dark mode" className="max-w-[240px]" />
      </FeatureSection>

      <FeatureSection
        eyebrow="The problem"
        title="“I will study more” rarely survives the day"
        layout="stacked"
        tone="white"
      >
        <ProblemSolution
          problemTitle="Vague intentions, missed days"
          problem={[
            '“Study more” has no number attached, so it is easy to postpone until tomorrow.',
            'Without a finish line, a day of preparation feels endless — or invisible.',
            'Long, rare study marathons leave gaps that daily effort would have closed.',
          ]}
          solutionTitle="A number you can close"
          solution={[
            'Pick 10, 20, 30 or 40 questions — small enough to start, honest enough to matter.',
            'A simple progress bar shows exactly how close today is to done.',
            'The goal resets at midnight, Nigeria time, so every day is a fresh, winnable target.',
          ]}
        />
      </FeatureSection>

      <FeatureSection
        id="how-it-works"
        eyebrow="How it works"
        title="Set it once. Nudge it whenever you like."
        layout="split"
        tone="lavender"
        visual={
          <WorkflowSteps
            variant="stepper"
            steps={[
              { title: 'Choose your target', description: 'On Home or in Settings, pick 10, 20, 30 or 40 — or no goal. Change it any time.', icon: Target },
              { title: 'Practise as usual', description: 'Answer questions in Practice or Mock. Saved answers count toward today’s bar.', icon: Check },
              { title: 'Watch the bar fill', description: 'Your Home screen shows how many of today’s questions are done — and how many remain.', icon: Check },
              { title: 'A fresh start at midnight', description: 'At midnight, Nigeria time, the count resets to zero for a new day.', icon: Check },
            ]}
          />
        }
      >
        <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
          <p>
            <strong className="font-semibold text-[var(--color-pv-ink)]">Your goal, your size.</strong>{' '}
            Ten questions on a busy school day is a real win; forty is a serious session. Choose the target
            you can keep, and adjust it in Settings or on Home whenever your timetable changes — no penalty
            for picking a smaller number on a harder week.
          </p>
          <p>
            <strong className="font-semibold text-[var(--color-pv-ink)]">Progress you can see.</strong>{' '}
            Every answered question in a saved Practice or Mock session moves your bar. Reach your target and
            the day closes complete; fall short and tomorrow simply starts again — the goal is a rhythm, not
            a punishment.
          </p>
          <p>
            <strong className="font-semibold text-[var(--color-pv-ink)]">Built around your habits.</strong>{' '}
            Pair your goal with a study reminder and your weekly Study Planner, and let XP, badges and streaks
            reward the sessions you finish online. Small daily efforts, repeated, are how examination
            confidence is actually built.
          </p>
        </div>
      </FeatureSection>

      <FeatureSection
        eyebrow="What counts"
        title="Honest counting, no surprises"
        layout="stacked"
        tone="white"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[var(--color-teal)]/40 bg-[var(--color-teal-light)]/50 p-6">
            <h3 className="pv-h3 flex items-center gap-2.5 font-bold text-[var(--color-pv-ink)]">
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-teal)] text-white">
                <Check size={18} />
              </span>
              Counts toward your goal
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {COUNTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
                  <Check size={17} aria-hidden="true" className="mt-1 shrink-0 text-[var(--color-teal-dark)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <h3 className="pv-h3 flex items-center gap-2.5 font-bold text-[var(--color-pv-ink)]">
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-pv-lavender)] text-[var(--color-pv-primary)]">
                <X size={18} />
              </span>
              Does not count toward the goal
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {DOES_NOT_COUNT.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
                  <X size={17} aria-hidden="true" className="mt-1 shrink-0 text-[var(--color-gray-400)]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-gray-600)]">
              Those activities still build knowledge — they simply report to different parts of the app,
              like your Mistake Notebook schedule and your progress analytics.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <AvailabilityBar
              iconKeys={['entitlement', 'internet', 'offline']}
              items={[
                { label: 'Free & Premium', value: 'Goal tracking is free' },
                { label: 'Internet', value: 'Setting works offline; counts come from saved sessions' },
                { label: 'Offline', value: 'Partial — offline-finished sessions are not counted' },
              ]}
            />
          </div>
          <LimitationsBox
            variant="info"
            title="Good to know"
            className="lg:col-span-2"
            items={[
              'Your goal resets at midnight, Nigeria time — progress near midnight is counted on the day it was saved.',
              'Change your target any time. A smaller goal you keep beats a bigger one you abandon.',
            ]}
          />
        </div>
      </FeatureSection>

      <FeatureSection id="faq" eyebrow="Questions" title="Daily Question Goal, answered" layout="stacked" tone="lavender">
        <FaqList items={FAQS} />
      </FeatureSection>

      <FeatureSection tone="white" layout="stacked" className="pt-0">
        <RelatedFeatures title="Small goals, supporting features" features={related} />
        <DownloadCTA
          className="mt-12"
          variant="brand"
          heading="Give today a finish line"
          body="Download PassVerse free for Android, set a goal you can keep, and close it before midnight. New accounts currently include complimentary Premium learning access for a limited time."
        />
      </FeatureSection>
    </div>
  );
}
