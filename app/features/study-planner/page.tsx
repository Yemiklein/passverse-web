import { AppScreenshot } from '@/components/features/AppScreenshot';
import { FeatureDetailPage, featureMetadata } from '@/components/features/FeatureDetailPage';
import { FeatureSection, IllustrativeDemo } from '@/components/features';
import { PlannerDemo } from '@/components/features/demos/PlannerDemo';
import Link from 'next/link';

export const metadata = featureMetadata('study-planner', 'Study Planner — Organise Your Revision', 'Create a weekly exam preparation plan, schedule practice and mistake reviews, and keep a sustainable daily study routine with PassVerse.');

export default function StudyPlannerPage() {
  return (
    <FeatureDetailPage featureKey="study-planner" variant="light" title="Your week, planned around your exam." intro="Choose your subjects, study days and available time. PassVerse helps you turn your exam preparation into manageable daily tasks."
      visual={<AppScreenshot eager screen="planner-today-light" alt="Study Planner Today view with Biology, Mathematics and Physics tasks" />}
      workflowTitle="Build a routine in three steps" problem="When every subject feels urgent, revision can become overwhelming. Your planner lays out a week of practice, mock exams and due revision tasks around the time you can realistically spend."
      steps={[
        { title: 'Create your plan', description: 'Choose your exam, subjects, study days, time per day and optional exam date.' },
        { title: 'Open Today or This week', description: 'Start a scheduled practice, mock or revision task, or reschedule a missed task.' },
        { title: 'Keep going', description: 'Check your plan regularly. Due Mistake Notebook questions can become short scheduled revision batches.' },
      ]} faq={[
        { q: 'Can I use the Study Planner without Premium?', a: 'Yes. You can create, edit and follow a study plan for free. Questions in scheduled sessions follow the usual Free and Premium access rules.' },
        { q: 'Can I change my schedule?', a: 'Yes. Edit study days or time, and reschedule or skip tasks as needed.' },
        { q: 'Will my phone remind me to study?', a: 'You can set one daily study reminder on a supported device if you grant notification permission.' },
        { q: 'Does my planner sync between phones?', a: 'Your planner and edits stay on the device where you created them.' },
      ]}>
      <FeatureSection title="See the whole week, then focus on today" layout="split" reverse tone="lavender" visual={<AppScreenshot screen="planner-week-dark" alt="Weekly schedule with study days and rest days in dark mode" />}>
        <div className="space-y-6 text-base leading-relaxed text-[var(--color-gray-600)]">
          <p>Start with Today to work through the tasks in front of you. Use This week to check your schedule and move missed tasks into available study time.</p>
          <p>Pair the planner with your <Link className="font-semibold text-blue-700 underline" href="/features/daily-question-goal">Daily Question Goal</Link> to build a steady habit.</p>
          <p>Open reminders to choose a daily notification time. Scheduled revision sessions draw on due questions from your <Link className="font-semibold text-blue-700 underline" href="/features/mistake-notebook">Mistake Notebook</Link>.</p>
          <IllustrativeDemo title="Try a daily study schedule" caption="Illustrative example using sample study tasks. Try marking each task complete."><PlannerDemo /></IllustrativeDemo>
        </div>
      </FeatureSection>
    </FeatureDetailPage>
  );
}
