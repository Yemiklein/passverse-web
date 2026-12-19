'use client';

import { useState } from 'react';
import { Check, RotateCcw, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * DailyGoalDemo — illustrative goal tracker for /features/daily-question-goal
 * (M2.4). Mirrors the real app's behaviour (targets 10/20/30/40, linear
 * bar, completion state) with simulated answers only. No network calls,
 * no accounts. Progressbar is exposed with proper ARIA values.
 */
const TARGETS = [10, 20, 30, 40] as const;

export function DailyGoalDemo() {
  const [target, setTarget] = useState<number>(20);
  const [count, setCount] = useState(0);
  const complete = count >= target;
  const percent = Math.min(100, Math.round((count / target) * 100));

  function add(n: number) {
    setCount((c) => Math.min(target, c + n));
  }

  function chooseTarget(t: number) {
    setTarget(t);
    setCount((c) => Math.min(c, t));
  }

  function reset() {
    setCount(0);
  }

  return (
    <div aria-live="polite">
      <p className="flex items-center gap-2 text-sm font-bold text-[var(--color-pv-primary)]">
        <Target size={17} aria-hidden="true" />
        Your daily goal
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a daily target">
        {TARGETS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={target === t}
            onClick={() => chooseTarget(t)}
            className={cn(
              'min-h-11 rounded-full px-5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2',
              target === t
                ? 'bg-[var(--color-pv-primary)] text-white'
                : 'border border-[var(--color-border)] bg-white text-[var(--color-pv-ink)] hover:border-[var(--color-pv-primary)]/50',
            )}
          >
            {t} questions
          </button>
        ))}
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-base font-bold text-[var(--color-pv-ink)] md:text-lg">
            {count} <span className="font-medium text-[var(--color-gray-600)]">of {target} questions</span>
          </p>
          <p className="text-sm font-semibold tabular-nums text-[var(--color-gray-600)]">{percent}%</p>
        </div>
        <div
          role="progressbar"
          aria-valuenow={count}
          aria-valuemin={0}
          aria-valuemax={target}
          aria-label={`Daily goal progress: ${count} of ${target} questions answered`}
          className="mt-2.5 h-3.5 overflow-hidden rounded-full bg-[var(--color-pv-lavender)]"
        >
          <div
            className={cn('h-full rounded-full transition-[width] duration-300', complete ? 'bg-[var(--color-teal)]' : 'bg-[var(--color-pv-primary)]')}
            style={{ width: `${percent}%` }}
          />
        </div>
        {complete ? (
          <p className="mt-3 flex items-center gap-2 rounded-xl bg-[var(--color-teal-light)] px-4 py-3 text-sm font-semibold text-[var(--color-teal-dark)]">
            <Check size={17} aria-hidden="true" />
            Goal reached for today — see you tomorrow. The bar resets at midnight, Nigeria time.
          </p>
        ) : (
          <p className="mt-3 text-sm text-[var(--color-gray-600)]">
            {target - count} more question{target - count === 1 ? '' : 's'} to go. In the app, progress comes
            from your saved Practice and Mock sessions.
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        <button
          type="button"
          disabled={complete}
          onClick={() => add(1)}
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--color-pv-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-pv-royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Simulate answering 1 question
        </button>
        <button
          type="button"
          disabled={complete}
          onClick={() => add(5)}
          className="inline-flex min-h-11 items-center rounded-full border-2 border-[var(--color-pv-primary)] px-5 text-sm font-semibold text-[var(--color-pv-primary)] transition-colors hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Simulate answering 5
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[var(--color-gray-600)] transition-colors hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)]"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset demo
        </button>
      </div>
    </div>
  );
}

export default DailyGoalDemo;
