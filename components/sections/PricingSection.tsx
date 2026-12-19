import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { COMPLIMENTARY_CAMPAIGN, PREDICTION_DISCLAIMER } from '@/lib/catalogue';
import { PricingPremiumCard, PricingFeatureItem, type PricingFeature } from '@/components/sections/PricingPremiumCard';

const freeFeatures: PricingFeature[] = [
  { text: 'Most recent five years of questions', included: true },
  { text: 'Practice and timed mocks within available years', included: true },
  { text: 'Built-in explanations', included: true },
  { text: 'AI Pal: 5 messages per day', included: true },
  { text: 'Mistake Notebook, planner and daily goals', included: true },
  { text: 'Progress, streaks and leaderboards', included: true },
];

const premiumFeatures: PricingFeature[] = [
  { text: 'All Free learning features', included: true },
  { text: 'Full available question archive', included: true },
  { text: 'AI Pal: 5 messages per day', included: true },
  { text: 'Practice-based score prediction', included: true },
  { text: 'Create study groups', included: true },
];

export function PricingPlanCards({ freeHref = '#download', premiumHref = '/pricing', premiumAction = 'View Premium access', comparePaid = false }: { freeHref?: string; premiumHref?: string; premiumAction?: string; comparePaid?: boolean }) {
  return (
        <div className={`mx-auto grid items-stretch gap-4 md:gap-6 ${comparePaid ? "max-w-6xl md:grid-cols-2 xl:grid-cols-3" : "max-w-5xl md:grid-cols-2"}`}>
          <article className="flex flex-col gap-6 rounded-[var(--radius-pv-feature)] border border-[#dbe4fa] bg-white p-6 shadow-[var(--shadow-elevated-1)] sm:p-8 lg:p-10">
            <div>
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm font-bold uppercase tracking-[.13em] text-[#475574]">Free</p>
                <span className="grid size-11 place-items-center rounded-xl bg-[#edf3ff] text-[var(--color-pv-stage-royal)]"><BookOpen size={24} aria-hidden="true" /></span>
              </div>
              <h3 className="text-5xl font-extrabold tracking-tight text-[var(--color-pv-stage-navy)]">₦0</h3>
              <p className="mt-3 text-sm text-[#475574]">Forever free</p>
            </div>
            <ul className="flex flex-1 flex-col gap-3 border-t border-[#e0e7f7] pt-6">
              {freeFeatures.map((feature) => <PricingFeatureItem key={feature.text} {...feature} />)}
            </ul>
            <Button href={freeHref} variant="secondary" size="lg" className="w-full justify-center rounded-[var(--radius-product-cta)]">Download Free</Button>
          </article>
          <PricingPremiumCard features={premiumFeatures} href={premiumHref} action={premiumAction} />
          {comparePaid && <article className="flex flex-col gap-6 rounded-[var(--radius-pv-feature)] border border-[#dbe4fa] bg-[var(--color-pv-section-ice)] p-6 shadow-[var(--shadow-elevated-1)] sm:p-8 lg:p-10">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[.13em] text-[#475574]">Paid Premium</p>
              <h3 className="text-3xl font-extrabold tracking-tight text-[var(--color-pv-stage-navy)]">Standard Premium</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475574]">Subscription pricing will be published when finalised.</p>
            </div>
            <ul className="flex flex-1 flex-col gap-3 border-t border-[#e0e7f7] pt-6">
              {['All Free and Premium learning features', 'Full available archive, score prediction and group creation', 'AI question explanations', 'AI Pal: 50 messages per day'].map(text => <PricingFeatureItem key={text} text={text} included />)}
            </ul>
            <Button href="#comparison-table" variant="secondary" size="lg" className="w-full justify-center">Compare entitlements</Button>
          </article>}
        </div>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-preview-title" className="pv-home-section bg-[var(--color-pv-section-ice)]">
      <div className="pv-home-container">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 id="pricing-preview-title" className="pv-home-heading">Simple, affordable pricing.</h2>
          <p className="pv-home-intro">{COMPLIMENTARY_CAMPAIGN.note}</p>
        </div>
        <PricingPlanCards />
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[#475574]">{PREDICTION_DISCLAIMER}</p>
      </div>
    </section>
  );
}

export default PricingSection;
