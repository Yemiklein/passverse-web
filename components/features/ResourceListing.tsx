import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ResourceLink } from '@/lib/resources';

export function ResourceListing({ items }: { items: ResourceLink[] }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map(item => <Link key={item.href} href={item.href} className="group pv-route-surface flex min-w-0 flex-col p-6 transition-shadow hover:shadow-[var(--shadow-elevated-2)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-pv-stage-royal)]">
      <div className="flex items-start justify-between gap-3"><h3 className="text-xl font-extrabold tracking-tight leading-tight text-[var(--color-pv-stage-navy)]">{item.title}</h3><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf3ff] text-[var(--color-pv-stage-royal)]"><ArrowUpRight size={20} aria-hidden="true" /></span></div>
      <p className="mt-4 flex-1 leading-relaxed text-[#475574]">{item.description}</p>
      <span className="mt-5 inline-flex text-sm font-bold text-[var(--color-pv-stage-royal)]">Explore resource</span>
    </Link>)}
  </div>;
}
