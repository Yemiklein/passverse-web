import { AppScreenshot } from '@/components/features/AppScreenshot';
import { FeatureDetailPage, featureMetadata } from '@/components/features/FeatureDetailPage';
import { FeatureSection } from '@/components/features';
import { PREDICTION_DISCLAIMER } from '@/lib/catalogue';

export const metadata = featureMetadata('progress-analytics', 'Progress Analytics — See How Your Study Is Improving', 'Review your saved practice and mock results, subject averages, study patterns and weekly recap with PassVerse.');

export default function ProgressAnalyticsPage() {
  return (
    <FeatureDetailPage featureKey="progress-analytics" title="See where you stand. Know where to focus." intro="Follow your saved practice results, subject averages and study patterns. Use the insights to choose what to revise next."
      visual={<AppScreenshot eager screen="weekly-recap-light" alt="Weekly recap with study activity, saved sessions and answered questions" dark />}
      workflowTitle="Turn your results into a plan" problem="A single score tells you how one session went. Over time, your saved practice and mock results reveal patterns across subjects and help you choose where to spend the next study session."
      steps={[
        { title: 'Finish practice and mocks online', description: 'Saved sessions build your history, XP and streak.' },
        { title: 'Open Progress', description: 'Filter by examination and time period, and explore subject averages, trends and focus recommendations.' },
        { title: 'Use the weekly recap', description: 'Review your saved activity and continue with your recommended learning task.' },
      ]}
      additionalLimitations={['An average describes your recorded practice sessions. Offline sessions do not add new results, streaks or XP.']}
      faq={[
        { q: 'What does the Progress screen measure?', a: 'It shows recorded sessions, mean practice scores, performance by subject, trends, XP, streaks and achievements.' },
        { q: 'Will I see fresh results while offline?', a: 'You can see your last loaded progress snapshot. Finish a session online and reconnect to refresh your data.' },
        { q: 'How many sessions do I need for a score estimate?', a: 'A Premium prediction needs at least five valid saved sessions for the selected exam and two for an individual subject. ' + PREDICTION_DISCLAIMER },
        { q: 'When does the weekly recap update?', a: 'The recap uses saved CBT activity for the chosen week in Nigeria time. Refresh online for the latest saved activity.' },
      ]}>
      <FeatureSection id="progress" title="Make progress visible" layout="split" reverse tone="lavender" visual={<AppScreenshot screen="progress-overview-light" alt="Progress dashboard showing performance trend, per-subject statistics and achievements" />}>
        <div className="space-y-4 text-lg leading-relaxed text-[var(--color-gray-600)]"><p>See subject performance, recent session trends, streaks and achievements together. A focus recommendation highlights a weaker subject when there is enough saved activity.</p><p>Learning insights also show local focused-practice and flashcard activity alongside your verified CBT history.</p></div>
      </FeatureSection>
      <FeatureSection title="Premium score prediction" layout="split" tone="white" visual={<AppScreenshot screen="learning-insights-dark" alt="Learning insights in dark mode with saved performance and local review activity" />}>
        <div className="space-y-4 text-lg leading-relaxed text-[var(--color-gray-600)]"><p>With enough recorded sessions, Premium provides a subject-by-subject practice-based estimate. It uses your recent session averages, adjusts for the direction of your practice trend, then applies a conservative factor of 85%.</p><p className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-base font-semibold text-blue-900">{PREDICTION_DISCLAIMER}</p><p>Open the prediction report to review your estimated performance and suggested focus areas.</p></div>
      </FeatureSection>
    </FeatureDetailPage>
  );
}
