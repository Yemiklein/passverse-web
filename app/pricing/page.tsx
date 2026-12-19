import { PricingPlanCards } from '@/components/sections/PricingSection';
import { AppScreenshot } from '@/components/features/AppScreenshot';
import { CalendarDays, Check, Crown, Wifi, WifiOff } from 'lucide-react';
import type { Metadata } from 'next';
import { APP_INSTALL_URL } from '@/lib/constants';
import { COMPLIMENTARY_CAMPAIGN, PREDICTION_DISCLAIMER } from '@/lib/catalogue';
import {
  FeatureHero, FeatureSection, AvailabilityBar, LimitationsBox,
  FaqList, DownloadCTA,
} from '@/components/features';

export const metadata: Metadata = {
  title: 'Pricing — Free & Premium Plans | PassVerse',
  description:
    'PassVerse is free to download. New accounts currently include complimentary Premium learning access for a limited time. Learn about Free vs Premium entitlements and how PassVerse works offline.',
  keywords: [
    'PassVerse premium',
    'JAMB app price',
    'exam prep app Nigeria price',
    'WAEC app subscription',
    'complimentary Premium access',
    'Free Premium learning',
  ],
  alternates: {
    canonical: 'https://passverse.com.ng/pricing',
  },
  openGraph: {
    title: 'Pricing — Free & Premium Plans | PassVerse',
    description: 'PassVerse is free to download. New accounts currently include complimentary Premium learning access for a limited time.',
    url: 'https://passverse.com.ng/pricing',
    type: 'website',
  },
};

const PRICING_FAQS = [
  {
    q: 'Is PassVerse free?',
    a: 'Yes. PassVerse is free to download and practise with the most recent five years of past questions. New accounts currently include complimentary Premium learning access for a limited time.',
  },
  {
    q: 'What is complimentary Premium access?',
    a: 'New PassVerse accounts can use Premium learning features at no cost for a limited promotional period. This is a temporary campaign — it is not permanent free Premium access, and access depends on the current offer.',
  },
  {
    q: 'What happens after the complimentary period ends?',
    a: 'Standard Free and Premium entitlements apply. Free accounts keep access to the most recent five years of past questions and built-in explanations; Premium covers the full archive and AI-powered features. Pricing will be shown on this page when finalised.',
  },
  {
    q: 'Do I need to enter card details?',
    a: 'No payment details are required to download and use PassVerse. Complimentary Premium access does not require a card.',
  },
  {
    q: 'What is the difference between Free and Premium?',
    a: 'Free gives you the most recent five years of past questions with built-in explanations. Paid Premium covers the full available archive (older years), AI question explanations, 50 daily AI Pal messages, score prediction and study group creation. Predicted scores describe your practice performance. They do not guarantee your result in the real exam. New accounts get Premium learning access at no cost for a limited time.',
  },
  {
    q: 'Is AI Pal the same as AI question explanations?',
    a: 'No. AI question explanations provide a worked explanation when a built-in answer explanation is unavailable (paid Premium feature). AI Pal is a separate chat tutor where you can ask topic questions, get solutions, and revise — 5 messages a day on Free or complimentary access, 50 a day on paid Premium, both require internet.',
  },
  {
    q: 'Can I use PassVerse offline?',
    a: 'Yes. Open each exam, subject and year once while online, and PassVerse saves those questions on your phone for offline practice. AI Pal, AI explanations, study groups and leaderboards require internet.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PRICING_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function PricingPage() {
  return (
    <div data-pv-palette="blue">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* ── Complimentary Premium access hero ── */}
      <FeatureHero
        variant="dark"
        layout="split"
        eyebrow="Limited-time promotional access"
        title="Premium learning — free right now"
        supportingHeadline="New PassVerse accounts include complimentary Premium learning access in the app."
        intro="This limited-time offer includes selected Premium learning features. AI question explanations and increased AI Pal limits require paid Premium access. Check the app for current offers."
        benefits={[
          { icon: Check, label: 'Full question archive' },
          { icon: Check, label: 'Study group creation' },
          { icon: Check, label: 'Practice-based progress insights' },
        ]}
        availability={[
          { label: 'Entitlement', value: 'Complimentary during promotion', icon: Crown },
          { label: 'Duration', value: 'Limited-time offer', icon: CalendarDays },
          { label: 'Internet', value: 'AI features need internet', icon: Wifi },
          { label: 'Offline', value: 'Practise from cached packs offline', icon: WifiOff },
        ]}
        campaignNote={COMPLIMENTARY_CAMPAIGN.note}
        primaryCta={{ label: 'Download for Android', href: APP_INSTALL_URL }}
        secondaryCta={{ label: 'How PassVerse works', href: '/how-it-works' }}
        visual={
          <AppScreenshot eager angle="three-quarter" screen="premium-announcement-dark" alt="PassVerse home displaying the complimentary learning offer" caption="App screenshot · complimentary learning offer" dark />
        }
      />

      {/* ── Free vs Premium entitlements ── */}
      <FeatureSection
        id="free-vs-premium"
        eyebrow="What you get today"
        title="Compare all three access tiers"
        intro="Standard Free remains available. Signed-in accounts receive temporary complimentary Premium learning access, including the archive, in-app prediction and group creation. Paid Premium additionally includes AI explanations and 50 AI Pal messages per day."
        layout="stacked"
        tone="white"
      >
        <PricingPlanCards freeHref="/download" premiumHref="#comparison-table" premiumAction="Compare Premium access" comparePaid />
        <div id="comparison-table" tabIndex={0} role="region" aria-label="Free, complimentary and paid Premium feature comparison" className="pv-route-surface mt-10 overflow-x-auto focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-pv-stage-royal)]">
        <table className="w-full min-w-[650px] text-left text-sm border-collapse [&_td]:px-4 [&_th]:p-4 [&_td:last-child]:bg-[#edf3ff]">
          <caption className="sr-only">Standard Free, temporary complimentary Premium and paid Premium learning and AI entitlements</caption>
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[#f6f8ff]">
              <th scope="col" className="w-2/5">Capability</th>
              <th scope="col" className="text-center">Standard Free</th>
              <th scope="col" className="text-center bg-[#e7efff]">Complimentary Premium</th>
              <th scope="col" className="bg-[var(--color-pv-stage-royal)] font-bold text-white text-center">Paid Premium</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Most recent five years of past questions', 'Included', 'Included', 'Included'],
              ['Full archive (older years)', 'Unavailable', 'Included', 'Included'],
              ['Built-in question explanations', 'Included', 'Included', 'Included'],
              ['AI question explanations', 'Unavailable', 'Unavailable', 'Included'],
              ['AI Pal study tutor', '5 messages/day', '5 messages/day', '50 messages/day'],
              ['In-app practice-based score prediction', 'Unavailable', 'Included', 'Included'],
              ['Create study groups', 'Join only', 'Create & join', 'Create & join'],
              ['Offline practice (cached packs)', 'Included', 'Included', 'Included'],
              ['Timed mocks within accessible years', 'Included', 'Included', 'Included'],
              ['Leaderboards, progress and XP', 'Included', 'Included', 'Included'],
              ['Study Planner and Mistake Notebook', 'Included', 'Included', 'Included'],
            ].map(([label, free, complimentary, paid]) => <tr key={label} className="border-b border-[var(--color-border)]"><th scope="row" className="font-medium text-[var(--color-gray-700)]">{label}</th>{[free, complimentary, paid].map((value, i) => <td key={i} className={`py-4 text-center ${i === 1 ? 'bg-[#f7f9ff]' : ''} ${value === 'Unavailable' ? 'text-slate-600' : 'text-slate-900'}`}>{value}</td>)}</tr>)}
          </tbody>
        </table>
        </div>
        <p className="mt-4 text-sm text-[var(--color-gray-600)]">{PREDICTION_DISCLAIMER}</p>
      </FeatureSection>

      <FeatureSection title="See the offer in the app" layout="split" tone="lavender" visual={<AppScreenshot screen="home-dashboard-light" alt="Approved PassVerse demo-account dashboard" caption="App screenshot · complimentary learning offer" />}><p className="text-lg leading-relaxed text-[var(--color-gray-600)]">Open PassVerse and check your account for the current offer. Standard Free and Premium learning features apply when the offer ends.</p></FeatureSection>
      {/* ── Availability and offline guidance ── */}
      <FeatureSection
        id="availability"
        eyebrow="Availability"
        title="Learning access and offline practice"
        intro="Entitlements are checked when you open a question pack. The most recent five years are free on all accounts; older years require Premium. New accounts currently get Premium learning access at no cost during the complimentary period."
        layout="stacked"
        tone="lavender"
      >
        <AvailabilityBar
          items={[
            { label: 'Free', value: 'Most recent five years · built-in explanations' },
            { label: 'Premium', value: 'Full archive and prediction · paid-only AI features' },
            { label: 'Internet', value: 'First pack load; AI features and groups' },
            { label: 'Offline', value: 'Practise from cached packs once loaded online' },
          ]}
          campaignNote={COMPLIMENTARY_CAMPAIGN.note}
        />
      </FeatureSection>

      {/* ── Limitations ── */}
      <FeatureSection
        id="limitations"
        eyebrow="Good to know"
        title="Before you get started"
        layout="stacked"
        tone="white"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <LimitationsBox
            title="Complimentary access is temporary"
            items={[
              'Complimentary Premium learning access is a limited-time campaign.',
              'Check the app for current offers and AI access limits.',
              'When it ends, standard Free/Premium entitlements apply.',
              'Pricing will be published on this page when finalised.',
            ]}
          />
          <LimitationsBox
            title="Offline & internet"
            items={[
              'Load each exam, subject and year once while online; then practise offline.',
              'Sessions finished offline are not saved — finish online to record progress.',
              'AI Pal, AI explanations, groups and leaderboards require internet.',
            ]}
          />
        </div>
      </FeatureSection>

      {/* ── FAQ ── */}
      <FeatureSection id="faq" eyebrow="Questions" title="Pricing & billing, answered" layout="stacked" tone="lavender">
        <FaqList items={PRICING_FAQS} />
      </FeatureSection>

      {/* ── Download CTA ── */}
      <FeatureSection tone="white" layout="stacked" className="pt-0">
        <DownloadCTA
          heading="Start with complimentary Premium access"
          body="Download PassVerse free for Android. New accounts currently include Premium learning access at no cost for a limited time — no card required."
          variant="brand"
        />
      </FeatureSection>
    </div>
  );
}
