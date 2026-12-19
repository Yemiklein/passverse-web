import type { Metadata } from 'next';
import { EXAMS, SUBJECTS } from '@/lib/pastQuestions';
import { FeatureHero } from '@/components/features/FeatureHero';
import { PastQuestionsIndexClient } from './PastQuestionsIndexClient';

export const metadata: Metadata = {
  title: 'Past Questions — JAMB, WAEC, GCE & NECO | PassVerse',
  description:
    'Browse examination preparation resources and practise JAMB, WAEC, GCE and Post-UTME with PassVerse. NECO app practice is coming soon.',
  keywords: [
    'JAMB past questions',
    'WAEC past questions',
    'GCE past questions',
    'NECO past questions',
    'Nigeria exam past questions',
    'UTME past questions',
    'Post-UTME past questions',
    'free past questions Nigeria',
  ],
  alternates: {
    canonical: 'https://passverse.com.ng/past-questions',
  },
  openGraph: {
    title: 'Past Questions — JAMB, WAEC, GCE & NECO | PassVerse',
    description:
      'Browse exam preparation resources. JAMB, WAEC, GCE and Post-UTME are available in the app. NECO practice is coming soon.',
    url: 'https://passverse.com.ng/past-questions',
    type: 'website',
  },
};

export default function PastQuestionsPage() {
  return (
    <>
      <FeatureHero variant="light" layout="centered" title="Past Questions" intro="Browse study resources by exam and subject. Practise JAMB, WAEC, GCE and Post-UTME in the app. NECO app practice is coming soon." />
      <PastQuestionsIndexClient exams={EXAMS} subjects={SUBJECTS} />
    </>
  );
}
