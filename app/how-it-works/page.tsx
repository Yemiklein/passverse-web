import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AvailabilityBar, DownloadCTA, FaqList, FeatureHero, FeatureSection, LimitationsBox, WorkflowSteps } from '@/components/features';
import { AppScreenshot } from '@/components/features/AppScreenshot';
import { getFeatureEntry, COMPLIMENTARY_CAMPAIGN, PREDICTION_DISCLAIMER } from '@/lib/catalogue';
import type { MarketingScreenshot } from '@/lib/marketingScreenshots';
import { APP_INSTALL_URL } from '@/lib/constants';
import { getFeaturePresentation } from '@/lib/premiumPresentation';
import { MARKETING_ILLUSTRATIONS } from '@/lib/marketingIllustrations';
import Image from 'next/image';

const URL = 'https://passverse.com.ng/how-it-works';
const description = 'Follow the PassVerse learning journey from exam setup and study planning through past questions, AI Pal, mistake reviews, timed mock exams and progress analytics.';
export const metadata: Metadata = { title: 'How PassVerse Works', description, alternates: { canonical: URL }, openGraph: { title: 'How PassVerse Works', description, url: URL } };

const stages: { key: string; title: string; problem: string; screen: MarketingScreenshot; alt: string; steps: { title: string; description: string }[]; links: string[] }[] = [
  { key: 'past-question-practice', title: 'Set up your exam and subjects', problem: 'Start with the preparation that fits your examination and the subjects you need to improve.', screen: 'practice-selection-light', alt: 'JAMB subject and year selector', steps: [{ title: 'Download and create an account', description: 'Install PassVerse from the download page, sign in and enter your examination, class and subjects.' }, { title: 'Open Practice', description: 'Select an available exam, subject and year, or a university pack for Post-UTME.' }], links: ['past-question-practice', 'offline-learning'] },
  { key: 'study-planner', title: 'Plan your week and daily goals', problem: 'Give each day a manageable study target.', screen: 'planner-week-dark', alt: 'Weekly study schedule in dark mode', steps: [{ title: 'Create a study plan', description: 'Choose your study days, subjects, time and optional exam date.' }, { title: 'Choose your daily question goal', description: 'Set 10, 20, 30 or 40 saved answers per day. Your target resets at midnight, Nigeria time.' }], links: ['study-planner', 'daily-question-goal'] },
  { key: 'offline-learning', title: 'Practise past questions, even offline', problem: 'Keep practising when mobile data is limited.', screen: 'offline-practice-light', alt: 'Adaptive Learning using saved questions while offline', steps: [{ title: 'Load a question pack online', description: 'Open the subject and year and let the questions load.' }, { title: 'Practise from saved packs', description: 'Open the same selection when offline.' }, { title: 'Reconnect before finishing', description: 'Complete the session online to save the score and mistakes.' }], links: ['past-question-practice', 'offline-learning'] },
  { key: 'ai-pal', title: 'Understand with AI Pal and explanations', problem: 'Explore a topic when an answer or concept is difficult.', screen: 'ai-pal-ecology-light', alt: 'AI Pal sample ecology explanation', steps: [{ title: 'Read the built-in explanation', description: 'Use answer feedback in practice. AI question explanations are a paid Premium feature.' }, { title: 'Ask AI Pal', description: 'Choose your exam and subject, type your question, then explore a worked explanation or follow-up.' }], links: ['ai-pal', 'past-question-practice'] },
  { key: 'mistake-notebook', title: 'Learn from your mistakes', problem: 'Revisit the questions you find difficult so they stay fresh in your memory.', screen: 'notebook-summary-light', alt: 'Mistake Notebook revision summary with upcoming recall dates', steps: [{ title: 'Finish a session online', description: 'Wrong answers are captured automatically. You can also save difficult questions.' }, { title: 'Review due questions', description: 'Correct scheduled recalls gradually extend the review intervals to keep the material familiar.' }], links: ['mistake-notebook'] },
  { key: 'personalised-revision', title: 'Focus on weaker areas', problem: 'Let your recent practice guide your next learning session.', screen: 'adaptive-recommendation-light', alt: 'Adaptive practice recommendation and due reviews', steps: [{ title: 'Open Adaptive Learning', description: 'Explore a recommended focused batch using recent performance and your notebook.' }, { title: 'Recall and revise', description: 'Review saved flashcards and explore bundled Revision Centre notes and formulas.' }], links: ['personalised-revision', 'mistake-notebook'] },
  { key: 'mock-exams', title: 'Rehearse timed CBT exams', problem: 'Practise working within a time limit before exam day.', screen: 'mock-setup-light', alt: 'Timed mock exam setup', steps: [{ title: 'Start a mock exam', description: 'Choose exam, subject and year for a 60-minute timed session.' }, { title: 'Submit the session', description: 'Answer and navigate without immediate feedback. Time expiry submits automatically.' }], links: ['mock-exams', 'progress-analytics'] },
  { key: 'progress-analytics', title: 'Check your learning progress', problem: 'See how your preparation is developing and choose what to work on next.', screen: 'weekly-recap-light', alt: 'Weekly study recap', steps: [{ title: 'Review recorded performance', description: 'Open Progress, filter by exam and period, and check subject averages and trends.' }, { title: 'Set your next focus', description: `Review your weekly recap. Premium score prediction needs at least five saved sessions. ${PREDICTION_DISCLAIMER}` }], links: ['progress-analytics', 'study-planner'] },
];

const faqs = [
  { q: 'Do I need internet for PassVerse?', a: 'You need internet for the first load of each question pack, saving results, AI features, groups and fresh progress. Saved packs and bundled notes can be used offline.' },
  { q: 'Can I prepare for NECO?', a: 'NECO preparation is coming soon. JAMB, WAEC, GCE and Post-UTME practice are available today.' },
  { q: 'How much AI Pal access do I get?', a: 'Free and complimentary learning users can send five messages per day. Paid Premium users can send 50. AI Pal requires internet.' },
  { q: 'Does a predicted score guarantee my examination result?', a: PREDICTION_DISCLAIMER },
  { q: 'Does my study plan move to a new phone?', a: 'Your planner, Mistake Notebook and flashcards stay on the device where you created them. Saved online CBT results are available through your account.' },
  { q: 'Are study group boards public?', a: 'Group boards are visible to members. Individual weekly standings are visible to signed-in students. The app currently provides no leaderboard opt-out.' },
  { q: 'How does complimentary access work?', a: COMPLIMENTARY_CAMPAIGN.note + ' Free and Premium plans apply as shown on our pricing page.' },
];

export default function HowItWorksPage() {
  const structuredData = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://passverse.com.ng' }, { '@type': 'ListItem', position: 2, name: 'How it works', item: URL }] },
      { '@type': 'SoftwareApplication', name: 'PassVerse', operatingSystem: 'Android', applicationCategory: 'EducationApplication', offers: { '@type': 'Offer', price: '0', priceCurrency: 'NGN' } },
      { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <FeatureHero variant="light" reverse eyebrow="Your learning journey" title="How PassVerse works" intro="Build a continuous learning routine that connects practice, understanding, revision and exam confidence." visual={<AppScreenshot screen="home-goal-light" alt="PassVerse home with daily goal and learning shortcuts" eager />} primaryCta={{ label: 'Download for Android', href: APP_INSTALL_URL }} secondaryCta={{ label: 'Explore the learning journey', href: '#stage-1' }} />
    <div className="bg-blue-50 px-5 py-7 text-center font-semibold text-blue-900">Load each subject once while online → practise offline → finish online to save progress.</div>
    <FeatureSection title="Your learning journey" tone="lavender">
      <nav aria-label="Learning journey stages" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, index) => { const presentation = getFeaturePresentation(stage.key); return (
          <Link key={stage.key} href={`#stage-${index + 1}`} data-pv-palette={presentation.palette} className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/70 bg-[var(--pv-feature-soft,var(--card-tint))] p-4 shadow-[var(--shadow-elevated-1)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-pv-stage-royal)]">
            <Image {...MARKETING_ILLUSTRATIONS[presentation.illustration]} alt="" sizes="64px" className="h-auto w-16 shrink-0" />
            <span><span className="block text-xs font-bold text-[#475574]">Step {index + 1}</span><span className="block text-sm font-bold leading-tight text-[var(--color-pv-stage-navy)]">{stage.title}</span></span>
            <ArrowRight size={16} aria-hidden="true" className="ml-auto shrink-0 text-[var(--color-pv-stage-royal)]" />
          </Link>
        ); })}
      </nav>
    </FeatureSection>
    {stages.map((stage, index) => {
      const entry = getFeatureEntry(stage.key)!;
      return <FeatureSection key={stage.key} id={`stage-${index + 1}`} palette={getFeaturePresentation(stage.key).palette} eyebrow={`Step ${index + 1}`} title={stage.title} intro={stage.problem} layout="split" reverse={index % 2 === 1} tone={index % 2 === 1 ? 'lavender' : 'white'} visual={<AppScreenshot screen={stage.screen} alt={stage.alt} />}>
        <WorkflowSteps steps={stage.steps} />
        <AvailabilityBar className="mt-5" iconKeys={['entitlement', 'internet', 'offline']} items={[{ label: 'Access', value: entry.availability.entitlement }, { label: 'Internet', value: entry.availability.internet }, { label: 'Offline', value: entry.availability.offline }]} />
        <LimitationsBox className="mt-5" items={entry.limitations} />
        <div className="mt-5 flex flex-wrap gap-4">{stage.links.map((key) => { const link = getFeatureEntry(key); return link?.href ? <Link key={key} className="inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--color-pv-primary)]" href={link.href}>{link.title}<ArrowRight size={16} aria-hidden="true" /></Link> : null; })}</div>
      </FeatureSection>;
    })}
    <FeatureSection title="More ways to study" tone="lavender"><div className="grid gap-6 md:grid-cols-2"><article className="pv-route-surface p-6"><h3 className="pv-card-title font-bold">Study Groups & Leaderboards</h3><p className="mt-3 text-[var(--color-gray-600)]">Join a circle by invite code and share weekly learning activity. Practice invitations help friends coordinate a subject.</p><Link className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-700" href="/features/study-groups">Explore study groups <ArrowRight size={16} /></Link></article><article className="pv-route-surface p-6"><h3 className="pv-card-title font-bold">JAMB Novel Resources</h3><p className="mt-3 text-[var(--color-gray-600)]">The previous reading text, The Lekki Headmaster, is available free and offline. Study materials for the 2027 text, Wounds to Wings, are available in the app.</p><Link className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-700" href="/features/jamb-novel">Explore the novel <ArrowRight size={16} /></Link></article></div></FeatureSection>
    <FeatureSection title="Questions about getting started" layout="centered"><FaqList items={faqs} /></FeatureSection>
    <FeatureSection className="pt-0"><DownloadCTA heading="Start your learning journey" body={<>{COMPLIMENTARY_CAMPAIGN.note} <Link className="underline" href="/pricing">See Free and Premium plans.</Link></>} /></FeatureSection>
  </>;
}
