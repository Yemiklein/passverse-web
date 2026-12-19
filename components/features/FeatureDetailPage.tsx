import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { APP_INSTALL_URL } from '@/lib/constants';
import { COMPLIMENTARY_CAMPAIGN, getFeatureEntry } from '@/lib/catalogue';
import { getFeaturePresentation } from '@/lib/premiumPresentation';
import { AvailabilityBar, DownloadCTA, FaqList, FeatureHero, FeatureSection, LimitationsBox, RelatedFeatures, WorkflowSteps, type FaqItem, type WorkflowStep } from './index';

export function featureMetadata(slug: string, title: string, description: string): Metadata {
  const url = `https://passverse.com.ng/features/${slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title: `${title} | PassVerse`, description, url } };
}

interface FeatureDetailPageProps {
  featureKey: string;
  title: string;
  intro: string;
  problem: string;
  workflowTitle: string;
  steps: WorkflowStep[];
  visual: ReactNode;
  faq: FaqItem[];
  children?: ReactNode;
  variant?: 'dark' | 'light';
  additionalLimitations?: string[];
}

export function FeatureDetailPage({ featureKey, title, intro, problem, workflowTitle, steps, visual, faq, children, variant = 'dark', additionalLimitations = [] }: FeatureDetailPageProps) {
  const feature = getFeatureEntry(featureKey);
  if (!feature?.href) throw new Error(`Missing feature page: ${featureKey}`);
  const presentation = getFeaturePresentation(featureKey);
  const related = feature.relatedKeys.flatMap((key) => {
    const entry = getFeatureEntry(key);
    return entry ? [entry] : [];
  });
  const breadcrumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://passverse.com.ng' },
      { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://passverse.com.ng/features' },
      { '@type': 'ListItem', position: 3, name: feature.title, item: `https://passverse.com.ng${feature.href}` },
    ],
  };
  const faqJsonLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <div data-pv-palette={presentation.palette}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <FeatureHero eyebrow={feature.title} title={title} intro={intro} variant={variant} reverse={presentation.reverse}
        visual={visual} primaryCta={{ label: 'Download for Android', href: APP_INSTALL_URL }}
        secondaryCta={{ label: 'How it works', href: '#how-it-works' }} />
      <FeatureSection id="how-it-works" title={workflowTitle} layout="split" tone="white" visual={<WorkflowSteps steps={steps} variant={feature.layoutHint === 'timeline' ? 'timeline' : 'stepper'} />}>
        <p className="text-lg leading-relaxed text-[var(--color-gray-600)]">{problem}</p>
        <AvailabilityBar className="mt-6" iconKeys={['entitlement', 'internet', 'offline']} items={[
          { label: 'Access', value: feature.availability.entitlement },
          { label: 'Internet', value: feature.availability.internet },
          { label: 'Offline', value: feature.availability.offline },
        ]} />
      </FeatureSection>
      {children}
      <FeatureSection title="Good to know" tone="lavender">
        <LimitationsBox items={[...feature.limitations, ...additionalLimitations]} />
      </FeatureSection>
      <FeatureSection id="faq" title="Frequently asked questions" tone="white" layout="centered">
        <FaqList items={faq} />
      </FeatureSection>
      <FeatureSection tone="white" className="pt-0">
        <RelatedFeatures title="Keep building your study routine" features={related} />
        <DownloadCTA className="mt-10" body={`${COMPLIMENTARY_CAMPAIGN.note} Check the app for current offers.`} />
      </FeatureSection>
    </div>
  );
}
