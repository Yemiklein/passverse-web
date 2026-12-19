import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts, getFeaturedPosts } from '@/lib/blog';
import { Badge } from '@/components/ui/Badge';
import { FeatureHero } from '@/components/features/FeatureHero';
import { BlogClient } from './BlogClient';
import type { BlogPost } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog — JAMB, WAEC Study Tips & Past Questions | PassVerse',
  description:
    'Study tips, past questions guides, and exam preparation articles for Nigerian students. JAMB, WAEC, GCE and Post-UTME resources.',
  openGraph: {
    title: 'Blog — JAMB, WAEC Study Tips & Past Questions | PassVerse',
    description:
      'Study tips, past questions guides, and exam preparation articles for Nigerian students.',
    url: 'https://passverse.com.ng/blog',
    type: 'website',
  },
  alternates: {
    canonical: 'https://passverse.com.ng/blog',
  },
};

const categoryBadgeVariant: Record<string, 'primary' | 'teal' | 'amber' | 'coral'> = {
  JAMB: 'primary',
  WAEC: 'teal',
  'Study Tips': 'amber',
  GCE: 'coral',
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function FeaturedCard({ post }: { post: BlogPost }) {
  const badgeVariant = categoryBadgeVariant[post.category] ?? 'primary';

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group pv-route-surface flex flex-col p-7 transition-shadow hover:shadow-[var(--shadow-elevated-2)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-pv-stage-royal)]"
    >
      <Badge variant={badgeVariant} className="mb-3 self-start">
        {post.category}
      </Badge>

      <h3 className="mb-2 text-xl font-extrabold tracking-tight text-[var(--color-gray-900)] leading-snug group-hover:text-[var(--color-primary)] transition-colors">
        {post.title}
      </h3>

      <p className="mb-4 line-clamp-3 flex-1 text-sm text-[var(--color-gray-600)]">
        {post.description}
      </p>

      <div className="flex items-center gap-3 text-xs text-[#475574]">
        <span>{post.readTime}</span>
        <span>·</span>
        <span>{formatDate(post.date)}</span>
      </div>
    </Link>
  );
}

export default async function BlogPage() {
  const [featured, all] = await Promise.all([getFeaturedPosts(), getAllPosts()]);

  return (
    <div id="main-content">
      <FeatureHero variant="light" layout="centered" title="PassVerse Blog" intro="Study tips, past questions, and exam guides for Nigerian students preparing for JAMB, WAEC, GCE and Post-UTME." />
      <div className="pv-route-section">
        <div className="pv-route-container">
          {/* Featured posts */}
          {featured.length > 0 && (
            <section className="mb-16" aria-labelledby="featured-heading">
              <h2
                id="featured-heading"
                className="mb-6 pv-route-heading text-[var(--color-pv-stage-navy)]"
              >
                Featured Posts
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {featured.map((post) => (
                  <FeaturedCard key={post.slug} post={post} />
                ))}
              </div>
            </section>
          )}

          {/* All posts with category filter */}
          <section aria-labelledby="all-posts-heading">
            <h2
              id="all-posts-heading"
              className="mb-6 pv-route-heading text-[var(--color-pv-stage-navy)]"
            >
              All Articles
            </h2>
            <BlogClient posts={all} />
          </section>
        </div>
      </div>
    </div>
  );
}
