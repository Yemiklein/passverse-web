import { AppScreenshot } from '@/components/features/AppScreenshot';
import { FeatureDetailPage, featureMetadata } from '@/components/features/FeatureDetailPage';
import { FeatureSection, IllustrativeDemo } from '@/components/features';
import { MockExamDemo } from '@/components/features/demos/MockExamDemo';

export const metadata = featureMetadata('mock-exams', 'CBT Mock Exams — Practise Against the Clock', 'Rehearse JAMB, WAEC and GCE computer-based exams with a 60-minute timer, question navigation, automatic submission and answer review.');

export default function MockExamsPage() {
  return (
    <FeatureDetailPage featureKey="mock-exams" title="Build confidence before exam day." intro="Rehearse timed computer-based tests (CBT) and see how you perform under pressure. Set aside an hour, select your subject, and work to the clock."
      visual={<AppScreenshot eager screen="mock-setup-light" alt="PassVerse mock exam setup for JAMB Biology with a 60-minute duration" dark />}
      workflowTitle="From setup to results" problem="A timed session helps you develop your pace, learn when to move past a difficult question, and find gaps in your preparation. You can check your answers and explanations after the mock ends."
      steps={[
        { title: 'Set up your mock', description: 'Choose JAMB, WAEC or GCE, a subject and an available year.' },
        { title: 'Work against the clock', description: 'Answer, flag or revisit questions during the 60-minute session. Feedback appears after submission.' },
        { title: 'Submit and review', description: 'Submit when you finish or let the timer submit automatically. Finish online to save your score and capture mistakes.' },
      ]}
      additionalLimitations={['Question counts depend on the selected pack. Finish online to save results, XP and mistakes.']}
      faq={[
        { q: 'How long does a mock exam last?', a: 'Every mock runs for 60 minutes. The timer automatically submits the session at expiry.' },
        { q: 'Can I see explanations during a mock?', a: 'Explanations and correct answers appear after you submit, so you can focus on answering during the test.' },
        { q: 'Are timed mocks free?', a: 'Yes. The same question-year access rules apply as in practice. Free accounts cover the most recent five years.' },
        { q: 'Can I take a Post-UTME mock?', a: 'Post-UTME has university-specific practice packs. Timed mock exams are available for JAMB, WAEC and GCE.' },
      ]}>
      <FeatureSection id="try-it" title="Try a short timed rehearsal" layout="split" tone="lavender" visual={<AppScreenshot screen="mock-setup-dark" alt="Timed mock exam setup in dark mode" />}>
        <IllustrativeDemo title="Mock exam preview" caption="Illustrative web demo with three sample questions and a one-minute timer. The app uses a 60-minute timer."><MockExamDemo /></IllustrativeDemo>
      </FeatureSection>
    </FeatureDetailPage>
  );
}
