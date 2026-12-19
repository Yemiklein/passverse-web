import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FeatureHero, FeatureSection, DownloadCTA } from '@/components/features';
import { ResourceListing } from '@/components/features/ResourceListing';
import { RESOURCE_CATEGORIES } from '@/lib/resources';

type Props = { params: Promise<{ category: string }> };
export function generateStaticParams() { return RESOURCE_CATEGORIES.filter(item=>item.slug!=='jamb-novels').map(({slug}) => ({category:slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {category}=await params;
  const entry=RESOURCE_CATEGORIES.find(item=>item.slug===category);
  if (!entry) return {};
  return { title:entry.title,description:entry.description,alternates:{canonical:`/resources/${entry.slug}`},openGraph:{title:entry.title,description:entry.description,url:`/resources/${entry.slug}`} };
}
export default async function ResourceCategoryPage({params}:Props) {
  const {category}=await params;
  const entry=RESOURCE_CATEGORIES.find(item=>item.slug===category);
  if (!entry) notFound();
  return <><FeatureHero title={entry.title} intro={entry.description} variant="light" layout="centered" secondaryCta={{label:'All resources',href:'/resources'}} />
    <FeatureSection title="Explore available resources"><ResourceListing items={entry.links}/>{entry.publishingNote && <p className="mt-6 rounded-2xl border border-[#dbe5fa] bg-[#edf3ff] p-6 text-[#344263]">{entry.publishingNote}</p>}</FeatureSection>
    <FeatureSection tone="lavender"><DownloadCTA /></FeatureSection></>;
}
