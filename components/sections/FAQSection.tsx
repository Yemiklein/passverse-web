'use client';

import { useId, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { PREDICTION_DISCLAIMER } from '@/lib/catalogue';

const faqs = [
  {
    question: 'Is PassVerse really free?',
    answer:
      'Yes, the free plan gives you access to the most recent five years of past questions with no credit card required. Download and start practising immediately.',
  },
  {
    question: 'Which exams does PassVerse cover?',
    answer:
      'PassVerse covers JAMB (UTME), WAEC (WASSCE), GCE using relevant WAEC questions, and Post-UTME. NECO preparation is coming soon.',
  },
  {
    question: 'Does it work without internet?',
    answer:
      'Yes, once you\'ve practised a subject online, questions are saved to your device for offline access. Finish a session online to save progress and mistakes.',
  },
  {
    question: 'How does the AI explanation work?',
    answer:
      'Built-in explanations help you understand answers while practising. Paid Premium adds AI-generated explanations. AI Pal offers 5 messages a day on Free or complimentary access and 50 on paid Premium. AI features need internet.',
  },
  {
    question: 'How is the score prediction calculated?',
    answer:
      'Premium uses saved practice averages and trends to estimate subject performance after at least five eligible sessions. ' + PREDICTION_DISCLAIMER,
  },
] as const;

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);
  const reduceMotion    = useReducedMotion();
  const answerId = useId();

  return (
      <div className="rounded-2xl border border-[#e0e7f7] bg-white shadow-[var(--shadow-sm)]">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={open ? answerId : undefined}
          className="group flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-pv-stage-royal)] sm:px-6"
        >
          <span className="font-semibold text-[var(--color-pv-stage-navy)] transition-colors duration-150 group-hover:text-[var(--color-pv-stage-royal)]">
            {question}
          </span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: 'easeInOut' }}
            className="grid size-8 shrink-0 place-items-center rounded-full bg-[#edf3ff] text-[var(--color-pv-stage-royal)]"
            aria-hidden="true"
          >
            <ChevronDown size={20} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="answer"
              id={answerId}
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-[#475574] sm:px-6">
                {answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="pv-home-section bg-white">
      <div className="mx-auto max-w-3xl">
        <div className="mb-7 text-center md:mb-10">
          <h2 id="faq-title" className="pv-home-heading">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid gap-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
