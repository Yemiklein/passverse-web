// Original PassVerse production illustrations. New copies preserve the asset bytes;
// the existing optimized website orb and books/shield are reused.
export const MARKETING_ILLUSTRATIONS = {
  target: { src: '/images/illustrations/practice-target.png', width: 256, height: 247 },
  paper: { src: '/images/illustrations/waec-paper.png', width: 256, height: 254 },
  books: { src: '/images/illustrations/jamb-books.png', width: 256, height: 250 },
  clipboard: { src: '/images/illustrations/mock-clipboard.png', width: 256, height: 253 },
  streak: { src: '/images/illustrations/streak-flame.png', width: 248, height: 256 },
  progress: { src: '/images/illustrations/progress-chart.png', width: 256, height: 251 },
  aiPal: { src: '/images/ai-pal-orb.png', width: 252, height: 256 },
  booksShield: { src: '/images/hero-books-shield.png', width: 320, height: 309 },
} as const;

export type MarketingIllustration = keyof typeof MARKETING_ILLUSTRATIONS;
