import Link from 'next/link';
import { ArrowUpRight, Compass, Layers3 } from 'lucide-react';
import { getFullRoadmapsData } from './_lib/mdx';
import { getIcon } from './_lib/icon-registry';

export default async function RoadmapPage() {
  const roadmaps = Object.values(await getFullRoadmapsData());
  const chapterCount = roadmaps.reduce((total, track) => total + track.categories.length, 0);

  return (
    <section className="mx-auto w-full max-w-[1280px] pb-16 pt-2 min-[721px]:pt-[22px]">
      <div className="relative grid min-h-[390px] grid-cols-[minmax(0,1.25fr)_minmax(300px,.75fr)] items-center overflow-hidden rounded-xl border border-border bg-surface max-[1050px]:grid-cols-[minmax(0,1fr)_280px] max-[720px]:block max-[720px]:min-h-0">
        <div className="relative z-[1] p-8 min-[721px]:p-[clamp(32px,5vw,70px)] max-[720px]:px-[25px] max-[720px]:pb-[37px] max-[720px]:pt-8">
          <p className="mb-5 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[.12em] text-muted"><Compass size={15} aria-hidden="true" /> Engineering notes / field guide</p>
          <h1 className="max-w-[660px] text-page font-semibold leading-[1.04] tracking-[-.045em] text-light">Find your way <span className="block text-light">through the stack.</span></h1>
          <p className="mt-6 max-w-[550px] text-base leading-[1.65] text-body max-[720px]:mt-[18px]">A map of technical notes across software engineering. Pick a track, then open a chapter to follow the ideas in more detail.</p>
          <div className="mt-[34px] flex flex-wrap items-center gap-x-[26px] gap-y-2.5 text-xs text-muted max-[720px]:mt-[25px]" aria-label="Roadmap contents">
            <span className="inline-flex items-center gap-2"><strong className="text-[21px] leading-none text-light">{String(roadmaps.length).padStart(2, '0')}</strong> tracks</span>
            <span className="inline-flex items-center gap-2"><strong className="text-[21px] leading-none text-light">{String(chapterCount).padStart(2, '0')}</strong> chapters</span>
            <span className="inline-flex items-center gap-2"><Layers3 size={16} aria-hidden="true" /> Topics connected across disciplines</span>
          </div>
        </div>
        <div className="relative h-[320px] w-[320px] justify-self-center rotate-[-16deg] max-[1050px]:scale-[.78] max-[720px]:hidden" aria-hidden="true">
          <div className="absolute inset-[10px] rounded-full border border-border" />
          <div className="absolute inset-[58px] rounded-full border border-dashed border-border opacity-45" />
          <div className="absolute left-1/2 top-1/2 flex h-[122px] w-[122px] -translate-x-1/2 -translate-y-1/2 rotate-[16deg] flex-col items-center justify-center rounded-full border border-border bg-surface text-light">
            <span className="text-[10px] font-extrabold tracking-[.26em] text-accent">THE</span><strong className="text-[28px] tracking-[-.08em]">MAP</strong>
          </div>
          {roadmaps.slice(0, 6).map((track, index) => (
            <span key={track.id} className="absolute grid h-11 w-11 rotate-[16deg] place-items-center rounded-xl border border-border bg-surface text-accent" style={[
              { top: 6, left: 137 }, { top: 67, right: 14 }, { bottom: 68, right: 14 },
              { bottom: 6, left: 137 }, { bottom: 68, left: 14 }, { top: 67, left: 14 },
            ][index]}>
              {getIcon(track.icon, 'w-5 h-5')}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-6 mt-[58px] flex items-end justify-between gap-5 max-[720px]:mt-10 max-[720px]:block">
        <div>
          <p className="mb-[9px] text-xs font-semibold uppercase tracking-[.12em] text-muted">Explore by discipline</p>
          <h2 className="m-0 text-section font-semibold tracking-tight text-light">Choose a track</h2>
        </div>
        <p className="mb-[5px] text-sm text-body max-[720px]:mt-2 max-[720px]:mb-0">Each track is a short collection of chapters.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[721px]:grid-cols-2 min-[1051px]:grid-cols-3 min-[721px]:gap-4">
        {roadmaps.map((track, index) => (
          <Link key={track.id} href={`/roadmap/${track.id}`} className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-xl border border-border bg-surface p-6 text-light no-underline transition-[transform,border-color,background] duration-200 hover:-translate-y-0.5 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px] min-[721px]:min-h-[238px]">
            <span className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-[10px] border border-border bg-[color-mix(in_srgb,var(--space-accent)_9%,transparent)] text-accent">{getIcon(track.icon, 'w-6 h-6')}</span>
              <span className="font-mono text-[10px] font-bold tracking-[.14em] text-body">{String(index + 1).padStart(2, '0')} / {String(roadmaps.length).padStart(2, '0')}</span>
            </span>
            <span className="my-[25px] flex flex-col gap-[11px]">
              <strong className="text-xl font-semibold leading-[1.25] tracking-tight">{track.title}</strong>
              <span className="line-clamp-2 text-sm leading-[1.6] text-body">{track.categories.slice(0, 3).map(category => category.title).join(' · ')}</span>
            </span>
            <span className="mt-auto flex items-center justify-between border-t border-border/70 pt-3.5 text-xs font-bold text-muted">
              <span>{track.categories.length} chapters</span>
              <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--space-accent)_10%,transparent)] transition-colors duration-200 group-hover:bg-[color-mix(in_srgb,var(--space-accent)_18%,transparent)]"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
