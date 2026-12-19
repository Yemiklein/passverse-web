'use client';

import { useState } from 'react';
import { Check, CloudOff, RotateCcw, Smartphone, Wifi, WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * OfflineWorkflowDemo — labelled, illustrative, zero-network mini workflow
 * for /features/offline-learning (M2.2). The sample question is an original
 * trivial example written for this demo; nothing here calls the app or any
 * production service. All controls are real buttons (keyboard operable);
 * status changes are announced via aria-live. No motion is used, so
 * reduced-motion preferences are honoured by construction.
 */
type Stage = 'online' | 'saved' | 'offline' | 'recorded';

const STAGES: { key: Stage; label: string }[] = [
  { key: 'online', label: 'Online' },
  { key: 'saved', label: 'Saved' },
  { key: 'offline', label: 'Data off' },
  { key: 'recorded', label: 'Recorded' },
];

const OPTIONS = [
  { label: '20', correct: false },
  { label: '30', correct: true },
  { label: '300', correct: false },
];

export function OfflineWorkflowDemo() {
  const [stage, setStage] = useState<Stage>('online');
  const [picked, setPicked] = useState<number | null>(null);
  const stageIndex = STAGES.findIndex((s) => s.key === stage);

  const reset = () => {
    setStage('online');
    setPicked(null);
  };

  return (
    <div>
      <ol className="mb-6 grid grid-cols-4 gap-1.5" aria-label="Demo stages">
        {STAGES.map((s, i) => (
          <li key={s.key}>
            <span
              aria-current={stage === s.key ? 'step' : undefined}
              className={cn(
                'block rounded-lg px-1 py-2 text-center text-[11px] font-bold tracking-wide uppercase sm:text-xs',
                i <= stageIndex
                  ? 'bg-[var(--color-pv-primary)] text-white'
                  : 'bg-[var(--color-pv-lavender)] text-[var(--color-gray-600)]',
              )}
            >
              {s.label}
            </span>
          </li>
        ))}
      </ol>

      <div aria-live="polite" className="min-h-44">
        {stage === 'online' ? (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-teal-dark)]">
              <Wifi size={17} aria-hidden="true" /> You are online
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
              Open the exam, subject and year you want to study — for example{' '}
              <strong className="font-semibold">JAMB · Mathematics · 2024</strong>. When the questions load
              successfully, PassVerse saves that question pack on your phone automatically.
            </p>
            <button
              type="button"
              onClick={() => setStage('saved')}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-pv-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pv-royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
            >
              <Smartphone size={16} aria-hidden="true" />
              Load the question pack
            </button>
          </div>
        ) : stage === 'saved' ? (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-pv-primary)]">
              <Check size={17} aria-hidden="true" /> Saved on this phone
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
              No download button to hunt for — the pack saved itself when it loaded. Now you can switch
              mobile data off and return to the same exam, subject and year.
            </p>
            <button
              type="button"
              onClick={() => setStage('offline')}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-pv-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pv-royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
            >
              <WifiOff size={16} aria-hidden="true" />
              Turn data off and practise
            </button>
          </div>
        ) : stage === 'offline' ? (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-amber-dark)]">
              <CloudOff size={17} aria-hidden="true" /> Data off — practising saved questions
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
              Interactive demonstration using a sample question:
            </p>
            <p className="mt-2 font-semibold text-[var(--color-pv-ink)]">What is 15% of 200?</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Example answer choices">
              {OPTIONS.map((option, i) => {
                const isPicked = picked === i;
                return (
                  <button
                    key={option.label}
                    type="button"
                    aria-pressed={isPicked}
                    onClick={() => setPicked(i)}
                    className={cn(
                      'min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2',
                      isPicked && option.correct && 'border-[var(--color-teal)] bg-[var(--color-teal-light)] text-[var(--color-teal-dark)]',
                      isPicked && !option.correct && 'border-[var(--color-coral)] bg-[var(--color-coral-light)] text-[var(--color-coral-dark)]',
                      !isPicked && 'border-[var(--color-border)] bg-white text-[var(--color-pv-ink)] hover:border-[var(--color-pv-primary)]/50',
                    )}
                  >
                    {option.label}
                    {isPicked ? (option.correct ? ' — correct' : ' — try again') : ''}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setStage('recorded')}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-pv-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pv-royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
            >
              <Wifi size={16} aria-hidden="true" />
              Reconnect and finish the session
            </button>
          </div>
        ) : (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-teal-dark)]">
              <Check size={17} aria-hidden="true" /> Back online — session recorded
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-gray-800)] md:text-base">
              Finishing while online is what records your progress, XP and mistakes. Sessions finished
              offline are shown to you but are not recorded — so reconnect first, then complete the
              session to save your learning.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--color-pv-primary)] px-5 text-sm font-semibold text-[var(--color-pv-primary)] transition-colors hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Replay the demo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default OfflineWorkflowDemo;
