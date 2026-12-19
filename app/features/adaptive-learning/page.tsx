import { AppScreenshot } from '@/components/features/AppScreenshot';
import { FeatureDetailPage, featureMetadata } from '@/components/features/FeatureDetailPage';
import { FeatureSection, LimitationsBox, IllustrativeDemo } from '@/components/features';

export const metadata = featureMetadata('adaptive-learning', 'Adaptive Learning — Focus on Your Weaker Areas', 'Use recent practice performance to choose focused practice, review flashcards and read offline revision notes in PassVerse.');

export default function AdaptiveLearningPage() {
  return (
    <FeatureDetailPage featureKey="personalised-revision" title="Spend more time where it matters." intro="Find a useful next step from your recent practice scores, saved questions and Mistake Notebook. Study a weaker subject in a short focused session."
      visual={<AppScreenshot eager screen="adaptive-recommendation-light" alt="Adaptive Learning recommends a Physics practice pack and shows due flashcards and notebook questions" dark />}
      workflowTitle="A smarter next study session" problem="It is easy to spend time on subjects you already know. PassVerse reviews your recent saved sessions and learning history to recommend where to practise next. If your history is limited, start with a short diagnostic batch."
      steps={[
        { title: 'Open Adaptive Learning', description: 'Choose your examination and subject or explore the recommended practice.' },
        { title: 'Start a focused batch', description: 'Work through a short selection from a saved pack. Check each answer and explanation.' },
        { title: 'Review your insights', description: 'See your focused-practice summary, due flashcards and notebook reviews. Return when you are ready.' },
      ]}
      additionalLimitations={['Focused-practice history, flashcards and schedules stay on your device. The focused session is recorded separately from your CBT results and XP.']}
      faq={[
        { q: 'How does PassVerse choose what I should practise?', a: 'It uses recent saved CBT scores and your local learning history to rank accessible question packs. With limited history, it suggests a diagnostic batch.' },
        { q: 'Can I review flashcards offline?', a: 'Yes, if the original question packs are already on your phone and you have access to them.' },
        { q: 'Does the Revision Centre cover an entire syllabus?', a: 'It contains a growing collection of curated topic notes and general techniques. Full syllabus coverage has yet to be verified.' },
        { q: 'Can I create my own flashcards?', a: 'You can save eligible questions from cached packs and bookmarks as recall cards, then review and rate them.' },
      ]}>
      <FeatureSection title="See how a recommendation can guide you" tone="white" layout="centered">
        <IllustrativeDemo title="Sample practice recommendation" caption="Illustrative example using simulated practice averages. Actual recommendations use eligible packs and your recent learning history." className="mx-auto max-w-xl">
          <div className="grid gap-3 sm:grid-cols-2">{[{ title: 'Mathematics', average: 76 }, { title: 'Physics', average: 42 }].map((subject) => <div key={subject.title} className="rounded-xl bg-blue-50 p-4"><p className="font-semibold">{subject.title}</p><p className="mt-2 text-2xl font-bold text-blue-800">{subject.average}%</p><progress className="mt-2 h-2 w-full accent-blue-600" value={subject.average} max={100} aria-label={`${subject.title} sample practice average`} /></div>)}</div>
          <div className="mt-4 rounded-xl border border-blue-200 p-4"><h3 className="font-bold text-blue-900">Recommended focus: Physics</h3><p className="mt-2 text-sm text-slate-600">Review a short focused batch from an available Physics pack.</p></div>
        </IllustrativeDemo>
      </FeatureSection>
      <FeatureSection id="flashcards" title="Bring important questions back with flashcards" layout="split" reverse tone="lavender" visual={<AppScreenshot screen="flashcard-review-light" alt="Completed Physics flashcard review with reviewed cards and next scheduled review" caption="App screenshot · flashcard review summary" />}>
        <div className="space-y-4 text-lg leading-relaxed text-[var(--color-gray-600)]"><p>Save an eligible question as a flashcard, recall the answer from memory, then reveal it. Rate how well you remembered it using Again, Hard, Good or Easy.</p><p>PassVerse schedules another review based on your rating. Your saved cards come from the question packs you have already opened.</p></div>
      </FeatureSection>
      <FeatureSection id="revision-centre" title="Read, revisit and remember with the Revision Centre" layout="split" tone="white" visual={<AppScreenshot screen="revision-centre-light" alt="Revision Centre with subject list, suggested subject and search" />}>
        <p className="mb-5 text-lg leading-relaxed text-[var(--color-gray-600)]">Browse topic notes by subject, read worked examples, mark topics studied and bookmark what you want to revisit. The bundled notes, JAMB formula library and general examination techniques are available offline.</p>
        <LimitationsBox items={['The current reading library is partial. Consult the official syllabus as part of your preparation.', 'The formula library currently covers JAMB. Matching practice questions from individual topics are planned.']} />
      </FeatureSection>
    </FeatureDetailPage>
  );
}
