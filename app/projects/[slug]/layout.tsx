import React from 'react';
import TransitionLink from '../../_shared/TransitionLink';

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-dark pt-[72px] text-body min-[701px]:pt-20">
      <TransitionLink href="/projects" className="return-link return-link--page"><span aria-hidden="true">←</span> Back to Projects</TransitionLink>

      <main className="mx-auto w-[calc(100%_-_40px)] max-w-[1280px] py-12 min-[701px]:w-[calc(100%_-_64px)] min-[1101px]:w-[calc(100%_-_96px)] min-[701px]:py-[68px] min-[701px]:pb-[84px]">
        {children}
      </main>

      <footer className="flex items-center justify-center gap-5 border-t border-border bg-dark px-6 py-[38px] text-center">
        <p className="m-0 text-sm text-muted">&copy; {new Date().getFullYear()} Nicola Ibrahim.</p>
      </footer>
    </div>
  );
}
