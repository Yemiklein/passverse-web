import { RESOURCE_CATEGORIES, NOVELS } from '@/lib/resources';
import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { EXAMS } from '@/lib/pastQuestions';
import { UNIVERSITIES } from '@/data/cutoffs';
import { FEATURE_CATALOGUE } from '@/lib/catalogue';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `https://passverse.com.ng/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const topSubjects = ['mathematics', 'english', 'biology', 'physics', 'chemistry'];
  const recentYears = [2025, 2024, 2023, 2022, 2021];
  const allExams    = ['jamb', 'waec', 'gce', 'neco'];

  const pastQuestionsUrls: MetadataRoute.Sitemap = [];

  pastQuestionsUrls.push({
    url: 'https://passverse.com.ng/past-questions',
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.9,
  });

  // Exam index pages
  for (const exam of EXAMS) {
    pastQuestionsUrls.push({
      url: `https://passverse.com.ng/past-questions/${exam.key}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  }

  for (const exam of allExams) {
    for (const subject of topSubjects) {
      // Subject index pages
      pastQuestionsUrls.push({
        url: `https://passverse.com.ng/past-questions/${exam}/${subject}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      });

      // Year pages
      for (const year of recentYears) {
        pastQuestionsUrls.push({
          url: `https://passverse.com.ng/past-questions/${exam}/${subject}/${year}`,
          lastModified: new Date(),
          changeFrequency: 'monthly',
          priority: 0.9,
        });
      }
    }
  }

  const cutoffUrls: MetadataRoute.Sitemap = [
    {
      url: 'https://passverse.com.ng/cut-off',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...UNIVERSITIES.map(u => ({
      url: `https://passverse.com.ng/cut-off/${u.id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];

  return [
    ...['/partners', '/resources', ...RESOURCE_CATEGORIES.map(category=>`/resources/${category.slug}`), ...NOVELS.map(novel=>`/resources/jamb-novels/${novel.year}/${novel.slug}`)].map(path=>({url:`https://passverse.com.ng${path}`,changeFrequency:'monthly' as const,priority:0.8})),
    {
      url: 'https://passverse.com.ng',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: 'https://passverse.com.ng/features',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...Array.from(new Set(FEATURE_CATALOGUE.flatMap((feature) => feature.href ? [feature.href.split('#')[0]] : []))).map((href) => ({
      url: `https://passverse.com.ng${href}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    {
      url: 'https://passverse.com.ng/how-it-works',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://passverse.com.ng/practice',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://passverse.com.ng/countdown',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: 'https://passverse.com.ng/blog',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: 'https://passverse.com.ng/pricing',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://passverse.com.ng/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://passverse.com.ng/contact',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://passverse.com.ng/score-predictor',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://passverse.com.ng/download',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://passverse.com.ng/privacy',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://passverse.com.ng/terms',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...blogUrls,
    ...pastQuestionsUrls,
    ...cutoffUrls,
  ];
}
