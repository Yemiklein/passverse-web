import Link from 'next/link';
import { BookOpen, GraduationCap, Bookmark, MessageSquareText } from 'lucide-react';
import { FeatureDetailPage, featureMetadata } from '@/components/features/FeatureDetailPage';
import { FeatureSection } from '@/components/features';

export const metadata = featureMetadata('jamb-novel', 'JAMB Novel Resources — 2027 Reading Text', 'Wounds to Wings is the 2027 JAMB reading text. Explore PassVerse study resources for Wounds to Wings and the previous reading text, The Lekki Headmaster.');

const topics = [
  { Icon: BookOpen, title: 'Chapter summaries', description: 'Follow the story chapter by chapter and review important events.' },
  { Icon: GraduationCap, title: 'Characters and themes', description: 'Connect character motivations, relationships and recurring themes.' },
  { Icon: Bookmark, title: 'Vocabulary', description: 'Review key words and expressions in context.' },
  { Icon: MessageSquareText, title: 'Practice questions', description: 'Test your understanding with questions and immediate feedback.' },
];

export default function JambNovelPage() {
  return (
    <FeatureDetailPage featureKey="jamb-novel" variant="light" title="JAMB novel resources." intro="Preparing for 2027? Wounds to Wings is the prescribed reading text and is available to study in PassVerse. Study resources for the previous text, The Lekki Headmaster, remain available."
      visual={<div className="mx-auto max-w-sm rounded-3xl bg-[var(--color-pv-deep)] p-9 text-white shadow-[var(--shadow-md)]"><BookOpen size={56} aria-hidden="true" className="mb-10 text-blue-200" /><p className="text-sm font-semibold text-blue-200">Previous reading text</p><p className="mt-3 text-4xl font-extrabold">The Lekki Headmaster</p><p className="mt-4 text-blue-100">Kabir Alabi Garba</p><p className="mt-12 text-sm text-blue-100">Previous text · Available in the app · Free · Offline</p></div>}
      workflowTitle="Revise a little at a time" problem="A novel brings together events, characters and ideas. Use the study resources to recall the story, understand the themes and test your comprehension."
      steps={[
        { title: 'Open JAMB Novel from Home', description: 'Choose the reading text for your UTME year in the app.' },
        { title: 'Choose a chapter', description: 'Read the summary and events, or browse characters and themes.' },
        { title: 'Test your understanding', description: 'Answer chapter questions and check your feedback. Revisit any section whenever you need to.' },
      ]}
      faq={[
        { q: 'Is the novel study resource free?', a: 'Yes. The Lekki Headmaster learning resources in PassVerse are free.' },
        { q: 'Can I use it without internet?', a: 'PassVerse supports offline reading-text study; download available resources in the app as needed.' },
        { q: 'Does PassVerse have other annual novels?', a: 'The Lekki Headmaster is an earlier title available in the app. JAMB has confirmed Wounds to Wings for 2027. PassVerse now includes study materials for Wounds to Wings as well.' },
        { q: 'Does novel practice contribute to my saved CBT result?', a: 'Novel questions give immediate feedback. Use the reading-text practice results to track revision alongside your regular CBT exam practice.' },
      ]}>
      <FeatureSection title="Preparing for the 2027 UTME?" tone="white"><p className="text-lg text-slate-600">JAMB has confirmed Wounds to Wings for 2027. PassVerse now includes study materials for this text. <Link className="font-semibold text-blue-700 underline" href="/resources/jamb-novels/2027/wounds-to-wings">Read the study guide and download the printable companion.</Link></p></FeatureSection>
      <FeatureSection title="Explore the study resources" tone="lavender"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{topics.map(({ Icon, title, description }) => <article key={title} className="rounded-2xl border border-[var(--color-border)] bg-white p-6"><Icon className="mb-4 text-[var(--color-pv-primary)]" size={28} aria-hidden="true"/><h3 className="pv-card-title font-bold">{title}</h3><p className="mt-3 text-[var(--color-gray-600)]">{description}</p></article>)}</div></FeatureSection>
    </FeatureDetailPage>
  );
}
