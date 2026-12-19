import type { Metadata } from 'next';
import { NotebookPen, RefreshCw, BookOpen, Bookmark } from 'lucide-react';
import { COMPLIMENTARY_CAMPAIGN, getFeatureEntry } from '@/lib/catalogue';
import { APP_INSTALL_URL } from '@/lib/constants';
import { AppScreenshot } from '@/components/features/AppScreenshot';
import {
  FeatureHero, FeatureSection, ProblemSolution, WorkflowSteps,
  AvailabilityBar, LimitationsBox, IllustrativeDemo, FaqList,
  RelatedFeatures, DownloadCTA,
} from '@/components/features';
import { MistakeNotebookDemo } from '@/components/features/demos/MistakeNotebookDemo';

export const metadata: Metadata = {
  title: 'Mistake Notebook — Turn Mistakes into Marks',
  description:
    'Your wrong answers, brought back at the right time. PassVerse captures mistakes from finished practice and mock sessions, then revisits them in 1, 3, 7 and 14-day stages until they stick.',
  alternates: { canonical: 'https://passverse.com.ng/features/mistake-notebook' },
  openGraph: {
    title: 'Mistake Notebook — Turn Mistakes into Marks | PassVerse',
    description:
      'Practise, learn from every wrong answer, and revisit it on a schedule — 1, 3, 7 and 14 days — until it becomes a mark gained instead of lost.',
    url: 'https://passverse.com.ng/features/mistake-notebook',
  },
};

const FAQS = [
  {
    q: 'How do my mistakes get into the Mistake Notebook?',
    a: 'Automatically. When you finish a Practice or Mock session online, every question you answered wrongly is saved to your notebook with its explanation. Correct answers and unanswered questions are not captured — only the ones you actually got wrong.',
  },
  {
    q: 'When will a captured question come back?',
    a: 'For review straight away, and then at widening intervals as you answer correctly when due: 1 day later, then 3 days, then 7 days — at which point it is marked Mastered and simply checked again every 14 days. Each interval runs from your previous review.',
  },
  {
    q: 'What happens if I get it wrong again?',
    a: 'No drama — the question goes back to the start of the journey, due again in 1 day, with its explanation beside it. Repeated misses are exactly what the notebook is for: it keeps bringing the question back until it sticks.',
  },
  {
    q: 'Can I save a question I answered correctly?',
    a: 'Yes. Bookmark any question during practice, in your results, or inside the notebook and it stays in your Saved list for later revision — even if you answered it correctly. Saving is your choice; capture of wrong answers is automatic.',
  },
  {
    q: 'Does the Mistake Notebook work offline?',
    a: 'Review works offline once the question pack is saved on your phone. Capturing new mistakes needs the session to finish online, because that is when your results are recorded.',
  },
  {
    q: 'Which exams and study modes does it cover?',
    a: 'Mistakes from JAMB, WAEC, GCE and Post-UTME practice and mock exams are captured (GCE practice uses relevant O’Level questions from our WAEC collection, and Post-UTME is practice-only). NECO preparation is coming soon, so there are no NECO mistakes to capture yet.',
  },
  {
    q: 'Is the Mistake Notebook free?',
    a: 'Yes — it is free for signed-in students. The year rules of practice still apply to the underlying questions: the most recent five years are free, and Premium covers the full archive.',
  },
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://passverse.com.ng' },
    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://passverse.com.ng/features' },
    { '@type': 'ListItem', position: 3, name: 'Mistake Notebook', item: 'https://passverse.com.ng/features/mistake-notebook' },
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

export default function MistakeNotebookPage() {
  const related = ['offline-learning', 'past-question-practice', 'personalised-revision', 'flashcards'].flatMap((key) => {
    const entry = getFeatureEntry(key);
    return entry ? [entry] : [];
  });

  return (
    <div data-pv-palette="amber">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <FeatureHero
        variant="light"
        reverse
        layout="split"
        eyebrow="Mistake Notebook"
        title="Turn mistakes into marks."
        supportingHeadline="Don't just move past your wrong answers. Learn from them, revisit them and strengthen your understanding."
        intro="Every wrong answer from a practice or mock session finished online is saved for you — then brought back until you can answer it correctly with confidence."
        campaignNote={COMPLIMENTARY_CAMPAIGN.note}
        className="pb-10"
        primaryCta={{ label: 'Download for Android', href: APP_INSTALL_URL }}
        secondaryCta={{ label: 'See how the journey works', href: '#try-it' }}
        visual={<AppScreenshot eager screen="notebook-summary-light" alt="Mistake Notebook revision summary with upcoming recall dates" />}
      />

      <FeatureSection id="try-it" eyebrow="Try it here" title="From wrong answer to mastered — in five stages" layout="stacked" tone="white" className="pt-2">
        <div className="mx-auto max-w-4xl">
          <IllustrativeDemo
            title="Mistake Notebook journey"
            caption="Interactive demonstration using a sample question — not a screenshot of the app. Intervals run from your previous review, exactly as in PassVerse."
          >
            <MistakeNotebookDemo />
          </IllustrativeDemo>
        </div>
      </FeatureSection>

      <FeatureSection title="Your personal mistake collection" layout="split" tone="white" visual={<AppScreenshot screen="notebook-populated-light" alt="Mistake Notebook with recorded questions, filters and scheduled reviews" />}>
        <p className="text-lg leading-relaxed text-[var(--color-gray-600)]">Open your notebook to see which questions are due, explore your collection, and review difficult topics one question at a time.</p>
      </FeatureSection>

      <FeatureSection
        eyebrow="The problem"
        title="Wrong answers fade fast — unless something brings them back"
        layout="stacked"
        tone="lavender"
      >
        <ProblemSolution
          problemTitle="Moving on too quickly"
          problem={[
            'You check the correct option, nod along, and forget the question everywhere except the exam hall.',
            'The topics you miss repeatedly are usually a handful of question types — easy marks waiting to be recovered.',
            'Re-reading notes feels productive, but recognition is not recall.',
          ]}
          solutionTitle="Bring mistakes back on schedule"
          solution={[
            'Wrong answers from finished sessions are captured for you — nothing to set up, nothing to remember.',
            'Each one returns for review, then at widening intervals: 1, 3, 7 and 14 days.',
            'Answer correctly when a question is due and it climbs a stage; get it wrong and it simply starts again, due in a day.',
          ]}
        />
      </FeatureSection>

      <FeatureSection
        eyebrow="How it works"
        title="Built into the studying you already do"
        intro="Open the Mistake Notebook from the Practice tab or your Home screen. Due questions come first; you can also browse everything you have missed or saved."
        layout="split"
        reverse
        tone="white"
        visual={
          <WorkflowSteps
            variant="timeline"
            steps={[
              { title: 'Answer and finish a session online', description: 'Correct answers are scored and done. Wrong ones are captured automatically into your notebook.', icon: NotebookPen },
              { title: 'Review when questions are due', description: 'Open Due now and work through a small batch — 5, 10 or 20 — with the explanation beside each question.', icon: RefreshCw },
              { title: 'Climb the stages', description: 'Correct due recalls advance the question: due again in 1 day, then 3, then 7 — Stage 3 is Mastered.', icon: BookOpen },
              { title: 'Stay mastered', description: 'Mastered questions return every 14 days for a quick check, so knowledge stays fresh to exam day.', icon: Bookmark },
            ]}
          />
        }
      >
        <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
          <p>
            <strong className="font-semibold text-[var(--color-pv-ink)]">Capture is automatic.</strong>{' '}
            Finish a Practice or Mock session online and every wrongly answered question joins your notebook —
            the questions you missed, most-missed first. Unanswered questions are not captured, and correct
            answers never need to be.
          </p>
          <p>
            <strong className="font-semibold text-[var(--color-pv-ink)]">Review is retrieval practice.</strong>{' '}
            Due questions are shown one at a time, before the answer, with the pack explanation right beside
            them. Answering correctly when a question is due moves it forward a stage. Answering correctly{' '}
            <em>early</em> is welcome practice too, but only due recalls count towards the next stage — one
            counted advance per day per question.
          </p>
          <p>
            <strong className="font-semibold text-[var(--color-pv-ink)]">Wrong again?</strong> The question
            returns to the start, due in 1 day, and your explanation stays available. And if a question you
            answered <em>correctly</em> still feels shaky, bookmark it during practice or results — it will
            wait in your Saved list whenever you want it.
          </p>
          <p>
            Mistakes are captured from JAMB, WAEC and GCE practice and mocks, and from Post-UTME practice
            (GCE uses relevant O’Level questions from our WAEC collection). Your notebook lives on your
            phone, ready to open the moment questions are due.
          </p>
        </div>
      </FeatureSection>

      <FeatureSection
        eyebrow="Availability"
        title="Free, offline-friendly review"
        layout="stacked"
        tone="lavender"
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <AvailabilityBar
              iconKeys={['entitlement', 'internet', 'offline']}
              items={[
                { label: 'Free & Premium', value: 'Free for signed-in students' },
                { label: 'Internet', value: 'Needed to save a finished session and its mistakes' },
                { label: 'Offline', value: 'Review works offline once the pack is saved' },
              ]}
            />
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
              The Mistake Notebook itself is free. The questions inside it follow the usual practice rules —
              the most recent five years are free, and Premium covers the full archive.
            </p>
          </div>
          <LimitationsBox
            className="lg:col-span-2"
            items={[
              'Mistakes are captured from sessions finished online. Sessions finished offline are not recorded, so their mistakes are not captured either.',
              'Your notebook stays on this phone for now. On a new device, it starts fresh.',
              'NECO preparation is coming soon — there are no NECO sessions to learn from yet.',
            ]}
          />
        </div>
      </FeatureSection>

      <FeatureSection id="faq" eyebrow="Questions" title="Mistake Notebook, answered" layout="stacked" tone="white">
        <FaqList items={FAQS} />
      </FeatureSection>

      <FeatureSection tone="white" layout="stacked" className="pt-0">
        <RelatedFeatures title="Keep learning from every attempt" features={related} />
        <DownloadCTA
          className="mt-12"
          variant="dark"
          heading="Let your mistakes teach you"
          body="Download PassVerse free for Android, finish your first practice session, and watch your Mistake Notebook start working for you. New accounts currently include complimentary Premium learning access for a limited time."
        />
      </FeatureSection>
    </div>
  );
}
