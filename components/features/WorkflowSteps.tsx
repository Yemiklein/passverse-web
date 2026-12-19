import { ArrowRight, ChevronRight, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface WorkflowStep {
  title: string;
  description?: string;
  icon?: LucideIcon;
  href?: string;
}

interface WorkflowStepsProps {
  steps: WorkflowStep[];
  variant?: 'stepper' | 'timeline' | 'horizontal';
  className?: string;
}

export function WorkflowSteps({ steps, variant = 'stepper', className }: WorkflowStepsProps) {
  const horizontal = variant === 'horizontal';
  const timeline = variant === 'timeline';
  return (
    <ol className={cn(
      horizontal ? cn('grid gap-5 sm:grid-cols-2', steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4') : 'relative flex flex-col gap-4',
      timeline && 'ml-3 border-l-2 border-[#d1dff9] pl-8',
      className,
    )}>
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <li key={step.title} className={cn('relative min-w-0', timeline ? 'py-2' : 'rounded-2xl border border-[#dce5fa] bg-white p-5 shadow-[var(--shadow-elevated-1)]', !horizontal && 'flex items-start gap-4')}>
            <span aria-hidden="true" className={cn('grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--pv-feature-soft,var(--card-tint))] text-sm font-extrabold text-[var(--pv-feature-ink,var(--card-ink))]', timeline && 'absolute -left-[53px] top-1 size-9 rounded-full ring-4 ring-white', horizontal && 'mb-4')}>
              {horizontal && Icon ? <Icon size={22} /> : index + 1}
            </span>
            <div className="min-w-0">
              <h3 className="flex items-center gap-2 text-lg font-bold tracking-tight text-[var(--color-pv-stage-navy)]">{!horizontal && Icon && <Icon size={18} aria-hidden="true" className="shrink-0 text-[var(--pv-feature-ink,var(--card-ink))]" />}{step.title}</h3>
              {step.description && <p className="mt-2 text-[15px] leading-relaxed text-[#475574]">{step.description}</p>}
              {step.href && <Link href={step.href} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-[var(--color-pv-stage-royal)] focus-visible:outline-2 focus-visible:outline-offset-2">Explore <span className="sr-only">{step.title}</span><ArrowRight size={17} aria-hidden="true" /></Link>}
            </div>
            {horizontal && index < steps.length - 1 && <span aria-hidden="true" className="absolute -right-[23px] top-8 z-10 hidden text-[#7997db] lg:block"><ChevronRight size={22} /></span>}
          </li>
        );
      })}
    </ol>
  );
}
export default WorkflowSteps;
