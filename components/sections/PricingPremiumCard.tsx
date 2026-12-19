import { Check, Crown } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface PricingFeature {
  text: string;
  included: boolean;
}

export function PricingFeatureItem({ text, included, premium = false }: PricingFeature & { premium?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${premium ? 'bg-white/15 text-[#f9d48c]' : 'bg-[#e2f5ec] text-[#13724c]'}`} aria-label={included ? 'Included' : 'Not included'}>
        {included ? <Check size={14} strokeWidth={2.8} aria-hidden="true" /> : <span aria-hidden="true">×</span>}
      </span>
      <span className={`text-[15px] leading-relaxed ${premium ? 'text-[#edf3ff]' : 'text-slate-700'} ${included ? '' : 'line-through'}`}>{text}</span>
    </li>
  );
}

export function PricingPremiumCard({ features, href = '/pricing', action = 'View Premium access' }: { features: PricingFeature[]; href?: string; action?: string }) {
  return (
    <article className="relative flex h-full flex-col gap-6 overflow-hidden rounded-[var(--radius-pv-feature)] border border-[#5675dd] bg-[linear-gradient(145deg,#173ba8,#102b80_65%,#101e52)] p-6 text-white shadow-[var(--shadow-elevated-3)] sm:p-8 lg:p-10">
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm font-bold uppercase tracking-[.13em] text-[#f9d48c]">Complimentary Premium</p>
          <span className="grid size-11 place-items-center rounded-xl bg-[#f9d48c]/15 text-[#f9d48c]"><Crown size={24} aria-hidden="true" /></span>
        </div>
        <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Complimentary access</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#e0e9ff]">Temporary learning offer for signed-in accounts. AI question explanations and higher AI Pal limits require paid Premium.</p>
      </div>
      <ul className="flex flex-1 flex-col gap-3 border-t border-white/20 pt-6">
        {features.map((feature) => <PricingFeatureItem key={feature.text} {...feature} premium />)}
      </ul>
      <Button href={href} variant="inverse" size="lg" className="w-full justify-center">{action}</Button>
    </article>
  );
}
