import { CircleAlert, CircleCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProblemSolutionProps {
  problemTitle?: string;
  problem: string[];
  solutionTitle?: string;
  solution: string[];
  variant?: 'split' | 'stacked' | 'callout';
  className?: string;
}

/**
 * ProblemSolution — two-column plain-language contrast. `callout` merges
 * into one panel with a divider arrow for short sections.
 */
export function ProblemSolution({
  problemTitle = 'The problem',
  problem,
  solutionTitle = 'How PassVerse helps',
  solution,
  variant = 'split',
  className,
}: ProblemSolutionProps) {
  const panel = (title: string, lines: string[], isSolution: boolean) => (
    <div
      className={cn(
        'rounded-[var(--radius-pv-feature)] border p-6',
        isSolution
          ? 'border-[#dbe5fa] bg-[var(--pv-feature-soft,var(--card-tint))]'
          : 'border-[var(--color-border)] bg-white',
      )}
    >
      <h3 className="flex items-center gap-2 pv-h3 font-bold text-[var(--color-pv-ink)]">
        {isSolution ? (
          <CircleCheck size={19} aria-hidden="true" className="text-[var(--pv-feature-ink,var(--card-ink))]" />
        ) : (
          <CircleAlert size={19} aria-hidden="true" className="text-[var(--color-coral)]" />
        )}
        {title}
      </h3>
      <ul className="mt-3 flex flex-col gap-2.5">
        {lines.map((line) => (
          <li key={line} className="text-[15px] md:text-base leading-relaxed text-[var(--color-gray-800)]">
            {line}
          </li>
        ))}
      </ul>
    </div>
  );

  if (variant === 'stacked') {
    return (
      <div className={cn('flex flex-col gap-4', className)}>
        {panel(problemTitle, problem, false)}
        {panel(solutionTitle, solution, true)}
      </div>
    );
  }

  return (
    <div className={cn('grid gap-4 md:grid-cols-2 md:gap-6', className)}>
      {panel(problemTitle, problem, false)}
      {panel(solutionTitle, solution, true)}
    </div>
  );
}

export default ProblemSolution;
