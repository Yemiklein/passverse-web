'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import type { BlogPost } from '@/lib/blog';

const CATEGORIES = ['All', 'JAMB', 'WAEC', 'Study Tips', 'GCE', 'News'] as const;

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

function PostCard({ post }: { post: BlogPost }) {
  const badgeVariant = categoryBadgeVariant[post.category] ?? 'primary';

  return (
    <article className="group pv-route-surface flex flex-col transition-shadow hover:shadow-[var(--shadow-elevated-2)]">
      <Link href={`/blog/${post.slug}`} className="flex flex-1 flex-col rounded-[var(--radius-pv-feature)] p-6 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-pv-stage-royal)]">
        <Badge variant={badgeVariant} className="mb-3 self-start">
          {post.category}
        </Badge>

        <h3 className="mb-2 text-lg font-extrabold tracking-tight text-[var(--color-gray-900)] leading-snug group-hover:text-[var(--color-primary)] transition-colors">
          {post.title}
        </h3>

        <p className="mb-4 flex-1 text-sm text-[var(--color-gray-600)]">
          {post.description}
        </p>

        <div className="flex items-center justify-between text-xs text-[#475574]">
          <span>{post.readTime}</span>
          <span>{formatDate(post.date)}</span>
          <span className="font-medium text-[var(--color-primary)]">Read more →</span>
        </div>
      </Link>
    </article>
  );
}

export function BlogClient({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered =
    activeCategory === 'All' ? posts : posts.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Category filter */}
      <div
        role="tablist"
        aria-label="Filter posts by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              aria-label={`Filter by ${cat}`}
              onClick={() => setActiveCategory(cat)}
              className={`min-h-11 rounded-xl px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 text-sm font-medium transition-all duration-200 cursor-pointer
                ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-white shadow-sm'
                    : 'bg-gray-100 text-[var(--color-gray-600)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary-dark)]'
                }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Posts grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-[#475574]">
          No articles in this category yet. Check back soon.
        </p>
      )}
    </>
  );
}
