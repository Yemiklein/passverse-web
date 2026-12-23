import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { MDXComponents } from '@/components/mdx/MDXComponents';
import { NOVELS } from '@/lib/resources';
import { FeatureHero, FeatureSection, DownloadCTA } from '@/components/features';

type Props = { params: Promise<{year:string; slug:string}> };
export function generateStaticParams() { return NOVELS.map(n=>({year:String(n.year),slug:n.slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {year,slug}=await params;
  const novel=NOVELS.find(n=>String(n.year)===year&&n.slug===slug);
  if(!novel) return {};
  const title=novel.guide?.title ?? `${novel.title} — ${year} JAMB reading text`;
  const description=novel.guide?.description ?? `Official reading text information and PassVerse study resource availability for ${year} UTME.`;
  const url=`/resources/jamb-novels/${year}/${slug}`;
  return {title,description,alternates:{canonical:url},openGraph:{title,description,url}};
}
export default async function NovelPage({params}:Props) {
  const {year,slug}=await params;
  const novel=NOVELS.find(n=>String(n.year)===year&&n.slug===slug);
  if(!novel) notFound();
  const guide=novel.guide;
  if (novel.status==='published' && guide) {
    return <>
      <FeatureHero eyebrow={`${year} JAMB reading text`} title={`${novel.title} Study Guide for JAMB ${year}`} intro={`By ${novel.author}. Read chapter summaries, explore characters and themes, and practise with original PassVerse model questions.`} variant="light" palette="amber" layout="centered" primaryCta={{label:'Start studying',href:'#study-guide'}} secondaryCta={{label:'Novel library',href:'/resources/jamb-novels'}} />
      <FeatureSection id="study-guide"><div className="pv-editorial prose prose-slate"><MDXRemote source={guide.intro} components={MDXComponents}/></div></FeatureSection>
      <FeatureSection id="study-companion" title="Download the printable study companion" tone="lavender">
        <div className="pv-editorial space-y-4">
          <p>Revise offline with 30 printable pages: all 11 chapter summaries, character notes and relationships, themes and literary techniques, 100 original model questions with explanations, and 50 revision flashcards.</p>
          <p>This is an original PassVerse study resource, not a copy of the novel or official JAMB past questions.</p>
          <a className="inline-flex min-h-11 items-center rounded-xl bg-[var(--color-pv-primary)] px-5 py-3 font-semibold text-white" href={guide.companionHref} download>Download study companion (PDF, 30 pages)</a>
        </div>
      </FeatureSection>
      {guide.sections.map(section => <FeatureSection id={section.id} title={section.title} key={section.id}>
        <div className="pv-editorial prose prose-slate">
          <MDXRemote source={section.markdown} components={MDXComponents}/>
          {section.answerKey && <details className="mt-6 rounded-xl border border-[var(--color-border)] p-4 sm:p-6">
            <summary className="cursor-pointer font-bold text-[var(--color-pv-stage-navy)]">Show answer key and explanations</summary>
            <MDXRemote source={section.answerKey} components={MDXComponents}/>
          </details>}
        </div>
      </FeatureSection>)}
      <FeatureSection tone="lavender"><DownloadCTA body="Study Wounds to Wings in the PassVerse Android app and continue preparing for your other JAMB subjects." /></FeatureSection>
    </>;
  }
  return <><FeatureHero eyebrow={`${year} JAMB reading text`} title={novel.title} intro={`By ${novel.author}. JAMB confirms this reading text in its ${year} UTME registration notice.`} variant="light" palette="amber" layout="centered" secondaryCta={{label:'Novel library',href:'/resources/jamb-novels'}} />
    <FeatureSection title="Study resource availability"><div className="pv-editorial"><p className="text-lg leading-relaxed text-[var(--color-gray-600)]">{novel.status==='preparing'?'Original chapter summaries, character analysis, themes, revision exercises and practice questions are in preparation. The new novel materials are not yet available in PassVerse.':'Explore the original study resources below.'}</p><a className="mt-5 inline-block font-semibold text-blue-700 underline" href={novel.prescriptionSource}>Official JAMB registration notice (section 9.5)</a></div></FeatureSection>
    {novel.status==='published' && <FeatureSection title="Study guide"><div className="pv-editorial space-y-6">{novel.chapters.map(c=><article key={c.title}><h3 className="font-bold">{c.title}</h3><p>{c.summary}</p></article>)}{novel.characters.map(c=><article key={c.name}><h3 className="font-bold">{c.name}</h3><p>{c.analysis}</p></article>)}{novel.themes.map(t=><article key={t.title}><h3 className="font-bold">{t.title}</h3><p>{t.analysis}</p></article>)}{novel.exercises.map(e=><details key={e.prompt}><summary>{e.prompt}</summary><p>{e.guidance}</p></details>)}{novel.questions.map(q=><article key={q.question}><h3 className="font-bold">{q.question}</h3><ol className="list-decimal pl-6">{q.options.map(o=><li key={o}>{o}</li>)}</ol><details><summary>Show answer</summary><p>{q.options[q.answer]} — {q.explanation}</p></details></article>)}</div></FeatureSection>}
    <FeatureSection tone="lavender"><DownloadCTA body="Prepare for your other subjects with past questions, offline practice and study planning in PassVerse." /></FeatureSection></>;
}
