'use client';

import React, { useState } from 'react';
import { ArrowRight, Bot, Check, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * AIPalDemo — illustrative, scripted AI Pal conversation for
 * /features/ai-pal (M2.5).
 *
 * Rules (FEATURE_MARKETING_PLAN §6):
 *  - Original micro-example only; never a real exam question presented as real.
 *  - Caption always states this is illustrative, not the real app.
 *  - No network calls, no API keys, no credits, no live AI service.
 *  - Keyboard-operable controls; aria-live for the assistant reply.
 *  - Mirrors real behaviour: pick exam+subject context, send ≤500 chars,
 *    step-by-step reply, follow-up chips ("Quiz me", "Explain further").
 */
const SAMPLE_QUESTION = '2x² − 5x − 3 = 0';
const SAMPLE_SUBJECT = 'Mathematics · JAMB';

interface ReplyStep {
  type: 'text' | 'formula' | 'step-heading';
  content: string;
}

const REPLY_STEPS: ReplyStep[] = [
  { type: 'text', content: 'Here is one way to solve 2x² − 5x − 3 = 0, step by step.' },
  { type: 'step-heading', content: '1. Spot the shape.' },
  { type: 'text', content: 'It is a quadratic equation: ax² + bx + c = 0, with a = 2, b = −5, c = −3.' },
  { type: 'step-heading', content: '2. Use the quadratic formula.' },
  { type: 'formula', content: 'x = (−b ± √(b² − 4ac)) / 2a' },
  { type: 'step-heading', content: '3. Substitute.' },
  { type: 'formula', content: 'x = (5 ± √(25 − 4(2)(−3))) / 4' },
  { type: 'formula', content: 'x = (5 ± √(25 + 24)) / 4' },
  { type: 'formula', content: 'x = (5 ± √49) / 4' },
  { type: 'formula', content: 'x = (5 ± 7) / 4' },
  { type: 'step-heading', content: '4. Two answers.' },
  { type: 'formula', content: 'x = (5 + 7) / 4 = 12 / 4 = 3' },
  { type: 'formula', content: 'x = (5 − 7) / 4 = −2 / 4 = −½' },
  { type: 'text', content: 'So x = 3 or x = −½. Want me to quiz you on another quadratic?' },
];

type Phase = 'idle' | 'sending' | 'replying' | 'done';

export function AIPalDemo() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [question, setQuestion] = useState(SAMPLE_QUESTION);

  function send() {
    setPhase('sending');
    setTimeout(() => setPhase('replying'), 700);
  }

  function replay() {
    setPhase('idle');
    setQuestion(SAMPLE_QUESTION);
  }

  const sent = phase === 'sending' || phase === 'replying' || phase === 'done';

  return (
    <div aria-live="polite">
      <p className="flex items-center gap-2 text-sm font-bold text-[var(--color-pv-primary)]">
        <Bot size={17} aria-hidden="true" />
        Try AI Pal
      </p>

      <div className="mt-4 rounded-2xl border border-[var(--color-border)] bg-white p-4 md:p-5 shadow-[var(--shadow-sm)]">
        {/* Context chip row */}
        <div className="mb-4 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-[var(--color-pv-lavender)] px-3 py-1 text-[12px] font-semibold text-[var(--color-pv-primary)]">
            {SAMPLE_SUBJECT}
          </span>
          <span className="rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-[12px] font-semibold text-[var(--color-gray-600)]">
            AI Pal · study tutor
          </span>
        </div>

        {/* Transcript area */}
        <div className="mb-4 space-y-3 max-h-[300px] overflow-y-auto pr-2">
          {/* Student turn */}
          {sent && (
            <div className="flex justify-end">
              <div className="max-w-[82%] rounded-2xl bg-[var(--color-pv-primary)] px-4 py-3 text-sm text-white shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider opacity-80 mb-1">You</p>
                <p className="leading-relaxed">{question}</p>
              </div>
            </div>
          )}
          {phase === 'sending' && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm shadow-sm">
                <Bot size={14} className="shrink-0 text-[var(--color-pv-primary)]" aria-hidden="true" />
                <span className="flex h-4 w-4 rounded-full bg-[var(--color-pv-lavender)] animate-pulse" aria-hidden="true" />
                <span className="text-[var(--color-gray-500)] text-sm">AI Pal is thinking…</span>
              </div>
            </div>
          )}
          {phase === 'replying' || phase === 'done' ? (
            <div className="flex justify-start">
              <div className="max-w-[86%] rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Bot size={14} className="shrink-0 text-[var(--color-pv-primary)]" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-gray-600)]">AI Pal</p>
                </div>
                <div className="space-y-1.5 text-[14px] md:text-base leading-relaxed text-[var(--color-pv-ink)]">
                  {REPLY_STEPS.map((step, idx) => (
                    <React.Fragment key={idx}>
                      {step.type === 'step-heading' && (
                        <p className="font-semibold">{step.content}</p>
                      )}
                      {step.type === 'text' && (
                        <p>{step.content}</p>
                      )}
                      {step.type === 'formula' && (
                        <p className="font-mono bg-[var(--color-pv-lavender)] px-2 py-1 rounded text-sm">{step.content}</p>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {!sent ? (
          <>
            <p className="text-xs font-bold tracking-wider uppercase text-[var(--color-pv-primary)] mb-3">
              Ask about a topic or paste a question
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={500}
                placeholder="e.g. Explain photosynthesis, or solve a quadratic equation"
                aria-label="Your question to AI Pal"
                className="flex-1 min-w-0 rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-pv-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pv-primary)]"
              />
              <button
                type="button"
                disabled={!question.trim()}
                onClick={send}
                aria-label="Send question to AI Pal"
                className={cn(
                  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 whitespace-nowrap shrink-0',
                  'bg-[var(--color-pv-primary)] text-white hover:bg-[var(--color-pv-royal)] focus-visible:ring-[var(--color-pv-primary)] focus-visible:ring-offset-white',
                  !question.trim()
                    ? 'opacity-50 cursor-not-allowed'
                    : 'focus:bg-[var(--color-pv-royal)]',
                )}
              >
                Send
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </>
        ) : phase !== 'done' ? (
          <p className="text-sm text-[var(--color-gray-600)]">
            Read the explanation above, then choose a follow-up.
          </p>
        ) : null}

        {phase === 'done' ? (
          <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-teal-dark)]">
              <Check size={16} aria-hidden="true" />
              Demonstration complete
            </p>
            <p className="mt-2 text-sm text-[var(--color-gray-600)]">
              In the real app, replies are AI-generated — treat uncertain answers with care and check against
              your textbook or teacher. AI Pal needs internet; 5 messages a day on Free or complimentary access, 50 on paid Premium.
            </p>
          </div>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2.5">
          {sent && phase !== 'done' ? (
            <>
              <button
                type="button"
                onClick={() => sendPrompt('Quiz me')}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--color-pv-primary)] px-4 text-sm font-semibold text-[var(--color-pv-primary)] transition-colors hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)]"
              >
                Quiz me
              </button>
              <button
                type="button"
                onClick={() => sendPrompt('Explain further')}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--color-pv-primary)] px-4 text-sm font-semibold text-[var(--color-pv-primary)] transition-colors hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)]"
              >
                Explain further
              </button>
            </>
          ) : null}
          <button
            type="button"
            onClick={replay}
            className="inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[var(--color-gray-600)] transition-colors hover:bg-[var(--color-pv-lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-primary)]"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Replay demo
          </button>
        </div>
      </div>

      <p className="mt-4 text-[12px] text-center text-[var(--color-gray-500)]">
        Illustrative demonstration using a sample question. No live AI service is connected.
      </p>
    </div>
  );

  function sendPrompt(prompt: string) {
    setQuestion(prompt);
    send();
  }
}

export default AIPalDemo;