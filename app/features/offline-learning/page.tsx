import type { Metadata } from 'next';
import { Check, Globe, Plane, Wallet, Wifi, WifiOff } from 'lucide-react';
import {
  COMPLIMENTARY_CAMPAIGN, FEATURE_CATALOGUE, getFeatureEntry,
} from '@/lib/catalogue';
import { APP_INSTALL_URL } from '@/lib/constants';
import { AppScreenshot } from '@/components/features/AppScreenshot';
import {
  FeatureHero, FeatureSection, ProblemSolution, WorkflowSteps,
  LimitationsBox, IllustrativeDemo, RelatedFeatures, DownloadCTA, FaqList,
} from '@/components/features';
import { OfflineWorkflowDemo } from '@/components/features/demos/OfflineWorkflowDemo';

export const metadata: Metadata = {
  title: 'Offline Learning — Practise Without Internet',
  description:
    'No internet? Keep learning. Load past questions for JAMB, WAEC, GCE and Post-UTME once while online, then practise offline with data off. See exactly what works offline and what needs internet.',
  alternates: { canonical: 'https://passverse.com.ng/features/offline-learning' },
  openGraph: {
    title: 'Offline Learning — Practise Without Internet | PassVerse',
    description:
      'Load a question pack once while you have data, then practise with data off — and reconnect to record your progress. Free to start, on Android.',
    url: 'https://passverse.com.ng/features/offline-learning',
  },
};

const FAQS = [
  {
    q: 'Can I practise without mobile data?',
    a: 'Yes — for question packs you have already loaded. Open the exam, subject and year once while you are online, and PassVerse saves those questions on your phone. After that, practising with data off costs you nothing.',
  },
  {
    q: 'How do I make questions available offline?',
    a: 'Connect to the internet, open the exam, subject and year you want to study, and let the questions load successfully. They save automatically — there is no download button to find. Each new exam, subject and year needs one online visit.',
  },
  {
    q: 'Can I open new question packs without internet?',
    a: 'No. The first time you open an exam, subject and year, the questions must load over the internet. Once a pack has loaded successfully, it stays on your phone for offline practice.',
  },
  {
    q: 'Will my progress be saved offline?',
    a: 'Sessions finished offline are shown to you, but they are not recorded — your progress, XP and mistakes are saved when you finish a session online. So reconnect first, then complete the session to record your learning.',
  },
  {
    q: 'Does AI Pal work offline?',
    a: 'No. AI Pal needs an internet connection for every message, and AI explanations inside practice do too. You can still practise saved questions and read built-in explanations offline.',
  },
  {
    q: 'Is offline practice available to free users?',
    a: 'Yes. Offline practice follows the same Free and Premium year rules as practice itself: free accounts cover the most recent five years, and Premium covers the full archive. Once a pack you are entitled to has loaded online, it practises offline.',
  },
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://passverse.com.ng' },
    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://passverse.com.ng/features' },
    { '@type': 'ListItem', position: 3, name: 'Offline Learning', item: 'https://passverse.com.ng/features/offline-learning' },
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

const OFFLINE_WITH_INTERNET = [
  { icon: WifiOff, label: 'Works offline', items: [
    'Practising questions you have already loaded',
    'Reading built-in explanations',
    'Timed mock exams from saved question packs',
    'Reviewing mistakes in your Mistake Notebook',
    'Flashcard review from saved packs',
    'Reading revision notes built into the app',
  ]},
  { icon: Wifi, label: 'Needs internet', items: [
    'Loading a new exam, subject and year for the first time',
    'Saving your results, XP, streak and mistakes — finish online',
    'AI Pal and AI explanations',
    'Study groups and leaderboards',
    'Refreshing your latest progress',
  ]},
] as const;

export default function OfflineLearningPage() {
  const related = ['past-question-practice', 'mistake-notebook', 'daily-question-goal', 'mock-exams']
    .flatMap((key) => {
      const entry = getFeatureEntry(key) ?? FEATURE_CATALOGUE.find((f) => f.key === key);
      return entry ? [entry] : [];
    });

  return (
    <div data-pv-palette="mint">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <FeatureHero
        variant="light"
        layout="split"
        eyebrow="Offline Learning"
        title="No internet? Keep learning."
        intro="Practise previously loaded past questions wherever you are, even when mobile data or Wi-Fi is unavailable. Load each question pack once while you are online — then study without spending data on every attempt, at home, on the road, or anywhere preparation cannot wait."
        benefits={[
          { icon: Wallet, label: 'Save mobile data' },
          { icon: Plane, label: 'Study anywhere' },
          { icon: WifiOff, label: 'Keep preparing offline' },
        ]}
        availability={[
          { label: 'Free & Premium', value: 'Same year rules as practice — recent 5 years free' },
          { label: 'Internet', value: 'Needed once to load each question pack' },
          { label: 'Offline', value: 'Yes — for packs already saved on your phone' },
        ]}
        campaignNote={COMPLIMENTARY_CAMPAIGN.note}
        primaryCta={{ label: 'Download for Android', href: APP_INSTALL_URL }}
        secondaryCta={{ label: 'How offline practice works', href: '#how-it-works' }}
        visual={
          <IllustrativeDemo
            title="Try the offline flow"
            caption="Interactive demonstration using a sample question — not a screenshot of the app. In PassVerse, question packs save automatically when they load."
          >
            <OfflineWorkflowDemo />
          </IllustrativeDemo>
        }
      />

      <FeatureSection title="Keep studying with saved material" layout="split" tone="white" visual={<AppScreenshot screen="offline-practice-light" alt="Adaptive learning using cached questions while offline" />}>
        <p className="text-lg leading-relaxed text-[var(--color-gray-600)]">Saved question packs and bundled revision notes are available without mobile data. PassVerse shows when you are working from your last saved information.</p>
        <AppScreenshot screen="offline-reader-dark" alt="Offline Physics revision notes in dark mode" className="mt-6 max-w-[240px]" />
      </FeatureSection>

      <FeatureSection
        eyebrow="The problem"
        title="Your preparation should not stop when the network does"
        layout="stacked"
        tone="white"
      >
        <ProblemSolution
          problemTitle="When studying depends on data"
          problem={[
            'Internet access comes and goes — at home, in transit, or where the network is weak.',
            'Mobile data is precious. Paying to reload the same questions every session adds up.',
            'Travelling or being away from reliable connectivity should not mean revision stops.',
          ]}
          solutionTitle="Load once, then keep learning"
          solution={[
            'Open an exam, subject and year while you are online, and the questions save on your phone.',
            'After that, the same selection opens with data off — no data spent on repeat practice.',
            'Reconnect to finish a session online, and your progress, XP and mistakes are recorded.',
          ]}
        />
      </FeatureSection>

      <FeatureSection
        id="how-it-works"
        eyebrow="How it works"
        title="Four steps to studying with data off"
        intro="No download manager to manage and nothing extra to install. Offline practice follows the same selections you already use in the app."
        layout="stacked"
        tone="lavender"
      >
        <WorkflowSteps
          variant="horizontal"
          steps={[
            {
              title: 'Connect to the internet',
              description: 'Use mobile data or Wi-Fi for the first load of a question pack.',
              icon: Wifi,
            },
            {
              title: 'Open your exam, subject and year',
              description: 'Let the questions load successfully. That pack is now saved on your phone.',
              icon: Check,
            },
            {
              title: 'Revisit the saved questions',
              description: 'Turn data off and open the same selection to practise, revise or take a mock.',
              icon: WifiOff,
            },
            {
              title: 'Reconnect to record progress',
              description: 'Finish your session online so results, XP and mistakes are saved.',
              icon: Globe,
            },
          ]}
        />
      </FeatureSection>

      <FeatureSection
        eyebrow="What works offline"
        title="Exactly what works with data off — and what needs internet"
        layout="stacked"
        tone="white"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {OFFLINE_WITH_INTERNET.map((panel) => {
            const PanelIcon = panel.icon;
            const offline = panel.label === 'Works offline';
            return (
              <div
                key={panel.label}
                className={
                  offline
                    ? 'rounded-2xl border border-[var(--color-teal)]/40 bg-[var(--color-teal-light)]/50 p-6'
                    : 'rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]'
                }
              >
                <h3 className="pv-h3 flex items-center gap-2.5 font-bold text-[var(--color-pv-ink)]">
                  <span
                    aria-hidden="true"
                    className={
                      offline
                        ? 'flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-teal)] text-white'
                        : 'flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-pv-lavender)] text-[var(--color-pv-primary)]'
                    }
                  >
                    <PanelIcon size={18} />
                  </span>
                  {panel.label}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {panel.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
                      <Check size={17} aria-hidden="true" className={offline ? 'mt-1 shrink-0 text-[var(--color-teal-dark)]' : 'mt-1 shrink-0 text-[var(--color-pv-primary)]'} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <LimitationsBox
          variant="info"
          title="One thing to remember"
          className="mt-6"
          items={[
            'Offline is for practising — finishing online is what records it. If you finish a session with data off, you will see your result, but it will not be saved to your progress, XP or Mistake Notebook.',
            'Each new exam, subject and year still needs one successful online load before it can be practised offline.',
          ]}
        />
      </FeatureSection>

      <FeatureSection
        id="faq"
        eyebrow="Questions"
        title="Offline Learning, answered"
        layout="stacked"
        tone="lavender"
      >
        <FaqList items={FAQS} />
      </FeatureSection>

      <FeatureSection tone="white" layout="stacked" className="pt-0">
        <RelatedFeatures
          title="Build on your offline practice"
          features={related}
        />
        <DownloadCTA
          className="mt-12"
          variant="brand"
          heading="Keep learning — with or without data"
          body="Download PassVerse free for Android, load your first question pack while you are online, and take your preparation anywhere. New accounts currently include complimentary Premium learning access for a limited time."
        />
      </FeatureSection>
    </div>
  );
}
