/**
 * PassVerse — Centralized Product Catalogue (M2.1, FEATURE_MARKETING_PLAN §12)
 * ==========================================================================
 * Single source of truth for every number, label and availability claim the
 * marketing site renders. Nothing else should hardcode question counts,
 * exam coverage, subjects or years.
 *
 * Verified-facts basis: PRODUCT_FEATURE_INVENTORY.md (Phase 2.0 audit of app
 * v1.1.1, branch release/1.1.1). Production database was NOT queried for
 * this milestone, so every verified count / verified year list below is
 * `null` until a read-only verification run (or an SDash import) supplies a
 * real value + date. Display helpers in this module render a number ONLY
 * when it is verified — new surfaces (components/features/*, /features)
 * must use those helpers, never the deprecated legacy bridge at the bottom.
 *
 * Two availability axes are deliberately separate:
 *  - `mobilePractice`  — can a student practise this in the Android app today?
 *  - `websiteResource` — is material published on this website?
 * They flip independently (e.g. original NECO study guides could ship on the
 * website before NECO practice ships in the app via SDash).
 */

/* ── Types ──────────────────────────────────────────────────────────────── */

export type ExamKey = 'jamb' | 'waec' | 'gce' | 'neco' | 'post-utme';

/** Mobile-app practice availability for an exam. */
export type MobilePracticeAvailability =
  | 'available' // practiseable in the app today
  | 'alias-available' // practiseable today, but served from another exam's rows (GCE ← WAEC)
  | 'planned'; // not in the app yet (NECO, via SDash)

/** Website free-resource availability for an exam (independent of the app). */
export type WebsiteResourceAvailability = 'available' | 'planned';

export interface ExamCoverage {
  key: ExamKey;
  label: string;
  fullName: string;

  /* Mobile application practice (axis 1) */
  mobilePractice: {
    availability: MobilePracticeAvailability;
    /** Human-readable qualification, e.g. the GCE alias note. */
    note?: string;
    /**
     * Years the app code allows for this exam (individual years, gaps
     * preserved). `[]` + `yearMode: 'packs'` for POST-UTME, whose packs are
     * year-less university packs. `null` while planned.
     */
    eligibleYears: number[] | null;
    yearMode: 'years' | 'packs';
    /**
     * Individually DB-verified years. `null` = not yet verified per year —
     * never present `eligibleYears` as verified availability.
     */
    verifiedYears: number[] | null;
    /** Subject keys known for this exam; `null` = pack-specific, not yet published. */
    subjectKeys: string[] | null;
  };

  /* Website resources (axis 2) — flips independently of mobile practice */
  websiteResource: {
    availability: WebsiteResourceAvailability;
    note?: string;
  };

  /**
   * Unique database questions, before aliasing. `null` = unverified — the
   * site must not render a number for this exam until SDash/DB verification
   * sets `questionCount` + `lastVerifiedAt` together.
   */
  questionCount: number | null;
  lastVerifiedAt: string | null; // ISO date, set in the same commit as a real count
  countSource: 'database-count' | 'sdash' | null;

  /** Alias relationship: GCE is served from WAEC rows today (inventory F01/B10). */
  aliasOf?: ExamKey;
  /**
   * Questions *accessible through* this exam (for an alias exam this mirrors
   * the source exam). Never added into unique totals — see helpers below.
   */
  accessibleQuestionCount: number | null;

  entitlementNote: string; // durable Free/Premium rule (campaign handled separately)
  internetRequirement: string;
  offlineRequirement: string;

  /* Extensible fields for future content (populated as milestones land) */
  diagramAvailability: 'text-only' | 'partial' | 'available' | 'planned' | null;
  explanationCoverage: string;
  contentSources: string[];
  redistributionPermission: 'not-cleared' | 'cleared' | 'in-app-only';
}

/* ── Helpers for year lists (individual years, gaps preserved) ─────────── */

function yearRange(from: number, to: number): number[] {
  const years: number[] = [];
  for (let y = from; y <= to; y += 1) years.push(y);
  return years;
}

/* ── Subjects ─────────────────────────────────────────────────────────────
 * App catalogue holds 17 subjects (inventory §0.7, incl. `insurance`);
 * the legacy website list held 16 (incl. `currentaffairs`). The master
 * list below is their union so both axes can be expressed; per-exam
 * `subjectKeys` say which subjects each exam actually carries.
 * `coverageBasis` records where each row came from — do not treat the
 * legacy website mapping as DB-verified per-exam coverage.
 */
export interface CatalogueSubject {
  key: string;
  label: string;
  coverageBasis: 'app-catalogue' | 'legacy-website';
}

export const CATALOGUE_SUBJECTS: CatalogueSubject[] = [
  { key: 'english', label: 'English Language', coverageBasis: 'app-catalogue' },
  { key: 'mathematics', label: 'Mathematics', coverageBasis: 'app-catalogue' },
  { key: 'biology', label: 'Biology', coverageBasis: 'app-catalogue' },
  { key: 'physics', label: 'Physics', coverageBasis: 'app-catalogue' },
  { key: 'chemistry', label: 'Chemistry', coverageBasis: 'app-catalogue' },
  { key: 'economics', label: 'Economics', coverageBasis: 'app-catalogue' },
  { key: 'government', label: 'Government', coverageBasis: 'app-catalogue' },
  { key: 'commerce', label: 'Commerce', coverageBasis: 'app-catalogue' },
  { key: 'accounting', label: 'Accounting', coverageBasis: 'app-catalogue' },
  { key: 'geography', label: 'Geography', coverageBasis: 'app-catalogue' },
  { key: 'literature', label: 'Literature in English', coverageBasis: 'app-catalogue' },
  { key: 'crk', label: 'Christian Religious Knowledge', coverageBasis: 'app-catalogue' },
  { key: 'irk', label: 'Islamic Religious Knowledge', coverageBasis: 'app-catalogue' },
  { key: 'history', label: 'History', coverageBasis: 'app-catalogue' },
  { key: 'civiledu', label: 'Civic Education', coverageBasis: 'app-catalogue' },
  { key: 'insurance', label: 'Insurance', coverageBasis: 'app-catalogue' },
  { key: 'currentaffairs', label: 'Current Affairs', coverageBasis: 'legacy-website' },
];

/* Subject keys carried per exam on the legacy website mapping (unverified
 * per-exam coverage — retained so existing /past-questions routes keep
 * working; M2.12/M2.13 reconcile against the app catalogue). */
const LEGACY_CORE_SUBJECTS = [
  'english', 'mathematics', 'biology', 'physics', 'chemistry', 'economics',
  'government', 'commerce', 'accounting', 'geography', 'literature', 'crk',
  'irk', 'history', 'civiledu',
];

/* ── Examination coverage ─────────────────────────────────────────────────
 * Year eligibility from app code (inventory F01/§0.7):
 *  - JAMB: full 2001–2025 universe.
 *  - WAEC/GCE practice: restricted to ≥2017 in the app.
 *  - POST-UTME: year-less university packs (UI, FUTA, EKSU, UNILORIN).
 *  - NECO: planned via SDash — no practice UI, no years, no count.
 * Counts are all `null`: the legacy figures in lib/pastQuestions.ts were
 * never verified against the production database (inventory §0.6).
 */
export const EXAM_COVERAGE: ExamCoverage[] = [
  {
    key: 'jamb',
    label: 'JAMB',
    fullName: 'Joint Admissions and Matriculation Board (UTME)',
    mobilePractice: {
      availability: 'available',
      eligibleYears: yearRange(2001, 2025),
      yearMode: 'years',
      verifiedYears: null,
      subjectKeys: LEGACY_CORE_SUBJECTS,
    },
    websiteResource: { availability: 'available' },
    questionCount: null,
    lastVerifiedAt: null,
    countSource: null,
    accessibleQuestionCount: null,
    entitlementNote: 'Free: most recent 5 years. Premium: full archive.',
    internetRequirement: 'Required for the first load of each question pack.',
    offlineRequirement: 'Practise offline once a pack has loaded online.',
    diagramAvailability: 'text-only',
    explanationCoverage: 'Built-in pack explanations; AI explanation is a paid Premium fallback.',
    contentSources: ['production-question-bank'],
    redistributionPermission: 'not-cleared',
  },
  {
    key: 'waec',
    label: 'WAEC',
    fullName: 'West African Examinations Council (WASSCE)',
    mobilePractice: {
      availability: 'available',
      note: 'WAEC practice years in the app run from 2017.',
      eligibleYears: yearRange(2017, 2025),
      yearMode: 'years',
      verifiedYears: null,
      subjectKeys: LEGACY_CORE_SUBJECTS,
    },
    websiteResource: { availability: 'available' },
    questionCount: null,
    lastVerifiedAt: null,
    countSource: null,
    accessibleQuestionCount: null,
    entitlementNote: 'Free: most recent 5 years. Premium: full archive.',
    internetRequirement: 'Required for the first load of each question pack.',
    offlineRequirement: 'Practise offline once a pack has loaded online.',
    diagramAvailability: 'text-only',
    explanationCoverage: 'Built-in pack explanations; AI explanation is a paid Premium fallback.',
    contentSources: ['production-question-bank'],
    redistributionPermission: 'not-cleared',
  },
  {
    key: 'gce',
    label: 'GCE',
    fullName: 'General Certificate of Education (O’Level)',
    mobilePractice: {
      availability: 'alias-available',
      note: 'Practise relevant O’Level questions from our WAEC collection.',
      eligibleYears: yearRange(2017, 2025),
      yearMode: 'years',
      verifiedYears: null,
      subjectKeys: LEGACY_CORE_SUBJECTS,
    },
    websiteResource: { availability: 'available' },
    questionCount: null,
    lastVerifiedAt: null,
    countSource: null,
    aliasOf: 'waec',
    accessibleQuestionCount: null,
    entitlementNote: 'Free: most recent 5 years. Premium: full archive.',
    internetRequirement: 'Required for the first load of each question pack.',
    offlineRequirement: 'Practise offline once a pack has loaded online.',
    diagramAvailability: 'text-only',
    explanationCoverage: 'Built-in pack explanations; AI explanation is a paid Premium fallback.',
    contentSources: ['waec-alias-temporary'],
    redistributionPermission: 'not-cleared',
  },
  {
    key: 'post-utme',
    label: 'Post-UTME',
    fullName: 'Post-UTME Screening Examination',
    mobilePractice: {
      availability: 'available',
      note: 'University-specific preparation for UI, FUTA, EKSU and UNILORIN screening. Practice only — timed mock exams are not offered for Post-UTME.',
      eligibleYears: [],
      yearMode: 'packs',
      verifiedYears: null,
      subjectKeys: null,
    },
    websiteResource: { availability: 'available' },
    questionCount: null,
    lastVerifiedAt: null,
    countSource: null,
    accessibleQuestionCount: null,
    entitlementNote: 'Premium: university packs are not part of the Free year allowance.',
    internetRequirement: 'Required for the first load of each pack.',
    offlineRequirement: 'Practise offline once a pack has loaded online.',
    diagramAvailability: 'text-only',
    explanationCoverage: 'Built-in pack explanations; AI explanation is a paid Premium fallback.',
    contentSources: ['production-question-bank'],
    redistributionPermission: 'not-cleared',
  },
  {
    key: 'neco',
    label: 'NECO',
    fullName: 'National Examinations Council',
    mobilePractice: {
      availability: 'planned',
      note: 'Coming soon. JAMB, WAEC, GCE and Post-UTME preparation is available in the app today.',
      eligibleYears: null,
      yearMode: 'years',
      verifiedYears: null,
      subjectKeys: null,
    },
    websiteResource: {
      availability: 'planned',
      note: 'NECO resources will appear here as they are published — website study guides can arrive before in-app NECO practice.',
    },
    questionCount: null,
    lastVerifiedAt: null,
    countSource: null,
    accessibleQuestionCount: null,
    entitlementNote: 'Planned — no Free/Premium practice entitlement applies yet.',
    internetRequirement: 'Planned: first load of each pack, as with other exams.',
    offlineRequirement: 'Planned: offline practice once a pack has loaded online.',
    diagramAvailability: 'planned',
    explanationCoverage: 'Planned: built-in explanations with each pack.',
    contentSources: ['sdash-planned'],
    redistributionPermission: 'not-cleared',
  },
];

/* ── Complimentary learning campaign (owner decision 3) ───────────────────
 * A time-limited acquisition campaign in app v1.1.1, kept visually and
 * structurally separate from the durable Free/Premium entitlements above.
 * It has no end date in code — never invent one, never imply permanence.
 */
export const COMPLIMENTARY_CAMPAIGN = {
  active: true,
  label: 'Complimentary Premium learning access',
  note: 'For a limited launch period, new PassVerse accounts currently include complimentary Premium learning access in the app. Check the app for current offers. AI explanations and elevated AI Pal limits require paid Premium.',
} as const;

/* ── Verified-count helpers (the only path new surfaces may render) ────── */

export function getExamCoverage(key: ExamKey): ExamCoverage {
  const exam = EXAM_COVERAGE.find((e) => e.key === key);
  if (!exam) throw new Error(`Unknown exam key: ${key}`);
  return exam;
}

/** Unique verified count for one exam, or `null` when unverified. */
export function getVerifiedQuestionCount(key: ExamKey): number | null {
  const exam = getExamCoverage(key);
  if (exam.questionCount === null || !exam.lastVerifiedAt) return null;
  return exam.questionCount;
}

/**
 * Questions a student can actually reach through an exam. For the GCE alias
 * this mirrors WAEC's verified count; it is never summed into unique totals.
 */
export function getAccessibleQuestionCount(key: ExamKey): number | null {
  const exam = getExamCoverage(key);
  const own = getVerifiedQuestionCount(key);
  if (own !== null) return own;
  if (exam.aliasOf) return getVerifiedQuestionCount(exam.aliasOf);
  return exam.accessibleQuestionCount;
}

/**
 * Total of *unique* verified questions across exams that own their rows.
 * Alias exams contribute nothing (their rows are counted once, under the
 * source exam). Returns `null` until every available non-alias exam is verified, so no
 * surface ever shows a partial total as if it were complete.
 */
export function getUniqueVerifiedTotal(): number | null {
  let total = 0;
  let anyVerified = false;
  for (const exam of EXAM_COVERAGE) {
    if (exam.aliasOf || exam.mobilePractice.availability === 'planned') continue;
    const count = getVerifiedQuestionCount(exam.key);
    if (count === null) return null;
    total += count;
    anyVerified = true;
  }
  return anyVerified ? total : null;
}

/** Format a verified count for display; `null` renders nothing (caller decides fallback copy). */
export function formatVerifiedCount(count: number | null): string | null {
  return count === null ? null : count.toLocaleString('en-NG');
}

/* ── Feature catalogue (Task 4 foundation) ────────────────────────────────
 * `href` stays `null` until the individual feature page ships (M2.2+) so
 * the catalogue never links to a broken or placeholder page. `appStatus`
 * describes the capability inside the Android app today (inventory F-refs).
 */
export type FeatureGroupKey =
  | 'examination-preparation'
  | 'offline-learning'
  | 'mistake-notebook'
  | 'daily-question-goal'
  | 'ai-pal'
  | 'personalised-revision'
  | 'study-planner'
  | 'progress-analytics'
  | 'study-groups'
  | 'supporting';

export type FeatureLayoutHint = 'split' | 'timeline' | 'stepper' | 'chart' | 'chat' | 'list';

export interface FeatureAvailability {
  entitlement: string;
  internet: string;
  offline: string;
}

export interface FeatureEntry {
  key: string;
  group: FeatureGroupKey;
  title: string;
  summary: string;
  inventoryRef: string;
  /** Null until the dedicated feature page ships — render without a link. */
  href: string | null;
  appStatus: 'available' | 'available-partial' | 'available-gated';
  availability: FeatureAvailability;
  limitations: string[];
  relatedKeys: string[];
  layoutHint: FeatureLayoutHint;
}

export interface FeatureGroup {
  key: FeatureGroupKey;
  title: string;
  description: string;
  layout: FeatureLayoutHint;
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    key: 'examination-preparation',
    title: 'Examination preparation',
    description:
      'Practise real past questions by exam, subject and year — with feedback while you learn, and a timed hall when you are ready.',
    layout: 'split',
  },
  {
    key: 'offline-learning',
    title: 'Offline Learning',
    description:
      'Load a subject and year once while you have data, then practise with data off.',
    layout: 'stepper',
  },
  {
    key: 'mistake-notebook',
    title: 'Mistake Notebook',
    description:
      'Wrong answers from finished sessions come back on a schedule until you can answer them correctly.',
    layout: 'timeline',
  },
  {
    key: 'daily-question-goal',
    title: 'Daily Question Goal',
    description: 'A small daily target — 10, 20, 30 or 40 questions — that resets at midnight, Nigeria time.',
    layout: 'stepper',
  },
  {
    key: 'ai-pal',
    title: 'AI Pal',
    description: 'A study tutor inside the app: pick your exam and subject, then ask for help on the topic you are stuck on.',
    layout: 'chat',
  },
  {
    key: 'personalised-revision',
    title: 'Personalised revision & adaptive learning',
    description:
      'Revision notes, flashcards and focused practice that follow your recent scores and your notebook — each does a different job.',
    layout: 'split',
  },
  {
    key: 'study-planner',
    title: 'Study Planner & motivation',
    description:
      'A weekly plan built around your exam date, a daily reminder, streaks and XP that reward showing up.',
    layout: 'timeline',
  },
  {
    key: 'progress-analytics',
    title: 'Progress Analytics',
    description: 'See your subject averages, weekly patterns and — on Premium — a practice-based score estimate.',
    layout: 'chart',
  },
  {
    key: 'study-groups',
    title: 'Study Groups & collaborative learning',
    description: 'Small invite-only study circles, group practice invitations and weekly boards.',
    layout: 'list',
  },
  {
    key: 'supporting',
    title: 'Supporting app capabilities',
    description: 'The everyday foundations — your personal home screen, themes, accounts and fair Free/Premium rules.',
    layout: 'list',
  },
];

export const PREDICTION_DISCLAIMER = 'Predicted scores describe your practice performance. They do not guarantee your result in the real exam.';

export const FEATURE_CATALOGUE: FeatureEntry[] = [
  {
    key: 'past-question-practice',
    group: 'examination-preparation',
    title: 'Past-question practice',
    summary:
      'Choose your exam, subject and year (or a Post-UTME university pack), then answer real past questions one tap at a time.',
    inventoryRef: 'F01–F02',
    href: '/features/past-question-practice',
    appStatus: 'available-partial',
    availability: {
      entitlement: 'Free: most recent 5 years · Premium: full archive and university packs',
      internet: 'Needed for the first load of each pack',
      offline: 'Yes, once the pack is saved on your phone',
    },
    limitations: [
      'NECO preparation is coming soon and is not in the app yet.',
      'GCE preparation uses relevant O’Level questions from our WAEC collection.',
      'WAEC and GCE practice years in the app run from 2017.',
      'Diagram questions are shown as text only.',
    ],
    relatedKeys: ['mock-exams', 'offline-learning', 'mistake-notebook'],
    layoutHint: 'split',
  },
  {
    key: 'mock-exams',
    group: 'examination-preparation',
    title: 'Timed CBT mock exams',
    summary:
      'A timed rehearsal inside PassVerse: answer without feedback during the test, submit when time ends, then review your results.',
    inventoryRef: 'F03',
    href: '/features/mock-exams',
    appStatus: 'available-partial',
    availability: {
      entitlement: 'Free, subject to the same year rules as practice',
      internet: 'Needed for the first load of each pack',
      offline: 'Yes, once the pack is saved on your phone',
    },
    limitations: [
      'The same mock timing applies to every subject in PassVerse — it is a rehearsal, not your real exam hall.',
      'Post-UTME is practice-only — there is no timed Post-UTME mock.',
    ],
    relatedKeys: ['past-question-practice', 'progress-analytics'],
    layoutHint: 'split',
  },
  {
    key: 'offline-learning',
    group: 'offline-learning',
    title: 'Offline Learning',
    summary:
      'Open each exam, subject and year once while you are online and PassVerse saves those questions on your phone. After that you can practise with data off.',
    inventoryRef: 'F05',
    href: '/features/offline-learning',
    appStatus: 'available-partial',
    availability: {
      entitlement: 'Same Free/Premium year rules, checked when you open a pack',
      internet: 'Needed once per pack, before offline practice',
      offline: 'Yes for saved packs, explanations and revision reading',
    },
    limitations: [
      'Finish a session online so your progress, XP and mistakes are saved.',
      'AI Pal and AI explanations always need internet.',
      'Each new subject and year needs one online visit first.',
    ],
    relatedKeys: ['mistake-notebook', 'daily-question-goal', 'study-planner'],
    layoutHint: 'stepper',
  },
  {
    key: 'mistake-notebook',
    group: 'mistake-notebook',
    title: 'Mistake Notebook',
    summary:
      'Questions you get wrong come back tomorrow, then after a few days, then a week later — until you answer them correctly on three scheduled recalls. You can also save any difficult question yourself.',
    inventoryRef: 'F06',
    href: '/features/mistake-notebook',
    appStatus: 'available',
    availability: {
      entitlement: 'Free for signed-in students',
      internet: 'Needed to save a finished session and its mistakes',
      offline: 'Review works offline once the questions are saved on your phone',
    },
    limitations: [
      'Mistakes are added after online-finished sessions; offline sessions do not add mistakes.',
      'Your notebook lives on this phone — it does not move to a new device yet.',
    ],
    relatedKeys: ['offline-learning', 'personalised-revision', 'study-planner'],
    layoutHint: 'timeline',
  },
  {
    key: 'daily-question-goal',
    group: 'daily-question-goal',
    title: 'Daily Question Goal',
    summary:
      'Set a target of 10, 20, 30 or 40 answered questions a day. A simple progress bar shows how close you are; the goal resets at midnight, Nigeria time.',
    inventoryRef: 'F07',
    href: '/features/daily-question-goal',
    appStatus: 'available',
    availability: {
      entitlement: 'Free',
      internet: 'Setting your goal works offline; progress reads saved sessions',
      offline: 'Partial — progress shows your last confirmed snapshot',
    },
    limitations: [
      'Counts answers from saved Practice and Mock sessions.',
      'Change your target any time in Settings or on Home.',
    ],
    relatedKeys: ['study-planner', 'offline-learning', 'progress-analytics'],
    layoutHint: 'stepper',
  },
  {
    key: 'ai-pal',
    group: 'ai-pal',
    title: 'AI Pal',
    summary:
      'Ask for an explanation, a worked solution, a quick quiz or revision tips — in the context of your chosen exam and subject.',
    inventoryRef: 'F08–F09',
    href: '/features/ai-pal',
    appStatus: 'available',
    availability: {
      entitlement: 'Free and complimentary: 5 messages a day · paid Premium: 50 a day',
      internet: 'Required for every message',
      offline: 'You can draft offline; sending needs internet',
    },
    limitations: [
      'AI-generated question explanations require paid Premium access. Complimentary learning access keeps the standard AI limits.',
      'Replies are AI-generated — treat uncertain answers with care.',
    ],
    relatedKeys: ['personalised-revision', 'past-question-practice'],
    layoutHint: 'chat',
  },
  {
    key: 'personalised-revision',
    group: 'personalised-revision',
    title: 'Adaptive learning & focused practice',
    summary:
      'PassVerse looks at your recent practice and your Mistake Notebook, then recommends a short focused batch on your weaker areas.',
    inventoryRef: 'F13',
    href: '/features/adaptive-learning',
    appStatus: 'available',
    availability: {
      entitlement: 'Free, subject to the same year rules as practice',
      internet: 'History refresh needs internet; practice runs offline from saved packs',
      offline: 'Yes, from packs already saved on your phone',
    },
    limitations: [
      'Recommendations use your recent practice scores and Mistake Notebook.',
      'On a new phone, you start with a short diagnostic set first.'
    ],
    relatedKeys: ['mistake-notebook', 'flashcards', 'revision-centre'],
    layoutHint: 'split',
  },
  {
    key: 'flashcards',
    group: 'personalised-revision',
    title: 'Smart Flashcards',
    summary:
      'Save questions you have already seen as recall cards, reveal the answer, then rate yourself Again, Hard, Good or Easy so they return on a schedule.',
    inventoryRef: 'F12',
    href: '/features/adaptive-learning#flashcards',
    appStatus: 'available',
    availability: {
      entitlement: 'Free, subject to the year rules of the saved pack',
      internet: 'Not needed at review time once the pack is saved',
      offline: 'Yes, from packs already saved on your phone',
    },
    limitations: [
      'You pin cards yourself — there are no automatic decks and no custom deck builder.',
      'Cards and schedules stay on this phone.',
    ],
    relatedKeys: ['personalised-revision', 'mistake-notebook'],
    layoutHint: 'split',
  },
  {
    key: 'revision-centre',
    group: 'personalised-revision',
    title: 'Revision Centre, formulas & techniques',
    summary:
      'Bundled topic notes you can read offline, with bookmarks, a formula library and general exam techniques.',
    inventoryRef: 'F10–F11',
    href: '/features/adaptive-learning#revision-centre',
    appStatus: 'available-partial',
    availability: {
      entitlement: 'Free for signed-in students',
      internet: 'Not needed for reading',
      offline: 'Yes — the notes are built into the app',
    },
    limitations: [
      'The revision library contains a growing selection of topic notes. Full syllabus coverage has yet to be verified.',
      'Formula library entries are currently JAMB-scoped.',
      'Links from revision notes to matching practice questions are coming.'
    ],
    relatedKeys: ['personalised-revision', 'ai-pal'],
    layoutHint: 'split',
  },
  {
    key: 'study-planner',
    group: 'study-planner',
    title: 'Study Planner',
    summary:
      'Build a plan around your exam date and study days. PassVerse lays out Today and This Week tasks, and can schedule your due Mistake Notebook reviews for you.',
    inventoryRef: 'F14–F15',
    href: '/features/study-planner',
    appStatus: 'available',
    availability: {
      entitlement: 'Free',
      internet: 'Not needed for your plan and edits',
      offline: 'Yes — your plan stays on this device',
    },
    limitations: [
      'Your plan lives on this phone and does not sync to another device yet.',
      'Reminders are one daily local reminder — not a notification per task.',
    ],
    relatedKeys: ['mistake-notebook', 'daily-question-goal', 'offline-learning'],
    layoutHint: 'timeline',
  },
  {
    key: 'streaks-xp',
    group: 'study-planner',
    title: 'Streaks, XP & badges',
    summary:
      'Earn XP for finished sessions, grow your daily streak and unlock badges as you keep showing up.',
    inventoryRef: 'F16',
    href: '/features/progress-analytics#progress',
    appStatus: 'available-partial',
    availability: {
      entitlement: 'Free',
      internet: 'Required — XP and streaks are saved online',
      offline: 'No — offline sessions do not earn XP',
    },
    limitations: ['Only sessions finished online earn XP, streak days and badges.'],
    relatedKeys: ['daily-question-goal', 'progress-analytics'],
    layoutHint: 'timeline',
  },
  {
    key: 'progress-analytics',
    group: 'progress-analytics',
    title: 'Progress Analytics & score prediction',
    summary:
      'Your averages by subject, weekly patterns and weakest subject at a glance. Premium adds a practice-based score estimate with its method shown plainly.',
    inventoryRef: 'F18–F19, F17',
    href: '/features/progress-analytics',
    appStatus: 'available',
    availability: {
      entitlement: 'Progress: free · Score prediction: Premium',
      internet: 'Needed for fresh history and reports',
      offline: 'Partial — your last loaded snapshot, clearly labelled',
    },
    limitations: [
      PREDICTION_DISCLAIMER,
      'Prediction needs at least 5 saved sessions for the exam.',
    ],
    relatedKeys: ['mock-exams', 'daily-question-goal', 'study-planner'],
    layoutHint: 'chart',
  },
  {
    key: 'study-groups',
    group: 'study-groups',
    title: 'Study Groups',
    summary:
      'Create a private group with an invite code, or join friends with theirs. Groups share a weekly points board, activity feed and practice invitations.',
    inventoryRef: 'F20–F22',
    href: '/features/study-groups',
    appStatus: 'available-partial',
    availability: {
      entitlement: 'Creating a group: Premium · Joining and viewing: free',
      internet: 'Required throughout',
      offline: 'No',
    },
    limitations: [
      'Up to 20 members and 3 groups per student.',
      'Group challenges are practice invitations — there is no challenge scoring or bonus XP.',
      'Leaderboards show your display name to signed-in students; there is no hiding control yet.',
    ],
    relatedKeys: ['progress-analytics', 'daily-question-goal'],
    layoutHint: 'list',
  },
  {
    key: 'jamb-novel',
    group: 'supporting',
    title: 'JAMB Novel resources — previous reading text',
    summary:
      'The Lekki Headmaster, an earlier reading text, remains available in the app. The 2027 text, Wounds to Wings, is not yet integrated.',
    inventoryRef: 'F23',
    href: '/features/jamb-novel',
    appStatus: 'available',
    availability: {
      entitlement: 'Free',
      internet: 'Not needed',
      offline: 'Yes — built into the app',
    },
    limitations: [
      'Covers the one currently implemented novel; an annual novel library is planned.',
      'Novel progress is not saved between visits.',
    ],
    relatedKeys: ['revision-centre', 'past-question-practice'],
    layoutHint: 'list',
  },
  {
    key: 'app-experience',
    group: 'supporting',
    title: 'Home, themes, accounts & updates',
    summary:
      'A personal home screen with your stats and next steps, light and dark themes, email accounts that carry your progress, and clear Free/Premium rules.',
    inventoryRef: 'F24–F30',
    href: null,
    appStatus: 'available-partial',
    availability: {
      entitlement: 'Free account · Premium where shown on Pricing',
      internet: 'Account and progress features need internet',
      offline: 'Themes and saved materials work offline',
    },
    limitations: [
      'Profile editing is not available in the app yet.',
      'Some notebook, planner and preference data stays on one device.',
    ],
    relatedKeys: ['study-planner', 'progress-analytics'],
    layoutHint: 'list',
  },
];

export function getFeatureEntry(key: string): FeatureEntry | undefined {
  return FEATURE_CATALOGUE.find((f) => f.key === key);
}

export function getFeaturesByGroup(group: FeatureGroupKey): FeatureEntry[] {
  return FEATURE_CATALOGUE.filter((f) => f.group === group);
}

/* ── Deprecated legacy bridge ─────────────────────────────────────────────
 * The pre-M2.1 site hardcoded unverified totals (26,675 and per-exam
 * figures) in lib/constants.ts / lib/pastQuestions.ts. Those exact legacy
 * numbers live here ONLY so existing routes keep rendering unchanged until
 * the M2.13 accuracy sweep replaces them with verified catalogue values.
 * New surfaces must not import this section.
 */
export const LEGACY_UNVERIFIED_EXAM_COUNTS: Record<ExamKey, number> = {
  jamb: 13955,
  waec: 7160,
  gce: 3200,
  neco: 2800,
  'post-utme': 5560,
};

/** @deprecated Legacy total (includes NECO + GCE-double-count). M2.13 removes. */
export function getLegacyUnverifiedTotal(): number {
  return Object.values(LEGACY_UNVERIFIED_EXAM_COUNTS).reduce((sum, n) => sum + n, 0);
}
