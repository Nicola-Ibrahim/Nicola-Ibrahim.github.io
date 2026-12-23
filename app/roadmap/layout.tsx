import type { Metadata } from "next";
import { Header } from './_components/layout/Header';
import './roadmap.css';

export const metadata: Metadata = {
  title: "Technical Roadmaps",
  description: "Engineering study notes on backend development, AI agents, cloud, DevOps, networks, and algorithms.",
};

export default async function RoadmapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="roadmap-page min-h-screen bg-dark pb-20 font-sans text-body selection:bg-primary/25">
      <Header />

      {/* Main Content Container */}
      <div className="mx-auto w-full max-w-[1280px] px-5 min-[701px]:px-8 min-[1101px]:px-12 relative z-10 pt-10">
        <div className="flex gap-10">
          {/* Children (The Content) */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
      
      {/* Footer Branding */}
      <footer className="mx-auto w-full max-w-[1280px] px-5 min-[701px]:px-8 min-[1101px]:px-12 py-20 border-t border-border text-center relative z-10 mt-20">
        <p className="text-muted text-sm font-medium">
          Engineering study notes
        </p>
        <p className="text-muted text-xs mt-2 uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} Nicola Ibrahim
        </p>
      </footer>
    </div>
  );
}
