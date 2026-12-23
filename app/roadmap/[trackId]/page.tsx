import type { Metadata } from 'next';
import Link from 'next/link';
import { getTrackMeta, getFullRoadmapsData } from '../_lib/mdx';
import { getIcon } from '../_lib/icon-registry';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, BookOpenText } from 'lucide-react';

export async function generateStaticParams() {
  const roadmaps = await getFullRoadmapsData();
  return Object.keys(roadmaps).map((trackId) => ({
    trackId: trackId,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ trackId: string }> }): Promise<Metadata> {
  const { trackId } = await params;
  const roadmap = getTrackMeta(trackId);
  if (!roadmap) return { title: 'Track Not Found' };
  
  const title = roadmap.title;
  const description = roadmap.description || `Chapters and study notes on ${roadmap.title}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://nicola-ibrahim.github.io/roadmap/${trackId}`,
      siteName: 'Nicola Ibrahim Portfolio',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function TrackDashboardPage({ params }: { params: Promise<{ trackId: string }> }) {
  const { trackId } = await params;
  const allRoadmaps = await getFullRoadmapsData();
  const track = allRoadmaps[trackId];
  if (!track) notFound();

  return (
    <section className="mx-auto w-full max-w-[940px] pb-16 pt-2 min-[681px]:pt-[22px]">
      <Link href="/roadmap" className="mb-[22px] inline-flex min-h-11 items-center gap-[9px] text-sm font-bold text-muted no-underline transition-colors duration-200 hover:text-light focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"><ArrowLeft size={16} aria-hidden="true" /> All tracks</Link>
      <header className="grid grid-cols-[66px_minmax(0,1fr)] gap-[27px] rounded-xl border border-border bg-surface p-[clamp(28px,5vw,52px)] max-[680px]:grid-cols-1 max-[680px]:gap-5 max-[680px]:px-6 max-[680px]:py-7">
        <div className="grid h-[54px] w-[54px] place-items-center rounded-2xl border border-border bg-[color-mix(in_srgb,var(--space-accent)_9%,transparent)] text-accent min-[681px]:h-[66px] min-[681px]:w-[66px]">{getIcon(track.icon, 'w-9 h-9')}</div>
        <div>
          <p className="mb-[13px] text-xs font-bold uppercase tracking-[.12em] text-muted">Engineering notes / track {String(Object.keys(allRoadmaps).indexOf(trackId) + 1).padStart(2, '0')}</p>
          <h1 className="m-0 text-page font-semibold leading-[1.1] tracking-tight text-light">{track.title}</h1>
          <p className="mt-[18px] max-w-[680px] text-base leading-[1.65] text-body">{track.description || `A collection of chapters on ${track.title.toLowerCase()}.`}</p>
          <p className="mt-6 inline-flex items-center gap-[9px] text-xs font-bold text-muted"><BookOpenText size={16} aria-hidden="true" /> {track.categories.length} chapters</p>
        </div>
      </header>

      <div className="mb-[25px] mt-[55px] flex items-end justify-between gap-5 max-[680px]:mt-10 max-[680px]:block">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[.12em] text-muted">The path</p>
          <h2 className="m-0 text-section font-semibold tracking-tight text-light">Chapters</h2>
        </div>
        <p className="mb-[5px] text-sm text-body max-[680px]:mb-0 max-[680px]:mt-[7px]">Open any chapter to read its notes.</p>
      </div>
      <div className="relative grid gap-[13px] before:absolute before:bottom-[29px] before:left-[22px] before:top-[29px] before:w-px before:bg-[linear-gradient(var(--space-accent),color-mix(in_srgb,var(--space-accent)_15%,transparent))] before:content-[''] max-[680px]:before:left-4">
        {track.categories.map((category, index) => (
          <div key={category.slug} className="relative grid grid-cols-[33px_minmax(0,1fr)] items-center gap-2.5 min-[681px]:grid-cols-[45px_minmax(0,1fr)] min-[681px]:gap-4">
            <span className="relative z-[1] grid h-[33px] w-[33px] place-items-center rounded-full border border-border bg-surface font-mono text-[10px] font-bold text-accent shadow-[0_0_0_4px_var(--space-bg)] min-[681px]:h-[45px] min-[681px]:w-[45px] min-[681px]:text-[11px] min-[681px]:shadow-[0_0_0_7px_var(--space-bg)]" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <Link href={`/roadmap/${trackId}/${category.slug}`} className="flex min-h-[84px] min-w-0 items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-3.5 text-light no-underline transition-[transform,border-color,background] duration-[230ms] hover:translate-x-[5px] hover:border-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px] min-[681px]:min-h-[100px] min-[681px]:gap-[17px] min-[681px]:px-[21px] min-[681px]:py-[18px]">
              <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--space-accent)_9%,transparent)] text-accent min-[681px]:h-[41px] min-[681px]:w-[41px]">{getIcon(category.icon, 'w-5 h-5')}</span>
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <strong className="text-base leading-[1.3] min-[681px]:text-lg">{category.title}</strong>
                <span className="overflow-hidden text-ellipsis whitespace-nowrap text-xs leading-[1.5] text-body">{category.content.slice(0, 3).map(topic => topic.title).join(' · ') || 'Open chapter notes'}</span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-[11px] font-bold text-muted max-[680px]:hidden">{category.content.length} topics</span>
              <ArrowUpRight className="shrink-0 text-accent" size={20} aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
