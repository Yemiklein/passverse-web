'use client';

import { useState } from 'react';
import { ArrowRight, Check, NotebookPen, RotateCcw, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * MistakeNotebookDemo — interactive, illustrative walk-through of the real
 * Mistake Notebook lifecycle (M2.3). Rules mirror the app: wrong answers
 * from saved sessions are captured; correct *due* recalls advance one
 * stage — due again in 1, then 3, then 7 days (Mastered), then every
 * 14 days; a wrong recall returns the question to the start, due in
 * 1 day. Intervals are relative to the previous review. No network
 * calls; the sample question is an original trivial example.
 */
const OPTIONS = [
  { label: '9', correct: false },
  { label: '15', correct: false },
  { label: '21', correct: false },
  { label: '29', correct: true },
];
const EXPLANATION = '29 has no divisors other than 1 and itself, so it is prime. 9, 15 and 21 all divide by 3.';
const NEXT_INTERVAL = [1, 3, 7, 14] as const;

const TIMELINE = [
  { label: 'Captured', detail: 'Wrong answer saved' },
  { label: 'Stage 1', detail: 'Due in 1 day' },
  { label: 'Stage 2', detail: 'Due in 3 days' },
  { label: 'Stage 3 · Mastered', detail: 'Due in 7 days' },
  { label: 'Kept fresh', detail: 'Every 14 days' },
];

type Phase = 'session' | 'captured' | 'review' | 'mastered' | 'done';

export function MistakeNotebookDemo() {
  const [phase, setPhase] = useState<Phase>('session');
  const [picked, setPicked] = useState<number | null>(null);
  const [stage, setStage] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const pickedOption = picked !== null ? OPTIONS[picked] : null;
  const pickedCorrect = pickedOption?.correct ?? false;

  function pickInSession(i: number) {
    setPicked(i);
    setFeedback(
      OPTIONS[i].correct
        ? 'Correct — nothing to capture. Choose a wrong answer to see how capture works in this demonstration.'
        : 'Wrong — in the app, this answer would be captured into your Mistake Notebook when the session finishes online.',
    );
  }

  function pickInReview(i: number) {
    setPicked(i);
    if (!OPTIONS[i].correct) {
      setStage(0);
      setFeedback('Not yet — the question returns to the start and is due again in 1 day. The explanation stays beside it while you learn.');
      return;
    }
    const next = Math.min(3, stage + 1);
    setStage(next);
    setFeedback(EXPLANATION);
    if (next === 3 && stage < 3) setPhase('mastered');
  }

  function nextReview() {
    setPicked(null);
    setFeedback(null);
    setPhase('review');
  }

  function reset() {
    setPhase('session');
    setPicked(null);
    setStage(0);
    setFeedback(null);
  }

  const timelineIndex = phase === 'session' ? -1 : phase === 'captured' ? 0 : Math.min(4, stage);

  return (
    <div>
      <ol className="mb-7 grid grid-cols-2 gap-1.5 sm:grid-cols-5" aria-label="Mistake Notebook revision timeline">
        {TIMELINE.map((t, i) => (
          <li
            key={t.label}
            aria-current={i === timelineIndex ? 'step' : undefined}
            className={cn(
              'rounded-xl px-3 py-2.5 text-center',
              i === timelineIndex
                ? 'bg-[var(--color-pv-primary)] text-white'
                : i < timelineIndex || timelineIndex > 0
                  ? 'bg-[var(--color-teal-light)] text-[var(--color-teal-dark)]'
                  : 'bg-[var(--color-pv-lavender)] text-[var(--color-gray-600)]',
            )}
          >
            <span className="block text-xs font-bold tracking-wide uppercase sm:text-[13px]">{t.label}</span>
            <span className="mt-0.5 block text-[11px] font-medium opacity-90">{t.detail}</span>
          </li>
        ))}
      </ol>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-sm)] md:p-6" aria-live="polite">
        {phase === 'session' ? (
          <div>
            <p className="text-[11px] font-bold tracking-wider text-[var(--color-pv-primary)] uppercase">
              Practice session · sample question
            </p>
            <p className="mt-2 text-base font-semibold text-[var(--color-pv-ink)] md:text-lg">
              Which of these numbers is prime?
            </p>
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Sample answer choices">
              {OPTIONS.map((option, i) => (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={picked === i}
                  onClick={() => pickInSession(i)}
                  className={cn(
                    'min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2',
                    picked === i && option.correct && 'border-[var(--color-teal)] bg-[var(--color-teal-light)] text-[var(--color-teal-dark)]',
                    picked === i && !option.correct && 'border-[var(--color-coral)] bg-[var(--color-coral-light)] text-[var(--color-coral-dark)]',
                    picked !== i && 'border-[var(--color-border)] bg-white hover:border-[var(--color-pv-primary)]/50',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {picked !== null && !pickedCorrect ? (
              <>
                <p className="mt-4 rounded-xl bg-[var(--color-pv-lavender)] px-4 py-3 text-sm leading-relaxed text-[var(--color-pv-ink)]">
                  Correct answer: <strong>29</strong>. {EXPLANATION}
                </p>
                <button
                  type="button"
                  onClick={() => setPhase('captured')}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-pv-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pv-royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
                >
                  <NotebookPen size={16} aria-hidden="true" />
                  See it in the Mistake Notebook
                </button>
              </>
            ) : feedback ? (
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-gray-600)]">{feedback}</p>
            ) : null}
          </div>
        ) : phase === 'captured' ? (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-pv-primary)]">
              <NotebookPen size={17} aria-hidden="true" /> Captured in your Mistake Notebook
            </p>
            <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
              <div className="rounded-xl bg-[var(--color-pv-lavender)] px-4 py-3">
                <dt className="text-[11px] font-bold tracking-wider uppercase text-[var(--color-gray-600)]">Your answer</dt>
                <dd className="mt-1 font-semibold text-[var(--color-pv-ink)]">{pickedOption?.label} (wrong)</dd>
              </div>
              <div className="rounded-xl bg-[var(--color-pv-lavender)] px-4 py-3">
                <dt className="text-[11px] font-bold tracking-wider uppercase text-[var(--color-gray-600)]">Stage</dt>
                <dd className="mt-1 font-semibold text-[var(--color-pv-ink)]">New — ready to review</dd>
              </div>
              <div className="rounded-xl bg-[var(--color-pv-lavender)] px-4 py-3">
                <dt className="text-[11px] font-bold tracking-wider uppercase text-[var(--color-gray-600)]">Explanation</dt>
                <dd className="mt-1 font-semibold text-[var(--color-pv-ink)]">Shown with the question</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={nextReview}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-pv-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pv-royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
            >
              Review this question
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        ) : phase === 'mastered' ? (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-teal-dark)]">
              <Sparkles size={17} aria-hidden="true" /> Stage 3 — Mastered
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
              Three correct scheduled recalls and this question is <strong className="font-semibold">Mastered</strong>.
              It still returns every 14 days for a quick check, so the knowledge stays fresh. Answering it
              wrong at this stage starts the journey again — due in 1 day.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={nextReview}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-pv-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pv-royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
              >
                One more check, 14 days later
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--color-pv-primary)] px-5 text-sm font-semibold text-[var(--color-pv-primary)] transition-colors hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
              >
                <RotateCcw size={16} aria-hidden="true" /> Replay
              </button>
            </div>
          </div>
        ) : phase === 'done' ? (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-teal-dark)]">
              <Check size={17} aria-hidden="true" /> Still mastered — that is the point
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
              Correct again. The question will return in 14 days. In the real app you would normally review a
              small batch of due questions (5, 10 or 20) rather than one at a time — each one climbs the
              same stages until it sticks.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--color-pv-primary)] px-5 text-sm font-semibold text-[var(--color-pv-primary)] transition-colors hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
            >
              <RotateCcw size={16} aria-hidden="true" /> Replay the demonstration
            </button>
          </div>
        ) : (
          <div>
            <p className="text-[11px] font-bold tracking-wider text-[var(--color-pv-primary)] uppercase">
              Scheduled recall · Stage {stage} of 3
            </p>
            <p className="mt-2 text-base font-semibold text-[var(--color-pv-ink)] md:text-lg">
              Which of these numbers is prime?
            </p>
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Sample answer choices">
              {OPTIONS.map((option, i) => (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={picked === i}
                  onClick={() => pickInReview(i)}
                  className={cn(
                    'min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2',
                    picked === i && option.correct && 'border-[var(--color-teal)] bg-[var(--color-teal-light)] text-[var(--color-teal-dark)]',
                    picked === i && !option.correct && 'border-[var(--color-coral)] bg-[var(--color-coral-light)] text-[var(--color-coral-dark)]',
                    picked !== i && 'border-[var(--color-border)] bg-white hover:border-[var(--color-pv-primary)]/50',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {picked !== null ? (
              <>
                <p className="mt-4 rounded-xl bg-[var(--color-pv-lavender)] px-4 py-3 text-sm leading-relaxed text-[var(--color-pv-ink)]">
                  {pickedCorrect
                    ? `${EXPLANATION} ${
                        stage >= 3
                          ? 'Correct again — this question stays Mastered and returns in 14 days.'
                          : `Correct — stage ${stage} reached. Next recall due in ${NEXT_INTERVAL[stage]} day${NEXT_INTERVAL[stage] === 1 ? '' : 's'}.`
                      }`
                    : feedback}
                </p>
                <button
                  type="button"
                  onClick={() => (pickedCorrect && stage >= 3 ? setPhase('done') : nextReview())}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-pv-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pv-royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
                >
                  {pickedCorrect && stage >= 3 ? 'Finish the demonstration' : `Continue to the next recall`}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </>
            ) : (
              <p className="mt-4 text-sm text-[var(--color-gray-600)]">
                Answer from memory first, then check — that effort is what makes the memory stick.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default MistakeNotebookDemo;
