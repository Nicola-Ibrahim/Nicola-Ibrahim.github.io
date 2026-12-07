import React from 'react';
import TransitionLink from '../../_shared/TransitionLink';

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-dark text-light pt-20">
      <TransitionLink href="/projects" className="return-link return-link--page"><span aria-hidden="true">←</span> Back to Projects</TransitionLink>

      <main className="mx-auto w-[calc(100%-48px)] max-w-[1280px] py-16 sm:py-20">
        {children}
      </main>

      <footer className="py-12 border-t border-white/10 bg-dark-lighter text-center">
        <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} Nicola Ibrahim.</p>
      </footer>
    </div>
  );
}
