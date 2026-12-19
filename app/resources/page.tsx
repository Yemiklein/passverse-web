import type { Metadata } from 'next';
import { FeatureHero, FeatureSection, DownloadCTA } from '@/components/features';
import { ResourceListing } from '@/components/features/ResourceListing';
import { RESOURCE_CATEGORIES } from '@/lib/resources';

export const metadata: Metadata = {
  title: 'Free Learning Resources', description: 'Explore PassVerse preparation guides, study resources, official syllabus links, novels and free exam tools.', alternates: { canonical: '/resources' },
  openGraph: { title: 'Free Learning Resources | PassVerse', description: 'Study resources and tools for Nigerian students.', url: '/resources' },
};
export default function ResourcesPage() {
  return <>
    <FeatureHero variant="light" title="Make every study session count." eyebrow="Free learning resources" intro="Find preparation guides, official reference materials and practice tools for your next examination. Explore the growing PassVerse resource library." layout="centered" primaryCta={{label:'Explore resources',href:'#library'}} secondaryCta={{label:'Download PassVerse',href:'/download'}} />
    <FeatureSection id="library" title="Explore by resource type"><ResourceListing items={RESOURCE_CATEGORIES.map(({slug,title,description}) => ({title, description, href:`/resources/${slug}`}))} /></FeatureSection>
    <FeatureSection title="Free tools for your preparation" tone="lavender"><ResourceListing items={[{title:'Practice online',description:'Try available practice questions with instant feedback.',href:'/practice'},{title:'Score estimator',description:'Explore a practice-based estimate of your performance.',href:'/score-predictor'},{title:'Exam countdown',description:'Follow announced examination dates.',href:'/countdown'}]} /></FeatureSection>
    <FeatureSection><DownloadCTA /></FeatureSection>
  </>;
}
