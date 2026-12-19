import type { Metadata } from 'next';
import { FeatureHero, FeatureSection } from '@/components/features';
import { ResourceListing } from '@/components/features/ResourceListing';
import { RESOURCE_CATEGORIES } from '@/lib/resources';
const category = RESOURCE_CATEGORIES.find(item => item.slug === 'jamb-novels')!;
export const metadata: Metadata = { title: category.title, description: category.description, alternates: {canonical:'/resources/jamb-novels'}, openGraph:{title:category.title,description:category.description,url:'/resources/jamb-novels'} };
export default function NovelLibrary() { return <><FeatureHero variant="light" palette="amber" title={category.title} intro={category.description} layout="centered" secondaryCta={{label:'All resources',href:'/resources'}}/><FeatureSection title="Reading text library"><ResourceListing items={category.links}/></FeatureSection></>; }
