import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PremiumFeatureCard } from '@/components/features/PremiumFeatureCard';
import { getFeaturePresentation } from '@/lib/premiumPresentation';
import { MARKETING_ILLUSTRATIONS, type MarketingIllustration } from '@/lib/marketingIllustrations';
import type { LucideIcon } from 'lucide-react';
import {
  BookOpen, Timer, WifiOff, NotebookPen, Target, Bot, Layers, BookMarked,
  CalendarCheck, Flame, BarChart3, Users, GraduationCap, Home, Brain,
  ScrollText, BookOpenCheck, Building2, NotebookText, ArrowRight,
} from 'lucide-react';
import {
  EXAM_COVERAGE, FEATURE_CATALOGUE, FEATURE_GROUPS, COMPLIMENTARY_CAMPAIGN,
  formatVerifiedCount, getAccessibleQuestionCount, PREDICTION_DISCLAIMER, type FeatureEntry,
} from '@/lib/catalogue';
import { APP_INSTALL_URL } from '@/lib/constants';
import { AppScreenshot } from '@/components/features/AppScreenshot';
import {
  FeatureHero, FeatureSection, FeatureCard, ProblemSolution, WorkflowSteps,
  LimitationsBox, IllustrativeDemo, RelatedFeatures, DownloadCTA,
} from '@/components/features';

export const metadata: Metadata = {
  title: 'Features — What PassVerse Can Do',
  description:
    'Explore PassVerse: past-question practice for JAMB, WAEC, GCE and Post-UTME, offline learning, Mistake Notebook, daily goals, AI Pal, planner, progress analytics and study groups.',
  alternates: { canonical: 'https://passverse.com.ng/features' },
  openGraph: {
    title: 'Features — What PassVerse Can Do | PassVerse',
    description:
      'Past-question practice, offline learning, Mistake Notebook, AI Pal, study planner, progress analytics and study groups — honestly explained, with Free/Premium and offline rules for each.',
    url: 'https://passverse.com.ng/features',
  },
};

const ICONS: Record<string, LucideIcon> = {
  'past-question-practice': BookOpen,
  'mock-exams': Timer,
  'offline-learning': WifiOff,
  'mistake-notebook': NotebookPen,
  'daily-question-goal': Target,
  'ai-pal': Bot,
  'personalised-revision': Brain,
  flashcards: Layers,
  'revision-centre': BookMarked,
  'study-planner': CalendarCheck,
  'streaks-xp': Flame,
  'progress-analytics': BarChart3,
  'study-groups': Users,
  'jamb-novel': GraduationCap,
  'app-experience': Home,
};

function inGroup(key: string): FeatureEntry[] {
  return FEATURE_CATALOGUE.filter((f) => f.group === key);
}

const EXAM_CARDS: Record<string, { icon: LucideIcon; description: string; ctaLabel?: string; artwork?: MarketingIllustration; palette?: string }> = {
  jamb: {
    icon: GraduationCap, artwork: 'books', palette: 'blue',
    description: 'UTME preparation by subject and year — instant feedback, explanations and timed mocks.',
    ctaLabel: 'Explore JAMB questions',
  },
  waec: {
    icon: ScrollText, artwork: 'paper', palette: 'amber',
    description: 'WASSCE preparation across core subjects, with explanations as you practise.',
    ctaLabel: 'Explore WAEC questions',
  },
  gce: {
    icon: BookOpenCheck, artwork: 'paper', palette: 'violet',
    description: 'GCE O’Level preparation — practise relevant O’Level questions from our WAEC collection.',
    ctaLabel: 'Explore GCE questions',
  },
  'post-utme': {
    icon: Building2, artwork: 'booksShield', palette: 'mint',
    description: 'University-specific screening preparation for UI, FUTA, EKSU and UNILORIN.',
    ctaLabel: 'Explore Post-UTME questions',
  },
  neco: {
    icon: NotebookText,
    description: 'NECO preparation is on its way. JAMB, WAEC, GCE and Post-UTME are available in the app today.',
  },
};

function yearsLabel(exam: (typeof EXAM_COVERAGE)[number]): string {
  const { mobilePractice } = exam;
  if (mobilePractice.availability === 'planned') return 'Coming soon';
  if (mobilePractice.yearMode === 'packs') return 'By university · No year to choose';
  const years = mobilePractice.eligibleYears;
  if (!years || years.length === 0) return '';
  const range = `${Math.min(...years)}–${Math.max(...years)}`;
  return `Eligible years: ${range}`;
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://passverse.com.ng' },
    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://passverse.com.ng/features' },
  ],
};

export default function FeaturesPage() {
  const offlineFeature = FEATURE_CATALOGUE.find((f) => f.key === 'offline-learning');
  const notebookFeature = FEATURE_CATALOGUE.find((f) => f.key === 'mistake-notebook');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <FeatureHero
        variant="dark"
        layout="split"
        eyebrow="The PassVerse Learning Experience"
        title="Everything you need to study smarter."
        supportingHeadline="One app. A complete learning experience."
        intro="Practise past questions, learn from your mistakes, get AI-powered study assistance, build consistent study habits and prepare confidently for your next examination."
        benefits={[
          { icon: WifiOff, label: 'Learn offline' },
          { icon: Bot, label: 'AI study assistance' },
          { icon: NotebookPen, label: 'Master your mistakes' },
          { icon: BarChart3, label: 'Track your progress' },
        ]}
        campaignNote={COMPLIMENTARY_CAMPAIGN.note}
        primaryCta={{ label: 'Download for Android', href: APP_INSTALL_URL }}
        secondaryCta={{ label: 'Explore features', href: '#examination-preparation' }}
        visual={
          <div className="grid grid-cols-2 items-start gap-2 sm:gap-4">
            <AppScreenshot screen="home-goal-light" alt="PassVerse home with daily goal and learning shortcuts" caption="Home · learning shortcuts" dark eager />
            <AppScreenshot screen="ai-pal-ecology-light" alt="PassVerse AI Pal explaining an ecology topic" caption="AI Pal · sample conversation" className="mt-8" dark />
          </div>
        }
      />

      <FeatureSection id="learning-tools" title="Explore your learning tools" intro="Choose a capability to see how it works and what is available in the app." tone="lavender">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { key: 'personalised-revision', title: 'Adaptive Learning', description: 'Focus on what you need to improve.' },
            { key: 'mistake-notebook', title: 'Mistake Notebook', description: 'Turn mistakes into mastery with scheduled recall.' },
          ].map(item => {
            const feature = FEATURE_CATALOGUE.find(entry => entry.key === item.key);
            return feature && <PremiumFeatureCard key={item.key} feature={feature} {...getFeaturePresentation(item.key)} title={item.title} description={item.description} variant="prominent" action={`Explore ${item.title}`} />;
          })}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]">
          {[
            { key: 'ai-pal', title: 'AI Pal', description: 'Get help understanding difficult topics.' },
            { key: 'offline-learning', title: 'Offline Learning', description: 'Study offline after the first download.' },
            { key: 'study-planner', title: 'Study Planner', description: 'Make time for what matters.' },
            { key: 'daily-question-goal', title: 'Daily Question Goal', description: 'Build a consistent study habit.' },
          ].map(item => {
            const feature = FEATURE_CATALOGUE.find(entry => entry.key === item.key);
            return feature && <PremiumFeatureCard key={item.key} feature={feature} {...getFeaturePresentation(item.key)} title={item.title} description={item.description} variant={item.key === 'ai-pal' ? 'accent' : 'compact'} />;
          })}
        </div>
      </FeatureSection>

      {/* ── Examination preparation cards (catalogue-driven) ── */}
      <FeatureSection
        id="exam-coverage"
        eyebrow="Examination preparation"
        title="Prepare for the exam in front of you"
        intro="Choose your exam in the app, then pick a subject and year. JAMB, WAEC and GCE include a timed mock exam; Post-UTME is practice-only. A question pack is the set of questions for one exam, subject and year."
        layout="stacked"
        tone="white"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EXAM_COVERAGE.map((exam) => {
            const card = EXAM_CARDS[exam.key];
            const Icon = card?.icon ?? BookOpen;
            const planned = exam.mobilePractice.availability === 'planned';
            const verifiedCount = formatVerifiedCount(getAccessibleQuestionCount(exam.key));
            return (
              <article
                key={exam.key}
                data-pv-palette={card?.palette}
                className={
                  planned
                    ? 'flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-gray-50)] p-6'
                    : 'flex h-full flex-col rounded-[var(--radius-pv-feature)] border border-white bg-[linear-gradient(135deg,var(--card-tint),var(--card-rich))] p-6 shadow-[var(--shadow-elevated-1)] transition-shadow hover:shadow-[var(--shadow-elevated-2)]'
                }
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  {card?.artwork ? <Image {...MARKETING_ILLUSTRATIONS[card.artwork]} alt="" sizes="96px" className="h-auto w-24 drop-shadow-md" /> : <span className="grid size-12 place-items-center rounded-xl bg-white text-slate-600"><Icon size={23} aria-hidden="true" /></span>}
                  {planned ? (
                    <span className="rounded-full bg-[var(--color-amber-light)] px-2.5 py-1 text-[11px] font-bold tracking-wide text-[var(--color-amber-dark)] uppercase">
                      Coming soon
                    </span>
                  ) : (
                    <span className="rounded-full bg-[var(--color-teal-light)] px-2.5 py-1 text-[11px] font-bold tracking-wide text-[var(--color-teal-dark)] uppercase">
                      Available
                    </span>
                  )}
                </div>
                <h3 className="pv-card-title text-[var(--color-pv-ink)]">{exam.label}</h3>
                <p className="text-xs font-medium text-[#475574]">{exam.fullName}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-gray-600)]">{card?.description}</p>
                <p className="mt-4 text-caption font-semibold text-[var(--color-gray-600)]">
                  {yearsLabel(exam)}
                  {verifiedCount ? ` · ${verifiedCount} questions` : ''}
                </p>
                {!planned && card?.ctaLabel ? (
                  <Link
                    href={`/past-questions/${exam.key}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-pv-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)]"
                  >
                    {card.ctaLabel}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                ) : null}
              </article>
            );
          })}
        </div>
      </FeatureSection>

      {/* ── How the pieces fit (ProblemSolution + stepper demo of framework) ── */}
      <FeatureSection
        eyebrow="How PassVerse fits together"
        title="Practise, find the gaps, come back to them"
        intro="Most students do not need more random questions. They need the wrong ones to follow them home."
        layout="stacked"
        tone="lavender"
      >
        <ProblemSolution
          problem={[
            'You finish a practice set and move on — the questions you missed are forgotten by morning.',
            'Data costs money on every attempt, so revision keeps getting postponed.',
            '"Study more" has no number attached, so it rarely happens.',
          ]}
          solution={[
            'Wrong answers from online-finished sessions land in your Mistake Notebook and return on a schedule.',
            'Each pack loads once online, then practises offline from your phone.',
            'A daily goal of 10–40 questions turns intention into a bar you can close.',
          ]}
        />
        <div className="mt-10">
          <WorkflowSteps
            variant="horizontal"
            steps={[
              { title: 'Practise online once', description: 'Open an exam, subject and year — the pack saves automatically.', icon: BookOpen },
              { title: 'Learn from feedback', description: 'See right or wrong at once, with the pack explanation beside it.', icon: NotebookPen },
              { title: 'Rehearse under time', description: 'Mock exams have no feedback during the test — just like real exam conditions.', icon: Timer },
              { title: 'Fix what you missed', description: 'Mistakes return tomorrow, then in a few days, then a week later.', icon: Target },
            ]}
          />
        </div>
      </FeatureSection>

      {/* ── Catalogue groups, each with its own layout rhythm ── */}
      {FEATURE_GROUPS.map((group, gi) => {
        const features = inGroup(group.key);
        const tone = group.key === 'progress-analytics' ? 'lavender' : 'white';

        if (group.layout === 'timeline') {
          return (
            <FeatureSection key={group.key} id={group.key} eyebrow={group.title} title={group.description.split('.')[0] + '.'} intro={group.description.split('.').slice(1).join('.').trim() || undefined} layout="split" reverse={gi % 2 === 0} tone={tone}
              visual={group.key === 'mistake-notebook' && notebookFeature ? (
                <IllustrativeDemo title={notebookFeature.title} caption="Interactive demonstration using sample labels — not a screenshot of the app.">
                  <WorkflowSteps variant="timeline" steps={[
                    { title: 'Wrong answer saved', description: 'After an online-finished session, the missed question enters your notebook.' },
                    { title: 'Back tomorrow', description: 'First recall due the next day, with the explanation beside it.' },
                    { title: 'Then 3, 7, 14 days', description: 'Correct scheduled recalls advance the stage. Stage 3 is Mastered — still checked every 14 days.' },
                  ]} />
                </IllustrativeDemo>
              ) : group.key === 'study-planner' ? (
                <IllustrativeDemo title="A planner week" caption="Illustrative example with sample tasks — not a screenshot of the app.">
                  <ul className="flex flex-col gap-2.5">
                    {[
                      ['Today', 'Mathematics practice · 20 min', true],
                      ['Today', 'Mistake Notebook — 5 due recalls', false],
                      ['Tomorrow', 'English revision reading', false],
                      ['This week', 'Timed mock · Saturday', false],
                    ].map(([when, what, done]) => (
                      <li key={what as string} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] px-4 py-3">
                        <span>
                          <span className="block text-[11px] font-bold tracking-wide text-[var(--color-pv-primary)] uppercase">{when}</span>
                          <span className="text-sm font-medium text-[var(--color-pv-ink)]">{what}</span>
                        </span>
                        <span className={done ? 'text-[11px] font-bold text-[var(--color-teal-dark)] uppercase' : 'text-[11px] font-bold text-[var(--color-gray-400)] uppercase'}>
                          {done ? 'Done' : 'Planned'}
                        </span>
                      </li>
                    ))}
                  </ul>
                </IllustrativeDemo>
              ) : undefined}
            >
              <div className="flex flex-col gap-4">
                {features.map((f) => (
                  <FeatureCard key={f.key} feature={f} icon={ICONS[f.key]} variant="row" />
                ))}
              </div>
            </FeatureSection>
          );
        }

        if (group.layout === 'stepper') {
          return (
            <FeatureSection key={group.key} id={group.key} eyebrow={group.title} title={group.description.split('.')[0] + '.'} intro={group.description.split('.').slice(1).join('.').trim() || undefined} layout="stacked" tone={tone}>
              <div className={features.length === 1 ? "grid gap-6" : "grid gap-6 lg:grid-cols-2"}>
                {features.map((f) => (
                  <FeatureCard key={f.key} feature={f} icon={ICONS[f.key]} variant="card" />
                ))}
              </div>
              {group.key === 'offline-learning' && offlineFeature ? (
                <div className="mt-8">
                  <IllustrativeDemo title={offlineFeature.title} caption="Illustrative example showing how offline practice works. Not a screenshot of the app.">
                    <WorkflowSteps variant="stepper" steps={[
                      { title: 'Go online once', description: 'Open the exam, subject and year you want. The pack downloads and saves itself — there is no download button to find.' },
                      { title: 'Practise with data off', description: 'Later, open the same selection. The saved questions open without data.' },
                      { title: 'Finish online to save', description: 'Progress, XP and mistakes are recorded when a session finishes online.' },
                    ]} />
                  </IllustrativeDemo>
                </div>
              ) : null}
            </FeatureSection>
          );
        }

        if (group.layout === 'chart') {
          return (
            <FeatureSection key={group.key} id={group.key} eyebrow={group.title} title={group.description} layout="split" reverse tone={tone}
              visual={
                <IllustrativeDemo title="Reading your progress" caption="Illustrative example with sample numbers — not a screenshot of the app.">
                  <div className="flex flex-col gap-4">
                    {[
                      ['Mathematics', 72],
                      ['English', 64],
                      ['Biology', 81],
                    ].map(([subject, pct]) => (
                      <div key={subject as string}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="font-semibold text-[var(--color-pv-ink)]">{subject}</span>
                          <span className="tabular-nums text-[var(--color-gray-600)]">{pct}% average</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-[var(--color-pv-lavender)]" aria-hidden="true">
                          <div className="h-full rounded-full bg-[var(--color-pv-primary)]" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    ))}
                    <p className="text-caption text-[var(--color-gray-600)]">
                      Progress shows subject averages and your weakest subject first. Premium adds a score estimate. {PREDICTION_DISCLAIMER}
                    </p>
                  </div>
                </IllustrativeDemo>
              }
            >
              <div className="flex flex-col gap-4">
                {features.map((f) => (
                  <FeatureCard key={f.key} feature={f} icon={ICONS[f.key]} variant="row" />
                ))}
              </div>
            </FeatureSection>
          );
        }

        if (group.layout === 'chat') {
          return (
            <FeatureSection key={group.key} id={group.key} eyebrow={group.title} title={group.description} layout="split" tone={tone}
              visual={
                <IllustrativeDemo variant="chat" title="Asking AI Pal" caption="Illustrative example written for this page — not a screenshot of the app.">
                  <div className="flex flex-col gap-3" aria-label="Example AI Pal conversation">
                    <p className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-[var(--color-pv-primary)] px-4 py-3 text-sm leading-relaxed text-white">
                      WAEC Mathematics — why do we flip the sign here?
                    </p>
                    <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-[var(--color-pv-lavender)] px-4 py-3 text-sm leading-relaxed text-[var(--color-pv-ink)]">
                      Because you are subtracting the whole bracket. Each term inside changes sign: minus a plus becomes minus, minus a minus becomes plus…
                    </p>
                    <p className="text-caption text-[var(--color-gray-600)]">Follow-ups like “Quiz me” and “Explain further” keep the topic going.</p>
                  </div>
                </IllustrativeDemo>
              }
            >
              <div className="flex flex-col gap-4">
                {features.map((f) => (
                  <FeatureCard key={f.key} feature={f} icon={ICONS[f.key]} variant="row" />
                ))}
                <LimitationsBox variant="info" items={[
                  'AI Pal needs internet for every message — 5 a day on Free or complimentary access, 50 on paid Premium.',
                  'AI explanations inside practice questions are a paid Premium fallback; most explanations are built into the packs and free for everyone.',
                ]} />
              </div>
            </FeatureSection>
          );
        }

        if (group.layout === 'list') {
          return (
            <FeatureSection key={group.key} id={group.key} eyebrow={group.title} title={group.description} layout="stacked" tone={tone}>
              <div className="flex flex-col gap-3">
                {features.map((f) => (
                  <FeatureCard key={f.key} feature={f} icon={ICONS[f.key]} variant="compact" />
                ))}
              </div>
            </FeatureSection>
          );
        }

        /* split (default rhythm) */
        return (
          <FeatureSection key={group.key} id={group.key} eyebrow={group.title} title={group.description} layout="stacked" tone={tone}>
            <div className={features.length === 1 ? "grid gap-5" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
              {features.map((f) => (
                <FeatureCard key={f.key} feature={f} icon={ICONS[f.key]} variant="card" />
              ))}
            </div>
          </FeatureSection>
        );
      })}

      {/* ── Honest limitations across the app ── */}
      <FeatureSection eyebrow="Good to know" title="Honest limits, up front" layout="stacked" tone="white">
        <div className="grid gap-6 lg:grid-cols-2">
          <LimitationsBox
            title="Internet & saving"
            items={[
              'Offline practice works from packs saved after one online load — but sessions finished offline are not saved. Finish online to record progress, XP and mistakes.',
              'AI Pal, AI explanations, groups and leaderboards always need internet.',
            ]}
          />
          <LimitationsBox
            title="On this phone"
            items={[
              'Mistake Notebook, planner, flashcards and goals stay on one device for now — a new phone starts them fresh.',
              'NECO preparation is coming soon — not yet in the app. GCE preparation uses relevant O’Level questions from our WAEC collection.',
            ]}
          />
        </div>
        <div className="mt-8">
          <RelatedFeatures
            title="Start with the pillars"
            features={[offlineFeature, notebookFeature].filter((f): f is FeatureEntry => Boolean(f))}
            iconFor={(key) => ICONS[key]}
          />
        </div>
      </FeatureSection>

      <FeatureSection tone="white" layout="stacked" className="pt-0">
        <DownloadCTA
          heading="Open PassVerse and try the real thing"
          body="Download PassVerse free for Android, choose your exam and subject, and save your first question pack while you are online — then keep practising with data off."
        />
      </FeatureSection>
    </>
  );
}
