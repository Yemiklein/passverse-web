import type { Metadata } from 'next';
import { ScorePredictor } from '@/components/predictor/ScorePredictor';
import { PREDICTION_DISCLAIMER } from '@/lib/catalogue';

export const metadata: Metadata = {
  title: 'JAMB Score Predictor 2026 — Predict Your UTME Score | PassVerse',
  description:
    'Enter your practice scores to explore a practice-based JAMB score estimate and compare admission cut-off marks.',
  keywords: [
    'JAMB score predictor',
    'UTME score calculator',
    'predict JAMB score',
    'JAMB score estimator Nigeria',
  ],
  alternates: {
    canonical: 'https://passverse.com.ng/score-predictor',
  },
  openGraph: {
    title: 'JAMB Score Predictor 2026 | PassVerse',
    description:
      'Enter your practice scores and instantly predict your JAMB UTME score range.',
    url: 'https://passverse.com.ng/score-predictor',
    type: 'website',
  },
};

export default function ScorePredictorPage() {
  return (
    <div className="min-h-screen bg-[var(--color-pv-section-ice)] pt-[72px] pb-16">
      <section className="bg-[linear-gradient(120deg,#101e52,#173ba8)] px-4 py-8 text-center text-white sm:py-12">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold tracking-[.14em] uppercase text-blue-200">Free web study tool</p>
          <h1 className="pv-route-heading mb-4">JAMB Score Predictor</h1>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-blue-100">Enter four practice scores to estimate your JAMB total and compare general university cut-off marks.</p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-blue-100">{PREDICTION_DISCLAIMER} This free web tool requires no login. In-app prediction is a Premium learning feature.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-12">
        <ScorePredictor />
      </section>
    </div>
  );
}
