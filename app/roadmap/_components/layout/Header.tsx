import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { Search } from './Search';


export function Header() {
  return (
    <header className="sticky top-0 z-[60] min-h-16 border-b border-border bg-dark py-3 sm:h-[72px] sm:py-0">
      <div className="mx-auto flex h-full w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 min-[701px]:px-8 min-[1101px]:px-12 sm:flex-nowrap sm:gap-8">
        <div className="order-1 min-w-0 flex-1 sm:flex-none">
          <Link 
            href="/roadmap"
            className="group flex min-w-0 items-center gap-3 transition-opacity hover:opacity-80"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary sm:h-10 sm:w-10">
              <Compass className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold tracking-tight text-light sm:text-base">Roadmaps</p>
              <p className="hidden text-xs font-semibold uppercase tracking-wide text-muted sm:block">Engineering field guide</p>
            </div>
          </Link>
        </div>

        <div className="order-3 min-w-0 max-w-xl basis-full sm:order-2 sm:flex-1 sm:basis-0">
          <Search />
        </div>

        <div className="order-2 flex shrink-0 sm:order-3">
          <Link 
            href="/"
            aria-label="Back to portfolio"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full p-2 text-xs font-semibold text-slate-300 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary sm:min-w-0 lg:min-h-0"
          >
            <ArrowLeft size={16} aria-hidden="true" /> <span className="hidden sm:inline">Portfolio</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
