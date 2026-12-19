'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, CheckCircle, ArrowLeft, Share2, BookOpen, Smartphone } from 'lucide-react';
import { UNIVERSITIES, type University } from '@/data/cutoffs';
import { cn } from '@/lib/utils';
import { PREDICTION_DISCLAIMER } from '@/lib/catalogue';

// ── Subject list ──────────────────────────────────────────────────────────────

const SUBJECTS = [
  { value: 'english',       label: 'English Language',            compulsory: true },
  { value: 'mathematics',   label: 'Mathematics' },
  { value: 'biology',       label: 'Biology' },
  { value: 'physics',       label: 'Physics' },
  { value: 'chemistry',     label: 'Chemistry' },
  { value: 'commerce',      label: 'Commerce' },
  { value: 'accounting',    label: 'Accounting' },
  { value: 'economics',     label: 'Economics' },
  { value: 'government',    label: 'Government' },
  { value: 'geography',     label: 'Geography' },
  { value: 'literature',    label: 'Literature in English' },
  { value: 'crk',           label: 'Christian Religious Knowledge' },
  { value: 'irk',           label: 'Islamic Religious Knowledge' },
  { value: 'history',       label: 'History' },
  { value: 'civiledu',      label: 'Civic Education' },
  { value: 'currentaffairs', label: 'Current Affairs' },
];

// ── Types ─────────────────────────────────────────────────────────────────────

interface SubjectEntry {
  subject: string;
  score: string;
}

interface PredictionResult {
  predicted: number;
  lower: number;
  upper: number;
  rating: Rating;
  subjects: { label: string; score: number }[];
  universities: University[];
}

// ── Rating logic ──────────────────────────────────────────────────────────────

interface Rating {
  label: string;
  emoji: string;
  color: string;
  borderColor: string;
}

function getRating(score: number): Rating {
  if (score >= 300) return { label: 'Excellent',          emoji: '🏆', color: 'text-blue-700', borderColor: 'border-[#4169E1]' };
  if (score >= 250) return { label: 'Very Good',          emoji: '🌟', color: 'text-emerald-700', borderColor: 'border-[#1D9E75]' };
  if (score >= 200) return { label: 'Good',               emoji: '👍', color: 'text-amber-800', borderColor: 'border-[#f5a623]' };
  if (score >= 150) return { label: 'Fair',               emoji: '⚠️', color: 'text-amber-800', borderColor: 'border-[#f59e0b]' };
  return               { label: 'Needs Improvement',   emoji: '📚', color: 'text-red-700', borderColor: 'border-[#e94560]' };
}

// ── Score bar colour ──────────────────────────────────────────────────────────

function barColor(pct: number): string {
  if (pct < 40) return 'bg-[#e94560]';
  if (pct < 60) return 'bg-[#f5a623]';
  return 'bg-[#1D9E75]';
}

// ── Count-up hook ─────────────────────────────────────────────────────────────

function useCountUp(target: number, duration = 1500): number {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current); };
  }, [target, duration]);

  return value;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="mt-1.5 h-1.5 rounded-full bg-[#e2e9f7] overflow-hidden">
      <motion.div
        className={cn('h-full rounded-full', barColor(score))}
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
    </div>
  );
}

function SubjectRow({
  index,
  entry,
  usedSubjects,
  onChange,
}: {
  index: number;
  entry: SubjectEntry;
  usedSubjects: Set<string>;
  onChange: (field: 'subject' | 'score', value: string) => void;
}) {
  const isLocked = index === 0;
  const scoreNum = Number(entry.score);
  const validScore = entry.score.trim() !== "" && Number.isInteger(scoreNum) && scoreNum >= 0 && scoreNum <= 100;

  return (
    <div className="space-y-2 rounded-xl border border-[#dfe7f8] bg-[#f7f9ff] p-3 sm:p-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:gap-3">
        <label htmlFor={`predictor-subject-${index}`} className="col-span-2 text-xs font-semibold text-slate-700">Subject {index + 1}{isLocked ? " · compulsory" : ""}</label>

        {/* Subject select */}
        <div className="relative flex-1">
          <select
            id={`predictor-subject-${index}`}
            value={entry.subject}
            onChange={e => onChange('subject', e.target.value)}
            disabled={isLocked}
            className={cn(
              'min-h-12 w-full appearance-none rounded-xl px-3 py-2.5 text-sm font-medium text-slate-900 pr-8',
              'bg-white border border-[#647fa9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors',
              isLocked && 'bg-slate-100 text-slate-700 cursor-not-allowed',
            )}
          >
            {SUBJECTS.map(s => (
              <option
                key={s.value}
                value={s.value}
                disabled={s.value !== entry.subject && usedSubjects.has(s.value)}
              >
                {s.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" size={14} />
        </div>

        {/* Score input */}
        <div className="flex items-center gap-2 shrink-0">
          <input
            type="number"
            aria-label={`Subject ${index + 1} practice score out of 100`}
            aria-invalid={!!entry.score && !validScore}
            inputMode="numeric"
            step={1}
            min={0}
            max={100}
            value={entry.score}
            onChange={e => onChange('score', e.target.value)}
            placeholder="0"
            className={cn(
              'min-h-12 w-[4.5rem] rounded-xl px-2 py-2.5 text-base text-right font-semibold text-slate-900 tabular-nums',
              'bg-white border border-[#647fa9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors',
              entry.score && !validScore && 'border-[#e94560]',
            )}
          />
          <span className="text-xs text-slate-700">/100</span>
        </div>
      </div>

      {/* Progress bar */}
      {entry.score && !validScore ? <p className="text-xs font-semibold text-red-700">Enter a whole number from 0 to 100.</p> : validScore && <ScoreBar score={scoreNum} />}
    </div>
  );
}

// ── University grouped result ─────────────────────────────────────────────────

function UniversityGroup({
  label,
  universities,
  predicted,
}: {
  label: string;
  universities: University[];
  predicted: number;
}) {
  if (universities.length === 0) return null;
  return (
    <div>
      <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-2 flex items-center gap-2">
        <span className="flex-1 h-px bg-[#1e3a5f]" />
        {label}
        <span className="flex-1 h-px bg-[#1e3a5f]" />
      </h4>
      <div className="space-y-1.5">
        {universities.map(u => {
          const isHighlighted = predicted >= 200 && u.generalCutoff >= 200;
          return (
            <div
              key={u.id}
              className={cn(
                'flex flex-wrap items-center gap-2 px-3 py-3 rounded-xl border text-sm',
                isHighlighted
                  ? 'bg-blue-50 border-blue-200'
                  : 'bg-white border-[#dfe7f8]',
              )}
            >
              <CheckCircle size={14} className="text-emerald-700 shrink-0" />
              <span className="font-semibold text-slate-900 flex-1">{u.shortName}</span>
              <span className="hidden sm:inline text-slate-600 text-xs">{u.name.length > 28 ? u.name.slice(0, 28) + '…' : u.name}</span>
              <span className="text-slate-700 text-xs tabular-nums ml-auto">Cut-off: {u.generalCutoff}</span>
              <Link
                href={`/cut-off/${u.id}`}
                className="text-blue-700 hover:underline text-xs shrink-0 ml-2"
              >
                View →
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

const INITIAL_ENTRIES: SubjectEntry[] = [
  { subject: 'english',     score: '' },
  { subject: 'mathematics', score: '' },
  { subject: 'biology',     score: '' },
  { subject: 'chemistry',   score: '' },
];

export function ScorePredictor() {
  const [entries, setEntries]     = useState<SubjectEntry[]>(INITIAL_ENTRIES);
  const reducedMotion = useReducedMotion();
  const [phase, setPhase]         = useState<'input' | 'loading' | 'result'>('input');
  const [result, setResult]       = useState<PredictionResult | null>(null);
  const [toast, setToast]         = useState<string | null>(null);
  const [howOpen, setHowOpen]     = useState(false);
  const predictionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (predictionTimer.current) clearTimeout(predictionTimer.current); }, []);

  // Derived
  const usedSubjects = new Set(entries.map(e => e.subject));
  const allFilled = entries.every(e => {
    const n = Number(e.score);
    return e.score.trim() !== "" && Number.isInteger(n) && n >= 0 && n <= 100;
  });

  function updateEntry(index: number, field: 'subject' | 'score', value: string) {
    setEntries(prev => prev.map((e, i) => i === index ? { ...e, [field]: value } : e));
  }

  function predict() {
    if (!allFilled) return;
    setPhase('loading');

    predictionTimer.current = setTimeout(() => {
      const scores = entries.map(e => Number(e.score));
      const predicted = scores.reduce((a, b) => a + b, 0);
      const lower = Math.round(predicted * 0.9);
      const upper = Math.min(Math.round(predicted * 1.1), 400);

      const matched = UNIVERSITIES
        .filter(u => u.generalCutoff <= predicted)
        .sort((a, b) => b.generalCutoff - a.generalCutoff)
        .slice(0, 10);

      setResult({
        predicted,
        lower,
        upper,
        rating: getRating(predicted),
        subjects: entries.map((e, i) => ({
          label: SUBJECTS.find(s => s.value === e.subject)?.label ?? e.subject,
          score: scores[i],
        })),
        universities: matched,
      });
      setPhase('result');
    }, 800);
  }

  async function share() {
    if (!result) return;
    const text = `My practice-based estimate is ${result.predicted}/400 on PassVerse JAMB Score Predictor. ${result.rating.emoji}\nThat puts me in the ${result.rating.label} range.\nTry it yourself: passverse.com.ng/score-predictor`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try { await navigator.share({ text }); return; } catch { /* fell through */ }
    }
    try {
      await navigator.clipboard.writeText(text);
      setToast('Copied to clipboard!');
      setTimeout(() => setToast(null), 2000);
    } catch {
      setToast('Copy failed');
      setTimeout(() => setToast(null), 2000);
    }
  }

  const federalUnis  = result?.universities.filter(u => u.type === 'federal')  ?? [];
  const stateUnis    = result?.universities.filter(u => u.type === 'state')    ?? [];
  const privateUnis  = result?.universities.filter(u => u.type === 'private')  ?? [];

  // Next tier gap
  const nextTier = result
    ? UNIVERSITIES
        .filter(u => u.generalCutoff > result.predicted)
        .sort((a, b) => a.generalCutoff - b.generalCutoff)[0]
    : null;

  return (
    <div className="mx-auto max-w-3xl">

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            role="status" className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#087e40] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">

        {/* ── Phase: Input ── */}
        {(phase === 'input' || phase === 'loading') && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* How it works accordion */}
            <div className="pv-route-surface mb-6 overflow-hidden">
              <button
                onClick={() => setHowOpen(v => !v)}
                aria-expanded={howOpen}
                aria-controls="predictor-how"
                className="flex min-h-12 w-full items-center justify-between px-5 py-4 text-sm font-semibold text-slate-900 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-700 transition-colors"
              >
                <span>How does the predictor work?</span>
                <ChevronDown
                  size={16}
                  className={cn('text-slate-600 transition-transform duration-200', howOpen && 'rotate-180')}
                />
              </button>
              <AnimatePresence>
                {howOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                    id="predictor-how"
                  >
                    <div className="px-5 pb-5 grid gap-4 sm:grid-cols-3 text-center">
                      {[
                        { icon: '📝', step: '1. Enter Scores', desc: 'Input your practice percentage for each subject' },
                        { icon: '🔮', step: '2. Get Prediction', desc: 'We calculate your estimated JAMB total ±10% variance' },
                        { icon: '🎓', step: '3. See Universities', desc: 'Compare published general cut-off marks' },
                      ].map(item => (
                        <div key={item.step} className="space-y-1.5">
                          <p className="text-2xl" aria-hidden="true">{item.icon}</p>
                          <p className="text-xs font-semibold text-slate-900">{item.step}</p>
                          <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input card */}
            <form className="pv-route-surface p-4 sm:p-7 md:p-8" onSubmit={event => { event.preventDefault(); predict(); }}>
              <p className="text-base text-slate-700 mb-6">
                Select your 4 JAMB subjects and enter your practice score (0–100) for each:
              </p>

              <div className="space-y-5">
                {entries.map((entry, i) => (
                  <SubjectRow
                    key={i}
                    index={i}
                    entry={entry}
                    usedSubjects={usedSubjects}
                    onChange={(field, value) => updateEntry(i, field, value)}
                  />
                ))}
              </div>

              <p className="mt-5 text-sm text-slate-700">
                English Language is compulsory. Enter a whole-number practice percentage for each of your four subjects.
              </p>

              <button
                type="submit"
                disabled={!allFilled || phase === 'loading'}
                className={cn(
                  'mt-6 w-full rounded-xl py-4 font-semibold transition-all duration-200 flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700',
                  allFilled && phase !== 'loading'
                    ? 'bg-[#173ba8] hover:bg-[#102b80] text-white cursor-pointer shadow-lg hover:shadow-[#4169E1]/30'
                    : 'bg-slate-200 cursor-not-allowed text-slate-600',
                )}
              >
                {phase === 'loading' ? (
                  <>
                    <motion.span
                      animate={reducedMotion ? undefined : { rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Predicting...
                  </>
                ) : (
                  'Calculate estimated score →'
                )}
              </button>
            </form>
          </motion.div>
        )}

        {/* ── Phase: Results ── */}
        {phase === 'result' && result && (
          <ResultView
            result={result}
            federalUnis={federalUnis}
            stateUnis={stateUnis}
            privateUnis={privateUnis}
            nextTier={nextTier}
            onEdit={() => { setPhase('input'); setResult(null); }}
            onShare={share}
          />
        )}

      </AnimatePresence>
    </div>
  );
}

// ── Result view (separate to keep ScorePredictor readable) ────────────────────

function ResultView({
  result,
  federalUnis,
  stateUnis,
  privateUnis,
  nextTier,
  onEdit,
  onShare,
}: {
  result: PredictionResult;
  federalUnis: University[];
  stateUnis: University[];
  privateUnis: University[];
  nextTier: University | null;
  onEdit: () => void;
  onShare: () => void;
}) {
  const reduced = useReducedMotion();
  const displayed = useCountUp(result.predicted, reduced ? 1 : 1500);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { resultHeading.current?.focus(); }, []);
  const hasAny = federalUnis.length + stateUnis.length + privateUnis.length > 0;

  return (
    <motion.div
      key="result"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Back + share row */}
      <div className="flex items-center justify-between">
        <button
          onClick={onEdit}
          className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-700 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft size={16} />
          Edit Scores
        </button>
        <button
          onClick={onShare}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-700 transition-colors"
        >
          <Share2 size={14} />
          Share My Result
        </button>
      </div>

      {/* Score card */}
      <div className={cn(
        'rounded-2xl border-2 bg-white p-8 text-center',
        result.rating.borderColor,
      )}>
        <h2 ref={resultHeading} tabIndex={-1} className="text-sm text-slate-600 uppercase tracking-widest font-semibold mb-4">
          Your estimated JAMB score
        </h2>
        <p aria-label={`${result.predicted} out of 400`} className="text-6xl sm:text-7xl font-black text-slate-900 tabular-nums mb-1">
          {displayed}
          <span className="text-3xl font-semibold text-slate-600"> / 400</span>
        </p>
        <p className={cn('text-2xl font-bold mt-2', result.rating.color)}>
          {result.rating.label} {result.rating.emoji}
        </p>
        <p className="text-slate-600 text-sm mt-2">
          Illustrative ±10% range: <span className="font-semibold text-slate-900">{result.lower} – {result.upper}</span>
        </p>
      </div>

      {/* Subject breakdown */}
      <div className="rounded-2xl border border-[#dfe7f8] bg-white p-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Subject Breakdown</h3>
        <div className="space-y-4">
          {result.subjects.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.07, ease: 'easeOut' }}
            >
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-slate-700 font-medium">{s.label}</span>
                <span className="text-slate-900 font-bold tabular-nums">{s.score}/100</span>
              </div>
              <div className="h-2 rounded-full bg-[#e2e9f7] overflow-hidden">
                <motion.div
                  className={cn('h-full rounded-full', barColor(s.score))}
                  initial={{ width: 0 }}
                  animate={{ width: `${s.score}%` }}
                  transition={{ duration: 0.6, delay: i * 0.07 + 0.2, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* University matches */}
      <div className="rounded-2xl border border-[#dfe7f8] bg-white p-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-1">
          Universities with general cut-offs at or below your estimate
        </h3>
        <p className="text-xs text-slate-600 mb-5">Reference marks only. Admission depends on course, institution and other requirements.</p>

        {hasAny ? (
          <div className="space-y-5">
            <UniversityGroup label="Federal Universities" universities={federalUnis} predicted={result.predicted} />
            <UniversityGroup label="State Universities"   universities={stateUnis}   predicted={result.predicted} />
            <UniversityGroup label="Private Universities" universities={privateUnis} predicted={result.predicted} />
          </div>
        ) : (
          <div className="text-center py-6">
            <p className="text-2xl mb-2">📚</p>
            <p className="text-slate-700 font-semibold mb-1">Keep pushing!</p>
            <p className="text-slate-600 text-sm">
              Your estimate is below the available general reference cut-offs. Keep practising and check each institution’s published requirements.
            </p>
          </div>
        )}

        {/* Gap hint */}
        {nextTier && (
          <div className="mt-4 rounded-lg border border-amber-700/40 bg-amber-50 px-4 py-3 flex gap-2.5">
            <span className="text-amber-700 shrink-0">⚠️</span>
            <p className="text-amber-900 text-xs leading-relaxed">
              You need <span className="font-bold">{nextTier.generalCutoff - result.predicted} more marks</span> to reach the general reference cut-off for{' '}
              <span className="font-bold">{nextTier.shortName}</span> (cut-off: {nextTier.generalCutoff}).
            </p>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="rounded-2xl bg-gradient-to-br from-[#101e52] to-[#173ba8] border border-[#dfe7f8] p-6 text-center">
        <p className="text-lg font-bold text-white mb-1">Want to improve your score?</p>
        <p className="text-blue-100 text-sm mb-5">
          Practise past questions in CBT mode on PassVerse
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/practice"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#173ba8] hover:bg-[#102b80] text-white font-semibold px-6 py-3 transition-colors"
          >
            <BookOpen size={16} />
            Practice Now
          </Link>
          <a
            href="/download"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dfe7f8] bg-white hover:border-[#4169E1] text-slate-800 hover:bg-blue-50 font-semibold px-6 py-3 transition-all"
          >
            <Smartphone size={16} />
            Download the App
          </a>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-slate-600 text-center leading-relaxed px-4">
        {PREDICTION_DISCLAIMER} Actual admission depends on the institution and course requirements.
      </p>
    </motion.div>
  );
}
