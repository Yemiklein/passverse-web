import Link from 'next/link';
import { AppScreenshot } from '@/components/features/AppScreenshot';
import { FeatureDetailPage, featureMetadata } from '@/components/features/FeatureDetailPage';
import { FeatureSection } from '@/components/features';
import { EXAM_COVERAGE, formatVerifiedCount, getAccessibleQuestionCount } from '@/lib/catalogue';

export const metadata = featureMetadata('past-question-practice', 'Past-Question Practice — Prepare for Your Exam', 'Practise JAMB, WAEC, GCE and university-specific Post-UTME questions, learn from answer feedback, and save question packs for offline study.');

export default function PastQuestionPracticePage() {
  return (
    <FeatureDetailPage featureKey="past-question-practice" title="Practise with purpose, one question at a time." intro="Choose your exam, subject and available year. Get instant answer feedback, read built-in explanations, and revisit difficult questions as your confidence grows."
      visual={<AppScreenshot eager screen="practice-selection-light" alt="JAMB subject and year picker with Biology selected" dark />}
      workflowTitle="Start your next practice session" problem="Past-question practice helps you become familiar with question styles and identify gaps in your understanding. Start with a subject you want to improve, answer questions at your pace, then review what you missed."
      steps={[
        { title: 'Choose an exam and subject', description: 'Select an available exam, then a subject and year or a university pack for Post-UTME.' },
        { title: 'Answer and understand', description: 'See feedback after each answer and read the built-in explanation. Paid Premium offers AI-generated explanations when a built-in explanation is unavailable.' },
        { title: 'Finish and build progress', description: 'Finish online to save your results and add wrong answers to the Mistake Notebook.' },
      ]}
      faq={[
        { q: 'What is available for free?', a: 'The most recent five years of accessible questions are free. Premium opens the full available archive and university-specific Post-UTME packs. Mock exams, built-in explanations and the Mistake Notebook are free within the same question access rules.' },
        { q: 'How does offline practice work?', a: 'First open the question pack while online. After it loads, you can return to the selection without data. Finish online to save results.' },
        { q: 'Can I practise NECO?', a: 'NECO preparation is coming soon. JAMB, WAEC, GCE and Post-UTME practice are available.' },
        { q: 'What is the difference between practice and a mock?', a: 'Practice gives feedback as you answer. The timed 60-minute mock shows feedback at the end.' },
      ]}>
      <FeatureSection title="Find the right preparation for your exam" tone="lavender">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXAM_COVERAGE.map((exam) => {
            const planned = exam.mobilePractice.availability === 'planned';
            const count = formatVerifiedCount(getAccessibleQuestionCount(exam.key));
            return <article key={exam.key} className="rounded-2xl border border-[var(--color-border)] bg-white p-6"><h3 className="pv-card-title font-bold">{exam.label}</h3><p className="mt-2 text-sm leading-relaxed text-[var(--color-gray-600)]">{planned ? 'Coming soon' : exam.mobilePractice.note ?? (exam.mobilePractice.yearMode === 'packs' ? 'University-specific question packs.' : 'Choose an available subject and year.')}</p>{count && <p className="mt-2 font-semibold">{count} questions</p>}{!planned && <p className="mt-3 text-sm">{exam.entitlementNote}</p>}</article>;
          })}
        </div>
        <Link href="/past-questions" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-white px-5 py-2 font-semibold text-blue-700 ring-1 ring-blue-200">Explore past questions on the website</Link>
      </FeatureSection>
      <FeatureSection title="Choose your study style" layout="split" reverse tone="white" visual={<AppScreenshot screen="practice-selection-dark" alt="Practice subject and year picker in dark mode" />}>
        <div className="space-y-4 text-lg leading-relaxed text-[var(--color-gray-600)]"><p>Practise with built-in feedback as you learn, then try a <Link className="font-semibold text-blue-700 underline" href="/features/mock-exams">timed mock exam</Link> when you feel ready.</p><p>Review difficult questions through the <Link href="/features/mistake-notebook" className="font-semibold text-blue-700 underline">Mistake Notebook</Link> and keep eligible packs available offline.</p></div>
      </FeatureSection>
    </FeatureDetailPage>
  );
}
