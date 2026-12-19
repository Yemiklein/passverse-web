// Original redesign and acceptance screenshots. The public copies preserve the source bytes.
export const MARKETING_SCREENSHOTS = {
  // Owner-confirmed original native dashboard, approved for public marketing use.
  'home-dashboard-light': { src: '/images/screenshots/home-dashboard-light.webp', width: 691, height: 1536, unoptimized: true },
  'home-dashboard-dark': { src: '/images/screenshots/home-dashboard-dark.webp', width: 691, height: 1536, unoptimized: true },
  'home-goal-light': { src: '/images/screenshots/home-goal-light.png', width: 780, height: 1688 },
  'home-goal-dark': { src: '/images/screenshots/home-goal-dark.png', width: 780, height: 1688 },
  'notebook-populated-light': { src: '/images/screenshots/notebook-populated-light.png', width: 780, height: 4690 },
  'ai-pal-ecology-light': { src: '/images/screenshots/ai-pal-ecology-light.png', width: 780, height: 1688 },
  'ai-pal-calculation-dark': { src: '/images/screenshots/ai-pal-calculation-dark.png', width: 780, height: 1688 },
  'offline-practice-light': { src: '/images/screenshots/offline-practice-light.png', width: 780, height: 2698 },
  'offline-reader-dark': { src: '/images/screenshots/offline-reader-dark.png', width: 780, height: 1688 },
  'daily-goal-light': { src: '/images/screenshots/daily-goal-light.png', width: 780, height: 1688 },
  'daily-goal-dark': { src: '/images/screenshots/daily-goal-dark.png', width: 780, height: 1688 },
  'mock-setup-light': { src: '/images/screenshots/mock-setup-light.png', width: 780, height: 1688 },
  'mock-setup-dark': { src: '/images/screenshots/mock-setup-dark.png', width: 780, height: 1688 },
  'planner-today-light': { src: '/images/screenshots/planner-today-light.png', width: 780, height: 2860 },
  'planner-week-dark': { src: '/images/screenshots/planner-week-dark.png', width: 780, height: 2114 },
  'adaptive-recommendation-light': { src: '/images/screenshots/adaptive-recommendation-light.png', width: 780, height: 2486 },
  'adaptive-recommendation-dark': { src: '/images/screenshots/adaptive-recommendation-dark.png', width: 780, height: 2486 },
  'revision-centre-light': { src: '/images/screenshots/revision-centre-light.png', width: 780, height: 4084 },
  'weekly-recap-light': { src: '/images/screenshots/weekly-recap-light.png', width: 780, height: 1688 },
  'learning-insights-dark': { src: '/images/screenshots/learning-insights-dark.png', width: 780, height: 2006 },
  'progress-overview-light': { src: '/images/screenshots/progress-overview-light.png', width: 780, height: 5740 },
  'groups-light': { src: '/images/screenshots/groups-light.png', width: 640, height: 2282 },
  'practice-selection-light': { src: '/images/screenshots/practice-selection-light.png', width: 780, height: 1688 },
  'practice-selection-dark': { src: '/images/screenshots/practice-selection-dark.png', width: 780, height: 1688 },
  'premium-announcement-dark': { src: '/images/screenshots/premium-announcement-dark.png', width: 780, height: 1688 },
  'flashcard-review-light': { src: '/images/screenshots/flashcard-review-light.png', width: 780, height: 1688 },
  'notebook-summary-light': { src: '/images/screenshots/notebook-summary-light.png', width: 780, height: 1688 },
} as const;

export type MarketingScreenshot = keyof typeof MARKETING_SCREENSHOTS;
