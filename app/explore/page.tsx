import type { Metadata } from 'next';
import SpaceExplorer from './_components/SpaceExplorer';

export const metadata: Metadata = {
  title: 'Explore',
  description: 'Take a look around my work, background, and skills.',
};

export default function ExplorePage() {
  return (
    <main className="relative min-h-svh overflow-x-hidden text-light">
      <SpaceExplorer />
    </main>
  );
}
