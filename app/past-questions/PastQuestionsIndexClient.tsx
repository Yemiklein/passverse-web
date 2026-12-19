'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen } from 'lucide-react';
import { getExamPresentation } from '@/lib/premiumPresentation';
import { MARKETING_ILLUSTRATIONS } from '@/lib/marketingIllustrations';
import { motion } from 'framer-motion';
import type { ExamMeta, SubjectMeta } from '@/lib/pastQuestions';
import { cn } from '@/lib/utils';

interface Props {
  exams: ExamMeta[];
  subjects: SubjectMeta[];
}

const examColorStyles: Record<string, { card: string; activeCard: string; badge: string; heading: string }> = {
  blue: {
    card:       'border-[var(--color-gray-100)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]',
    activeCard: 'bg-[var(--color-primary)] border-[var(--color-primary)] text-white',
    badge:      'bg-[var(--color-primary-light)] text-[var(--color-primary-dark)]',
    heading:    'text-[var(--color-primary)]',
  },
  teal: {
    card:       'border-[var(--color-gray-100)] hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]',
    activeCard: 'bg-[var(--color-teal)] border-[var(--color-teal)] text-white',
    badge:      'bg-[var(--color-teal-light)] text-[var(--color-teal-dark)]',
    heading:    'text-[var(--color-teal)]',
  },
  amber: {
    card:       'border-[var(--color-gray-100)] hover:border-[var(--color-amber)] hover:text-[var(--color-amber)]',
    activeCard: 'bg-[var(--color-amber)] border-[var(--color-amber)] text-white',
    badge:      'bg-[var(--color-amber-light)] text-[var(--color-amber-dark)]',
    heading:    'text-[var(--color-amber)]',
  },
  coral: {
    card:       'border-[var(--color-gray-100)] hover:border-[var(--color-coral)] hover:text-[var(--color-coral)]',
    activeCard: 'bg-[var(--color-coral)] border-[var(--color-coral)] text-white',
    badge:      'bg-[var(--color-coral-light)] text-[var(--color-coral-dark)]',
    heading:    'text-[var(--color-coral)]',
  },
  purple: {
    card:       'border-[var(--color-gray-100)] hover:border-purple-500 hover:text-purple-600',
    activeCard: 'bg-purple-600 border-purple-600 text-white',
    badge:      'bg-purple-100 text-purple-800',
    heading:    'text-purple-600',
  },
};

export function PastQuestionsIndexClient({ exams, subjects }: Props) {
  const [activeExam, setActiveExam] = useState<string>(exams[0].key);

  function scrollToExam(key: string) {
    setActiveExam(key);
    const el = document.getElementById(`exam-${key}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="pv-route-section mx-auto max-w-7xl">

      {/* Exam selector */}
      <div className="mb-14">
        <h2 className="pv-route-heading text-[var(--color-pv-stage-navy)] mb-6 text-center">
          Choose Your Exam
        </h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {exams.map((exam) => {
            const presentation = getExamPresentation(exam.key);
            const isActive = activeExam === exam.key;
            return (
              <button
                key={exam.key}
                onClick={() => scrollToExam(exam.key)}
                aria-pressed={isActive}
                data-pv-palette={presentation?.palette}
                aria-label={`Show ${exam.label} subjects`}
                className={cn(
                  'flex min-w-[130px] flex-col items-center gap-2 rounded-2xl border-2 px-5 py-4 text-center font-semibold transition-shadow focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-pv-stage-royal)]',
                  presentation ? 'bg-[var(--card-tint)]' : 'bg-slate-50',
                  isActive ? 'border-[var(--color-pv-stage-royal)] shadow-[var(--shadow-elevated-2)]' : 'border-transparent hover:shadow-md',
                )}
              >
                <span className="grid size-16 place-items-center">{presentation ? <Image {...MARKETING_ILLUSTRATIONS[presentation.illustration]} alt="" sizes="64px" className="h-auto w-16" /> : <BookOpen size={32} aria-hidden="true" className="text-slate-500" />}</span>
                <div>
                  <p className="font-bold text-sm">{exam.label}</p>
                  <p className="text-xs text-[#475574]">
                    {exam.appPracticePlanned ? 'App practice coming soon' : exam.totalQuestions !== null ? `${exam.totalQuestions.toLocaleString()} questions` : 'Browse resources'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subjects section per exam */}
      <div className="space-y-16">
        {exams.map((exam) => {
          const styles = examColorStyles[exam.color] ?? examColorStyles.blue;
          const examSubjects = subjects.filter((s) => s.examTypes.includes(exam.key as import('@/lib/pastQuestions').ExamType));

          return (
            <section
              key={exam.key}
              id={`exam-${exam.key}`}
              aria-labelledby={`heading-${exam.key}`}
            >
              {/* Section header */}
              <div className="pv-page-masthead flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
                <span className="text-3xl" aria-hidden="true">{exam.icon}</span>
                <div>
                  <h2
                    id={`heading-${exam.key}`}
                    className="text-2xl font-extrabold tracking-tight text-[var(--color-pv-stage-navy)]"
                  >
                    {exam.label} Past Questions
                  </h2>
                  <p className="text-sm text-[#475574] mt-0.5">
                    {exam.fullName} · {exam.yearRange}{exam.totalQuestions !== null && ` · ${exam.totalQuestions.toLocaleString()} questions`}
                  </p>
                </div>
              </div>

              {/* Subject grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {examSubjects.map((subject, i) => (
                  <motion.div
                    key={subject.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4, ease: 'easeOut', delay: i * 0.04 }}
                  >
                    <Link
                      href={`/past-questions/${exam.key}/${subject.key}`}
                      className={cn(
                        'flex min-h-[76px] items-center gap-2 p-3 rounded-xl border bg-white sm:gap-3 sm:p-4',
                        'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group',
                        styles.card,
                      )}
                    >
                      <span className="text-xl flex-shrink-0" aria-hidden="true">{subject.icon}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--color-gray-900)] group-hover:text-inherit leading-snug break-words">
                          {subject.label}
                        </p>
                        <p className="text-xs text-[var(--color-gray-400)] mt-0.5">View questions →</p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 rounded-[var(--radius-pv-feature)] bg-[linear-gradient(120deg,#101e52,#173ba8)] p-8 text-white text-center">
        <p className="text-3xl mb-3" aria-hidden="true">📱</p>
        <h2 className="text-2xl font-extrabold mb-2">
          Practise with PassVerse
        </h2>
        <p className="text-blue-100 mb-6 max-w-xl mx-auto">
          Read built-in explanations, track your saved progress and study offline. Free to download.
        </p>
        <a
          href="/download"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-[var(--color-primary)] hover:opacity-90 transition-opacity"
        >
          Download PassVerse Free →
        </a>
      </div>
    </div>
  );
}
