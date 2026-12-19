'use client';

import { useEffect, useState } from 'react';

const questions = [
  { text: 'What is 15% of 200?', options: ['15', '20', '30', '45'], correct: 2 },
  { text: 'Which number is a prime number?', options: ['9', '13', '21', '25'], correct: 1 },
  { text: 'Solve 3x + 2 = 17.', options: ['3', '5', '7', '9'], correct: 1 },
];

export function MockExamDemo() {
  const [started, setStarted] = useState(false);
  const [remaining, setRemaining] = useState(60);
  const [submitted, setSubmitted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const finished = submitted || (started && remaining === 0);
  const question = questions[questionIndex];
  const score = questions.filter((q, index) => answers[index] === q.correct).length;

  useEffect(() => {
    if (!started || finished) return;
    const timer = window.setInterval(() => setRemaining((seconds) => Math.max(0, seconds - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [started, finished]);

  function reset() {
    setStarted(true);
    setRemaining(60);
    setSubmitted(false);
    setQuestionIndex(0);
    setAnswers({});
  }

  const buttonClass = 'min-h-11 rounded-xl bg-[var(--color-pv-primary)] px-4 py-2 font-semibold text-white focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500';
  if (!started || finished) {
    return (
      <div className="space-y-4 text-center">
        <p className="pv-h3 font-bold">{finished ? `You answered ${score} of ${questions.length} correctly.` : 'Try a one-minute practice mock'}</p>
        <p className="text-sm text-[var(--color-gray-600)]">{finished ? 'In the app, your results appear after submission. Finish online to save progress.' : 'Three sample questions. No answer feedback until you submit.'}</p>
        <button type="button" className={buttonClass} onClick={reset}>{finished ? 'Try again' : 'Start demo'}</button>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 text-sm font-semibold"><span>Question {questionIndex + 1} of {questions.length}</span><span className="rounded-lg bg-blue-50 px-3 py-2 tabular-nums" aria-label="Time remaining">{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}</span></div>
      <fieldset className="space-y-2">
        <legend className="mb-3 text-lg font-bold">{question.text}</legend>
        {question.options.map((option, index) => <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border p-3 has-checked:border-blue-600 has-checked:bg-blue-50"><input type="radio" name={`mock-${questionIndex}`} checked={answers[questionIndex] === index} disabled={answers[questionIndex] !== undefined} onChange={() => setAnswers((current) => ({ ...current, [questionIndex]: index }))} />{option}</label>)}
      </fieldset>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <nav aria-label="Question navigator" className="flex gap-2">{questions.map((_, index) => <button key={index} type="button" aria-current={index === questionIndex ? 'step' : undefined} onClick={() => setQuestionIndex(index)} className={`min-h-11 min-w-11 rounded-lg border font-semibold ${index === questionIndex ? 'border-blue-700 ring-2 ring-blue-500' : ''} ${answers[index] !== undefined ? 'bg-blue-100' : 'bg-white'}`}>{index + 1}</button>)}</nav>
        <button type="button" className={buttonClass} onClick={() => setSubmitted(true)}>Submit demo</button>
      </div>
    </div>
  );
}
