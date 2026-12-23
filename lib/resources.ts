import { WOUNDS_TO_WINGS_GUIDE } from './woundsToWingsGuide';

export interface ResourceLink {
  title: string;
  description: string;
  href: string;
}

export interface ResourceCategory {
  slug: string;
  title: string;
  description: string;
  links: ResourceLink[];
  publishingNote?: string;
}

export const JAMB_2027_SOURCE = 'https://www.jamb.gov.ng/uploads/news/4e9e0d7e-3c1c-48ad-8c50-36264d9670b0.pdf';

export interface NovelRecord {
  year: number;
  slug: string;
  title: string;
  author: string;
  prescriptionSource: string;
  status: 'preparing' | 'published';
  guide?: { title: string; description: string; intro: string; companionHref: string; sections: { id: string; title: string; markdown: string; answerKey?: string }[] };
  chapters: { title: string; summary: string }[];
  characters: { name: string; analysis: string }[];
  themes: { title: string; analysis: string }[];
  exercises: { prompt: string; guidance: string }[];
  questions: { question: string; options: string[]; answer: number; explanation: string }[];
}

export const NOVELS: NovelRecord[] = [{
  year: 2027, slug: 'wounds-to-wings', title: 'Wounds to Wings', author: 'Adekoya Samuel Ebunoluwa',
  prescriptionSource: JAMB_2027_SOURCE, status: 'published', guide: WOUNDS_TO_WINGS_GUIDE, chapters: [], characters: [], themes: [], exercises: [], questions: [],
}];

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  { slug: 'jamb-novels', title: 'JAMB novel study guides', description: 'Prescribed reading texts and resources for Use of English preparation.', links: [{ title: 'Wounds to Wings — 2027', description: 'Read all 11 chapter summaries, character notes, model questions and download the original study companion.', href: '/resources/jamb-novels/2027/wounds-to-wings' }, { title: 'The Lekki Headmaster', description: 'Existing study resources in the PassVerse app for the previous reading text.', href: '/features/jamb-novel' }] },
  { slug: 'past-questions', title: 'Past question resources', description: 'Explore available practice resources and explanations by examination.', links: [{ title: 'Past question library', description: 'Browse exam, subject and year.', href: '/past-questions' }, { title: 'JAMB Mathematics', description: 'Mathematics practice resources.', href: '/past-questions/jamb/mathematics' }, { title: 'WAEC Biology', description: 'Biology practice resources.', href: '/past-questions/waec/biology' }, { title: 'GCE preparation', description: 'Explore O’Level preparation.', href: '/past-questions/gce' }, { title: 'NECO information', description: 'App question practice is coming soon.', href: '/past-questions/neco' }] },
  { slug: 'syllabuses', title: 'Syllabus guides', description: 'Use official syllabuses to plan what to study.', links: [{ title: 'JAMB IBASS', description: 'Official examination syllabuses and admission guidance.', href: 'https://ibass.jamb.gov.ng/' }], publishingNote: 'Original syllabus study guides are in preparation.' },
  { slug: 'revision-notes', title: 'Revision notes and worksheets', description: 'Practise with original printable worksheets, worked answers and revision notes.', links: [{ title: 'WAEC Biology school-candidate worksheet (PDF)', description: 'Six original theory questions, 14 marks, and a separate marking key. 3 pages.', href: '/resources/downloads/waec-biology-revision-worksheet.pdf' }, { title: 'WAEC GCE Biology private-candidate worksheet (PDF)', description: 'Six original practical-interpretation questions, simulated data, and a marking key. 3 pages.', href: '/resources/downloads/gce-biology-revision-worksheet.pdf' }, { title: 'WAEC Biology preparation guide', description: 'Study tips, model questions and answers.', href: '/blog/waec-biology-past-questions' }, { title: 'Revision Centre in PassVerse', description: 'Explore the existing offline revision notes and learning tools.', href: '/features/adaptive-learning#revision-centre' }] },
  { slug: 'formula-sheets', title: 'Mathematics formula sheets and worked examples', description: 'Download original printable JAMB and WAEC Mathematics revision resources. Use them alongside your current syllabus.', links: [{ title: 'JAMB Mathematics formula sheet (PDF)', description: 'Six selected topics, worked examples and quick practice. 3 pages.', href: '/resources/downloads/jamb-mathematics-formula-sheet.pdf' }, { title: 'JAMB Mathematics practice set 01 (PDF)', description: 'Nine original model questions with a separate worked answer key. 3 pages.', href: '/resources/downloads/jamb-mathematics-practice-set-01.pdf' }, { title: 'WAEC Mathematics formula sheet (PDF)', description: 'Selected General Mathematics formulas, worked examples and common mistakes. 3 pages.', href: '/resources/downloads/waec-mathematics-formula-sheet.pdf' }, { title: 'WAEC Mathematics formula guide', description: 'Review selected formulas and worked examples before practising.', href: '/blog/waec-maths-formula-sheet' }, { title: 'Formula library', description: 'Explore the existing JAMB formula library in the app.', href: '/features/adaptive-learning#revision-centre' }] },
  { slug: 'subject-guides', title: 'Subject preparation guides', description: 'Build confidence in the subjects you need for your exam.', links: [{ title: 'JAMB Mathematics guide', description: 'Explore the existing preparation article.', href: '/blog/jamb-mathematics-past-questions-2020-2024' }, { title: 'WAEC Biology guide', description: 'Review Biology preparation guidance.', href: '/blog/waec-biology-past-questions' }, { title: 'Study routine', description: 'Build a manageable weekly plan.', href: '/features/study-planner' }] },
  { slug: 'admission-guides', title: 'Admission guides', description: 'Explore university screening and admission requirements.', links: [{ title: 'University cut-off marks', description: 'Explore reference information by institution and verify current requirements with the institution.', href: '/cut-off' }, { title: 'Post-UTME guide', description: 'Read the existing screening preparation article.', href: '/blog/post-utme-past-questions-guide' }] },
  { slug: 'subject-combinations', title: 'Subject combinations', description: 'Check the subjects required for your intended course.', links: [{ title: 'Official JAMB brochure', description: 'Consult current course and institution requirements in IBASS.', href: 'https://ibass.jamb.gov.ng/' }], publishingNote: 'PassVerse subject combination guides are in preparation.' },
];
