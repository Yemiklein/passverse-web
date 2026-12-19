import type { MarketingIllustration } from './marketingIllustrations';

export type FeaturePalette = 'violet' | 'amber' | 'electric' | 'mint' | 'cyan' | 'peach' | 'blue' | 'teal';

type Presentation = { palette: FeaturePalette; illustration: MarketingIllustration; reverse?: boolean };

/** One visual identity for each catalogue capability, shared across route templates. */
const presentations: Record<string, Presentation> = {
  'personalised-revision': { palette: 'violet', illustration: 'target' },
  'mistake-notebook': { palette: 'amber', illustration: 'paper', reverse: true },
  'ai-pal': { palette: 'electric', illustration: 'aiPal' },
  'offline-learning': { palette: 'mint', illustration: 'books' },
  'study-planner': { palette: 'cyan', illustration: 'clipboard', reverse: true },
  'daily-question-goal': { palette: 'peach', illustration: 'streak' },
  'progress-analytics': { palette: 'teal', illustration: 'progress', reverse: true },
  'mock-exams': { palette: 'blue', illustration: 'clipboard' },
  'past-question-practice': { palette: 'blue', illustration: 'books' },
  'study-groups': { palette: 'cyan', illustration: 'booksShield' },
  'flashcards': { palette: 'violet', illustration: 'paper' },
  'revision-centre': { palette: 'violet', illustration: 'books' },
  'streaks-xp': { palette: 'peach', illustration: 'streak' },
  'jamb-novel': { palette: 'amber', illustration: 'books' },
  'app-experience': { palette: 'blue', illustration: 'booksShield' },
};

export function getFeaturePresentation(key: string): Presentation {
  return presentations[key] ?? { palette: 'blue', illustration: 'booksShield' };
}

const examPresentations: Record<string, Presentation> = {
  jamb: { palette: 'blue', illustration: 'books' },
  waec: { palette: 'amber', illustration: 'paper' },
  gce: { palette: 'violet', illustration: 'paper' },
  'post-utme': { palette: 'mint', illustration: 'booksShield' },
};

export function getExamPresentation(key: string): Presentation | undefined {
  return examPresentations[key];
}
